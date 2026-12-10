import { NextResponse } from "next/server";
import { PRODUCTS, stockOf } from "@/lib/products";
import { createOrder, type Line } from "@/lib/paypal";

export const dynamic = "force-dynamic";

// Step 1: the server prices the basket from lib/products (never from the browser) and opens the PayPal order.
export async function POST(req: Request) {
  try {
    const b = await req.json().catch(() => ({}));
    const raw: { slug?: string; qty?: number }[] = Array.isArray(b.items) ? b.items.slice(0, 30) : [];
    const lines: Line[] = [];
    for (const it of raw) {
      const p = PRODUCTS.find((x) => x.slug === it.slug);
      const qty = Math.max(1, Math.min(20, Math.floor(Number(it.qty) || 1)));
      if (!p || !p.price || stockOf(p.slug) <= 0) continue;
      lines.push({ slug: p.slug, name: `${p.name} ${p.family === "poufs" ? "pouf" : ""}`.trim(), qty, price: p.price });
    }
    if (!lines.length) return NextResponse.json({ error: "Your basket is empty." }, { status: 400 });
    const d = new Date();
    const orderId = `IL-${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const id = await createOrder(orderId, lines);
    return NextResponse.json({ id, orderId });
  } catch (e) {
    console.error("create-order error:", e);
    return NextResponse.json({ error: "Payment is not available right now. Please write to us." }, { status: 500 });
  }
}

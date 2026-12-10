import { NextResponse } from "next/server";
import { captureOrder } from "@/lib/paypal";
import { sendMail } from "@/lib/mail";
import { saveRow } from "@/lib/db";
import { PRODUCTS } from "@/lib/products";

export const dynamic = "force-dynamic";

// Step 2: the customer approved in PayPal; the server takes the payment, checks it and sends both emails.
export async function POST(req: Request) {
  try {
    const b = await req.json().catch(() => ({}));
    const orderID = String(b.orderID || "");
    const note = String(b.note || "").trim().slice(0, 1000);
    if (!orderID) return NextResponse.json({ error: "Missing order" }, { status: 400 });
    const paid = await captureOrder(orderID);
    if (paid.status !== "COMPLETED") return NextResponse.json({ success: false, error: `Payment ${paid.status.toLowerCase()}` }, { status: 402 });

    const lead = (sku: string) => PRODUCTS.find((p) => p.slug === sku)?.lead;
    const list = paid.items.map((i) => `${i.qty} × ${i.name} · €${(i.price * i.qty).toFixed(2)}${lead(i.sku) ? ` (${lead(i.sku)})` : ""}`).join("\n");
    const total = `€${paid.amount?.toFixed(2)} ${paid.currency || ""}`.trim();
    await saveRow("il_orders", { order_id: paid.orderId, paypal_order: orderID, capture_id: paid.captureId, status: paid.status, total: paid.amount, currency: paid.currency, email: paid.email, name: paid.name, address: paid.address, items: paid.items, note: note || null });
    const owner = process.env.ORDERS_TO || process.env.CONTACT_TO || "happy@indigoandlavender.love";

    await sendMail({
      to: owner,
      replyTo: paid.email || undefined,
      subject: `New order ${paid.orderId} · ${total}`,
      text: `Paid by PayPal (capture ${paid.captureId}).\n\n${list}\n\nTotal ${total}, shipping free\n\nShip to: ${paid.name || ""}\n${paid.address || "(no address from PayPal)"}\nEmail: ${paid.email || ""}${note ? `\n\nNote: ${note}` : ""}`,
    });
    if (paid.email) {
      await sendMail({
        to: paid.email,
        replyTo: owner,
        subject: `Your Indigo & Lavender order ${paid.orderId}`,
        text: `Hello${paid.name ? ` ${paid.name.split(" ")[0]}` : ""},\n\nThank you, your order is in and paid.\n\n${list}\n\nTotal ${total}. Shipping is on us.\n\nWe will send it to:\n${paid.address || ""}\n\nYou will have a tracking link as soon as it leaves Marrakech. Any question, simply reply to this email.\n\nWith love,\nIndigo & Lavender`,
      });
    }
    return NextResponse.json({ success: true, orderId: paid.orderId });
  } catch (e) {
    console.error("capture error:", e);
    return NextResponse.json({ success: false, error: "We could not confirm the payment. Please write to us." }, { status: 500 });
  }
}

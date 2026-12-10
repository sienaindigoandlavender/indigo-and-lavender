// PayPal, server side (same pattern as riaddisiena.com). The browser never decides that an order is paid:
// the server prices the basket, creates the PayPal order, captures it and checks what PayPal says.
// Env: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET (server), NEXT_PUBLIC_PAYPAL_CLIENT_ID (the button),
// PAYPAL_API_BASE only to test in sandbox (https://api-m.sandbox.paypal.com).
const API = process.env.PAYPAL_API_BASE || "https://api-m.paypal.com";

async function accessToken(): Promise<string> {
  const id = process.env.PAYPAL_CLIENT_ID, secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error("PayPal keys missing (PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET)");
  const res = await fetch(`${API}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayPal auth failed: ${res.status}`);
  return (await res.json()).access_token as string;
}

async function call(path: string, init: RequestInit = {}) {
  const token = await accessToken();
  const res = await fetch(`${API}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers || {}) }, cache: "no-store" });
  const text = await res.text();
  return { ok: res.ok, status: res.status, json: text ? JSON.parse(text) : {} };
}

export type Line = { slug: string; name: string; qty: number; price: number };

/** Create the order. PayPal collects the delivery address (GET_FROM_FILE); shipping is free, built into the price. */
export async function createOrder(orderId: string, lines: Line[]) {
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0).toFixed(2);
  const r = await call("/v2/checkout/orders", {
    method: "POST",
    headers: { "PayPal-Request-Id": `create-${orderId}` },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        reference_id: orderId,
        custom_id: orderId,
        description: `Indigo & Lavender order ${orderId}`,
        amount: { currency_code: "EUR", value: total, breakdown: { item_total: { currency_code: "EUR", value: total }, shipping: { currency_code: "EUR", value: "0.00" } } },
        items: lines.map((l) => ({ name: l.name.slice(0, 127), sku: l.slug, quantity: String(l.qty), unit_amount: { currency_code: "EUR", value: l.price.toFixed(2) }, category: "PHYSICAL_GOODS" })),
      }],
      application_context: { brand_name: "Indigo & Lavender", user_action: "PAY_NOW", shipping_preference: "GET_FROM_FILE" },
    }),
  });
  if (!r.ok) throw new Error(`PayPal create order failed: ${r.status} ${JSON.stringify(r.json).slice(0, 300)}`);
  return r.json.id as string;
}

export type Paid = {
  status: string; orderId: string | null; captureId: string | null; amount: number | null; currency: string | null;
  email: string | null; name: string | null; address: string | null;
  items: { name: string; sku: string; qty: number; price: number }[];
};

function read(order: any): Paid {
  const u = order?.purchase_units?.[0], cap = u?.payments?.captures?.[0], a = u?.shipping?.address;
  return {
    status: cap?.status || order?.status || "UNKNOWN",
    orderId: u?.custom_id || u?.reference_id || null,
    captureId: cap?.id || null,
    amount: cap?.amount?.value ? parseFloat(cap.amount.value) : null,
    currency: cap?.amount?.currency_code || null,
    email: order?.payer?.email_address || null,
    name: u?.shipping?.name?.full_name || [order?.payer?.name?.given_name, order?.payer?.name?.surname].filter(Boolean).join(" ") || null,
    address: a ? [a.address_line_1, a.address_line_2, [a.postal_code, a.admin_area_2].filter(Boolean).join(" "), a.admin_area_1, a.country_code].filter(Boolean).join(", ") : null,
    items: (u?.items || []).map((i: any) => ({ name: i.name, sku: i.sku, qty: parseInt(i.quantity, 10), price: parseFloat(i.unit_amount?.value) })),
  };
}

export async function getOrder(id: string): Promise<Paid> {
  const r = await call(`/v2/checkout/orders/${encodeURIComponent(id)}`);
  if (!r.ok) throw new Error(`PayPal get order failed: ${r.status}`);
  return read(r.json);
}

/** Capture an approved order; safe to call twice. Reads the full order back so items and address are there. */
export async function captureOrder(id: string): Promise<Paid> {
  const r = await call(`/v2/checkout/orders/${encodeURIComponent(id)}/capture`, { method: "POST", headers: { "PayPal-Request-Id": `capture-${id}` } });
  if (!r.ok && r.json?.details?.[0]?.issue !== "ORDER_ALREADY_CAPTURED") throw new Error(`PayPal capture failed: ${r.status} ${JSON.stringify(r.json).slice(0, 300)}`);
  return getOrder(id);
}

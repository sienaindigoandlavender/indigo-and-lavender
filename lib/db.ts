// Supabase (Jacqueline, 10 Dec 2026): a copy of every order, letter sign-up, contact message and trade application,
// so nothing depends on email alone. Server-side only, through PostgREST with the anon key; the tables
// (supabase/schema.sql) let anon INSERT and nothing else, so the public key can never read them back.
// NEXT_PUBLIC_SUPABASE_URL may be the full URL or just the project id.
const raw = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const URL_ = raw ? (raw.startsWith("http") ? raw.replace(/\/$/, "") : `https://${raw}.supabase.co`) : "";
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export async function saveRow(table: "il_orders" | "il_subscribers" | "il_messages", row: Record<string, unknown>) {
  if (!URL_ || !KEY) { console.log(`[db] ${table} (no Supabase env)`, JSON.stringify(row)); return false; }
  try {
    const r = await fetch(`${URL_}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
      cache: "no-store",
    });
    if (!r.ok) { console.log(`[db] ${table} failed ${r.status}: ${(await r.text()).slice(0, 300)}`, JSON.stringify(row)); return false; }
    return true;
  } catch (e) {
    console.log(`[db] ${table} error`, e, JSON.stringify(row));
    return false;
  }
}

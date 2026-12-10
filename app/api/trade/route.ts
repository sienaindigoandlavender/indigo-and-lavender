import { NextResponse } from "next/server";
import { saveRow } from "@/lib/db";

// Trade applications (Jacqueline, 10 Dec 2026): registered businesses only. Emailed to CONTACT_TO (default
// happy@indigoandlavender.love) through Resend when RESEND_API_KEY is set; without the key, written to the runtime log.
const clean = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const f = {
    company: clean(b.company, 160), type: clean(b.type, 80), number: clean(b.number, 80), web: clean(b.web, 200),
    country: clean(b.country, 80), name: clean(b.name, 120), email: clean(b.email, 200), message: clean(b.message, 4000),
  };
  if (!f.company || !f.type || !f.web || !f.country || !f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
    return NextResponse.json({ ok: false, error: "Please fill in every field, with a valid email." }, { status: 400 });
  if (f.number.replace(/[^A-Za-z0-9]/g, "").length < 5)
    return NextResponse.json({ ok: false, error: "Please add your trade, VAT or company registration number." }, { status: 400 });

  const text = [`Trade application · ${f.company}`, `Business: ${f.type}`, `Registration / VAT: ${f.number}`, `Website / Instagram: ${f.web}`,
    `Country: ${f.country}`, `Contact: ${f.name} <${f.email}>`, "", f.message || "(no project details)"].join("\n");
  await saveRow("il_messages", { kind: "trade", name: f.name, email: f.email, subject: f.company, body: f.message, data: f });
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.log(`[trade] ${text}`); return NextResponse.json({ ok: true }); }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Indigo & Lavender <hello@indigoandlavender.love>",
      to: process.env.CONTACT_TO || "happy@indigoandlavender.love",
      reply_to: f.email,
      subject: `Indigo & Lavender · Trade application · ${f.company} (${f.country})`,
      text,
    }),
  });
  if (!r.ok) console.log(`[trade] mail failed ${r.status}: ${text}`);
  return NextResponse.json({ ok: true });
}

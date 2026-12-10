import { NextResponse } from "next/server";
import { saveRow } from "@/lib/db";

// The contact form (Jacqueline, 9 Dec 2026). Emailed to CONTACT_TO (default happy@indigoandlavender.love) through Resend
// when RESEND_API_KEY is set; MAIL_FROM must be a verified sender. Without the key the message goes to the runtime log.
const clean = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = clean(b.name, 120), email = clean(b.email, 200), about = clean(b.about, 200), message = clean(b.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ ok: false, error: "Please add your name, a valid email and a message." }, { status: 400 });

  const text = `${name} <${email}>${about ? `\nAbout: ${about}` : ""}\n\n${message}`;
  await saveRow("il_messages", { kind: "contact", name, email, subject: about || null, body: message });
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.log(`[contact] ${text}`); return NextResponse.json({ ok: true }); }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Indigo & Lavender <hello@indigoandlavender.love>",
      to: process.env.CONTACT_TO || "happy@indigoandlavender.love",
      reply_to: email,
      subject: `Indigo & Lavender · ${about || "Message"} · ${name}`,
      text,
    }),
  });
  if (!r.ok) console.log(`[contact] mail failed ${r.status}: ${text}`);
  return NextResponse.json({ ok: true });
}

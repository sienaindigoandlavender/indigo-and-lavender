import { NextResponse } from "next/server";
import { saveRow } from "@/lib/db";

// The letter sign-up (Jacqueline, 9 Dec 2026). With RESEND_API_KEY set, each sign-up is emailed to NEWSLETTER_TO
// (default happy@indigoandlavender.love); MAIL_FROM must be a sender verified in Resend. Without the key the address
// is written to the runtime log so nothing is lost before the key is added.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().slice(0, 200);
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: "Please check the address." }, { status: 400 });

  await saveRow("il_subscribers", { email });
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[letter] sign-up ${email}`);
    return NextResponse.json({ ok: true });
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Indigo & Lavender <hello@indigoandlavender.love>",
      to: process.env.NEWSLETTER_TO || "happy@indigoandlavender.love",
      reply_to: email,
      subject: `New sign-up: ${email}`,
      text: `${email} joined the Indigo & Lavender letter from indigoandlavender.love.`,
    }),
  });
  if (!r.ok) console.log(`[letter] sign-up ${email} (mail failed ${r.status})`);
  return NextResponse.json({ ok: true });
}

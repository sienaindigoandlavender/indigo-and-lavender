// Resend, as the contact form. Without RESEND_API_KEY the message goes to the runtime log.
export async function sendMail(m: { to: string; subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.log(`[mail] ${m.to} · ${m.subject}\n${m.text}`); return; }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.MAIL_FROM || "Indigo & Lavender <hello@indigoandlavender.love>", to: m.to, subject: m.subject, text: m.text, ...(m.replyTo ? { reply_to: m.replyTo } : {}) }),
  });
  if (!r.ok) console.log(`[mail] failed ${r.status}: ${m.subject}\n${m.text}`);
}

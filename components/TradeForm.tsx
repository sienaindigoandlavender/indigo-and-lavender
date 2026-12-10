"use client";
import { useState } from "react";

// Trade applications (Jacqueline, 10 Dec 2026: "ask for a trade number, company etc so that we don't get the anybody
// who asks"): registered businesses only. Company, trade or tax number and a website or Instagram are required.
const field = "w-full bg-transparent border-0 border-b border-[#111] py-3 text-[15px] outline-none focus:border-b-2 rounded-none";
const label = "block text-[11px] tracking-[0.18em] uppercase mt-8";
const TYPES = ["Interior designer or architect", "Boutique or concept store", "Hotel, riad or restaurant", "Stylist or set designer", "Other business"];

export default function TradeForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch("/api/trade", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) setState("sent");
    else { setError(j.error || "Something went wrong. Please try again."); setState("error"); }
  }

  if (state === "sent") return <p className="mt-10 text-[16px]">Thank you. We will look at your application and write back within a day.</p>;

  return (
    <form onSubmit={send} className="mt-4">
      <label className={label} htmlFor="t-company">Company name</label>
      <input id="t-company" name="company" required autoComplete="organization" className={field} />
      <label className={label} htmlFor="t-type">Your business</label>
      <select id="t-type" name="type" required defaultValue="" className={`${field} appearance-none`}>
        <option value="" disabled>Choose one</option>
        {TYPES.map((t) => <option key={t}>{t}</option>)}
      </select>
      <label className={label} htmlFor="t-number">Trade, VAT or company registration number</label>
      <input id="t-number" name="number" required placeholder="VAT, EIN, SIRET, ICE, company number…" className={field} />
      <label className={label} htmlFor="t-web">Website or Instagram</label>
      <input id="t-web" name="web" required placeholder="www.yourstudio.com or @yourstudio" className={field} />
      <label className={label} htmlFor="t-country">Country</label>
      <input id="t-country" name="country" required autoComplete="country-name" className={field} />
      <label className={label} htmlFor="t-name">Your name</label>
      <input id="t-name" name="name" required autoComplete="name" className={field} />
      <label className={label} htmlFor="t-email">Business email</label>
      <input id="t-email" name="email" type="email" required autoComplete="email" className={field} />
      <label className={label} htmlFor="t-msg">Your project</label>
      <textarea id="t-msg" name="message" rows={4} placeholder="What you are working on, the pieces and quantities you have in mind" className={`${field} resize-none`} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && <p className="mt-6 text-[14px]">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="mt-10 bg-ink text-white px-10 py-4 text-[12px] tracking-[0.18em] uppercase hover:opacity-85">
        {state === "sending" ? "Sending" : "Apply for trade"}
      </button>
    </form>
  );
}

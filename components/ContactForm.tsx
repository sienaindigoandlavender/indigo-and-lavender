"use client";
import { useState } from "react";

const field = "w-full bg-transparent border-0 border-b border-[#111] py-3 text-[15px] outline-none focus:border-b-2 rounded-none";
const label = "block text-[11px] tracking-[0.18em] uppercase mt-8";

export default function ContactForm({ about = "" }: { about?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) setState("sent");
    else { setError(j.error || "Something went wrong. Please try again."); setState("error"); }
  }

  if (state === "sent") return <p className="mt-10 text-[16px]">Thank you. Your message has reached us, and we will write back within a day.</p>;

  return (
    <form onSubmit={send} className="mt-4">
      <label className={label} htmlFor="c-name">Name</label>
      <input id="c-name" name="name" required autoComplete="name" className={field} />
      <label className={label} htmlFor="c-email">Email</label>
      <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
      <label className={label} htmlFor="c-about">Subject</label>
      <input id="c-about" name="about" defaultValue={about} placeholder="An order, a piece, a trade enquiry" className={field} />
      <label className={label} htmlFor="c-msg">Message</label>
      <textarea id="c-msg" name="message" required rows={5} className={`${field} resize-none`} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state === "error" && <p className="mt-6 text-[14px]">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="mt-10 bg-ink text-white px-10 py-4 text-[12px] tracking-[0.18em] uppercase hover:opacity-85">
        {state === "sending" ? "Sending" : "Send"}
      </button>
    </form>
  );
}

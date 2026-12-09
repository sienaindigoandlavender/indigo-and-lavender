"use client";

import Image from "next/image";
import { useState } from "react";

/* The letter banner above the footer: one picture from the 2015 shoot, one line, one field. */
export default function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: fd.get("email"), website: fd.get("website") }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (r && r.ok) setState("done");
    else { setState("error"); setMsg(j.error || "Something went wrong. Please try again."); }
  }

  return (
    <section className="mt-32 grid md:grid-cols-2 bg-[#f6f6f6]">
      <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[440px]">
        <Image src="/life/hat-hook.webp" alt="A straw hat and a market basket on a wooden peg rail" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="px-6 py-14 md:px-16 md:py-20 flex flex-col justify-center">
        <p className="text-[11px] tracking-[0.18em] uppercase">The Indigo &amp; Lavender letter</p>
        <h2 className="mt-3 text-[clamp(1.6rem,2.8vw,2.3rem)] lg:text-[clamp(1.2rem,2.1vw,1.75rem)] tracking-[0.06em] uppercase font-light">Be the first to know</h2>
        <p className="mt-3 text-[14px] max-w-sm">New baskets, blankets, towels, poufs and rugs as they arrive, and the restocks of the ones you missed.</p>
        {state === "done" ? (
          <p className="mt-8 text-[14px]">Thank you. You are on the list.</p>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-end max-w-md">
            <label className="flex-1">
              <span className="sr-only">Email address</span>
              <input name="email" type="email" required placeholder="Email address" autoComplete="email" className="w-full bg-transparent border-0 border-b border-[#111] py-3 text-[15px] outline-none focus:border-b-2" />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button type="submit" disabled={state === "sending"} className="bg-ink text-white px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase hover:opacity-85 disabled:opacity-100">
              {state === "sending" ? "Sending" : "Sign up"}
            </button>
          </form>
        )}
        {state === "error" && <p className="mt-3 text-[13px]">{msg}</p>}
      </div>
    </section>
  );
}

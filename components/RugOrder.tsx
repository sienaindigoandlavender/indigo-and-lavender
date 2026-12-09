"use client";

import { useState } from "react";

/* Made to order: pick a standard size or give your own, then ask for a quote through the contact form or by email. */
export default function RugOrder({ name, sizes, email }: { name: string; sizes: string[]; email: string }) {
  const [size, setSize] = useState(sizes[1] ?? sizes[0]);
  const [custom, setCustom] = useState(false);
  const [w, setW] = useState("");
  const [l, setL] = useState("");
  const [unit, setUnit] = useState<"ft" | "cm">("ft");
  const cm = (s: string) => s.split(" × ").map((n) => Math.round(+n * 30.48)).join(" × ");
  const chosen = custom ? (w && l ? `custom size ${w} × ${l} ${unit}` : "custom size") : `${size} ft`;
  const text = encodeURIComponent(`Hello, I would like a quote for the ${name} Beni Ourain rug, made to order${chosen ? ` in ${chosen}` : ""}, from indigoandlavender.love.`);
  const btn = "px-4 py-3 text-[12px] tracking-[0.12em] border text-center";

  return (
    <div className="mt-6">
      <p className="text-[12px] tracking-[0.16em] uppercase">Size (feet)</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {sizes.map((s) => (
          <button key={s} type="button" onClick={() => { setSize(s); setCustom(false); }} aria-pressed={!custom && size === s}
            className={`${btn} ${!custom && size === s ? "bg-ink text-white border-ink" : "border-ink/30 hover:border-ink"}`}>
            <span className="block text-[13px]">{s} ft</span><span className="block mt-0.5 text-[10px] tracking-normal">{cm(s)} cm</span></button>
        ))}
        <button type="button" onClick={() => setCustom(true)} aria-pressed={custom}
          className={`${btn} ${custom ? "bg-ink text-white border-ink" : "border-ink/30 hover:border-ink"}`}><span className="block text-[13px]">Custom size</span><span className="block mt-0.5 text-[10px] tracking-normal">Any size you like</span></button>
      </div>
      {custom && (
        <div className="mt-5">
        <div className="flex gap-2 text-[11px] tracking-[0.14em] uppercase">
          {(["ft", "cm"] as const).map((u) => (
            <button key={u} type="button" onClick={() => setUnit(u)} aria-pressed={unit === u} className={`px-3 py-1.5 border ${unit === u ? "bg-ink text-white border-ink" : "border-ink/30 hover:border-ink"}`}>{u === "ft" ? "Feet" : "Centimetres"}</button>
          ))}
        </div>
        <div className="mt-4 flex items-end gap-4">
          <label className="flex-1"><span className="text-[11px] tracking-[0.14em] uppercase">Width</span>
            <input inputMode="decimal" value={w} onChange={(e) => setW(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} placeholder={unit} className="mt-1 w-full bg-transparent border-0 border-b border-[#111] py-2 text-[15px] outline-none" /></label>
          <span className="pb-2">×</span>
          <label className="flex-1"><span className="text-[11px] tracking-[0.14em] uppercase">Length</span>
            <input inputMode="decimal" value={l} onChange={(e) => setL(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} placeholder={unit} className="mt-1 w-full bg-transparent border-0 border-b border-[#111] py-2 text-[15px] outline-none" /></label>
        </div>
        </div>
      )}
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <a href={`/contact?about=${encodeURIComponent(`${name} Beni Ourain rug, made to order${chosen ? `, ${chosen}` : ""}`)}`} className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Ask for a quote</a>
        <a href={`mailto:${email}?subject=${encodeURIComponent(`Quote: ${name} rug${chosen ? `, ${chosen}` : ""}`)}&body=${text}`} className="border border-ink px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:bg-ink hover:text-white">By email</a>
      </div>
      <p className="mt-4 text-[13px]">Knotted by hand in the Middle Atlas once you order. Each rug is one of a kind, so the pattern will vary a little from the photo.</p>
    </div>
  );
}

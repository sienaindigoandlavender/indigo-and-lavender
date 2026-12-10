"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { readBasket, writeBasket, BASKET_EVENT, type Item } from "@/lib/basket";

declare global { interface Window { paypal?: any } }
const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";

export default function BasketView() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const noteRef = useRef(note);
  noteRef.current = note;

  useEffect(() => {
    const load = () => setItems(readBasket().filter((i) => PRODUCTS.some((p) => p.slug === i.slug && p.price)));
    load();
    window.addEventListener(BASKET_EVENT, load);
    return () => window.removeEventListener(BASKET_EVENT, load);
  }, []);

  const lines = (items || []).map((i) => ({ ...i, p: PRODUCTS.find((p) => p.slug === i.slug)! }));
  const total = lines.reduce((s, l) => s + (l.p.price || 0) * l.qty, 0);
  const set = (slug: string, qty: number) => writeBasket((items || []).map((i) => (i.slug === slug ? { ...i, qty } : i)).filter((i) => i.qty > 0));

  if (done) return (
    <div>
      <p>Thank you, your order <strong>{done}</strong> is in and paid. A confirmation is on its way to your inbox, and a tracking link will follow as soon as it leaves Marrakech.</p>
      <p className="mt-10"><Link href="/" className="!no-underline inline-block bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase">Back to the shop</Link></p>
    </div>
  );
  if (items === null) return null;
  if (!lines.length) return (
    <div>
      <p>Your basket is empty.</p>
      <p className="mt-10"><Link href="/" className="!no-underline inline-block bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase">Back to the shop</Link></p>
    </div>
  );

  return (
    <div className="not-prose">
      <ul className="border-t border-ink/15">
        {lines.map((l) => (
          <li key={l.slug} className="py-5 border-b border-ink/15 flex gap-5 items-center">
            <Link href={`/shop/${l.slug}`} className="relative w-20 h-24 shrink-0 bg-[#f6f6f6]"><Image src={l.p.image} alt={l.p.name} fill sizes="80px" className="object-cover mix-blend-multiply" /></Link>
            <div className="flex-1 min-w-0">
              <p className="text-[15px]">{l.p.name}</p>
              {l.p.lead && <p className="text-[12px] mt-0.5">{l.p.lead}</p>}
              <div className="mt-2 flex items-center gap-3 text-[13px]">
                <button type="button" aria-label="One less" onClick={() => set(l.slug, l.qty - 1)} className="w-7 h-7 border border-ink/30 hover:border-ink">−</button>
                <span className="w-5 text-center">{l.qty}</span>
                <button type="button" aria-label="One more" onClick={() => set(l.slug, Math.min(20, l.qty + 1))} className="w-7 h-7 border border-ink/30 hover:border-ink">+</button>
                <button type="button" onClick={() => set(l.slug, 0)} className="ml-3 underline underline-offset-4 text-[12px]">Remove</button>
              </div>
            </div>
            <p className="text-[15px]">€{((l.p.price || 0) * l.qty).toFixed(0)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-[14px] space-y-2">
        <p className="flex justify-between"><span>Shipping</span><span>Free</span></p>
        <p className="flex justify-between text-[17px]"><span>Total</span><span>€{total.toFixed(0)}</span></p>
      </div>
      <label className="block mt-10 text-[11px] tracking-[0.18em] uppercase">A note for us (optional)
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} className="mt-2 block w-full bg-transparent border-0 border-b border-ink py-2 text-[15px] normal-case tracking-normal focus:outline-none" placeholder="A gift? A delivery detail?" />
      </label>
      <p className="mt-8 text-[13px]">You pay with PayPal or a card, and give your delivery address there.</p>
      <div className="mt-4 max-w-md">
        {CLIENT_ID ? <PayPalButtons items={items} noteRef={noteRef} onPaid={(id) => { writeBasket([]); setDone(id); }} onError={setErr} /> : <p className="text-[14px]">Online payment opens very soon. Meanwhile, <a className="underline" href="mailto:happy@indigoandlavender.love">order by email</a>.</p>}
      </div>
      {err && <p className="mt-4 text-[14px] text-[#C8102E]">{err}</p>}
    </div>
  );
}

function PayPalButtons({ items, noteRef, onPaid, onError }: { items: Item[]; noteRef: React.MutableRefObject<string>; onPaid: (id: string) => void; onError: (e: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  useEffect(() => {
    let alive = true;
    const render = () => {
      if (!alive || !box.current || !window.paypal) return;
      box.current.innerHTML = "";
      window.paypal.Buttons({
        style: { layout: "vertical", color: "black", shape: "rect", label: "pay", height: 50 },
        createOrder: async () => {
          onError("");
          const r = await fetch("/api/checkout/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: itemsRef.current }) });
          const j = await r.json();
          if (!r.ok) { onError(j.error || "Payment is not available right now."); throw new Error(j.error); }
          return j.id;
        },
        onApprove: async (data: { orderID: string }) => {
          const r = await fetch("/api/checkout/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderID: data.orderID, note: noteRef.current }) });
          const j = await r.json();
          if (j.success) onPaid(j.orderId); else onError(j.error || "We could not confirm the payment. Please write to us.");
        },
        onError: () => onError("PayPal could not complete the payment. Please try again."),
      }).render(box.current);
    };
    if (window.paypal) render();
    else if (!document.querySelector('script[src*="paypal.com/sdk"]')) {
      const s = document.createElement("script");
      s.src = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&currency=EUR`;
      s.async = true;
      s.onload = render;
      s.onerror = () => onError("PayPal did not load. Please refresh the page.");
      document.head.appendChild(s);
    }
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div ref={box} />;
}

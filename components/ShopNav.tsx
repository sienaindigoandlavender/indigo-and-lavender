"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import BasketIcon from "./BasketIcon";
import { FAMILIES } from "@/lib/products";
import { basketCount, BASKET_EVENT } from "@/lib/basket";

/* The house burger, as on riaddisiena.com and slowmorocco.com: two uneven lines that cross into an X,
   and a full-screen menu that unrolls from the top. Here the menu is ink blue, like the footer. */
export default function ShopNav() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const f = () => setCount(basketCount());
    f();
    window.addEventListener(BASKET_EVENT, f);
    window.addEventListener("storage", f);
    return () => { window.removeEventListener(BASKET_EVENT, f); window.removeEventListener("storage", f); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const close = () => setOpen(false);
  const line = open ? "bg-white" : "bg-[#1C1917]";

  return (
    <>
      <div className="bg-ink text-white text-center text-[11px] md:text-[12px] tracking-[0.14em] uppercase py-2.5 px-4">
        <span className="md:hidden">Free shipping, worldwide</span>
        <span className="hidden md:inline">Free shipping, worldwide · Shipped from Marrakech</span>
      </div>
      <header className={`top-0 z-[70] transition-colors duration-300 ${open ? "fixed inset-x-0 bg-transparent border-b border-transparent" : "sticky bg-white border-b border-ink/10"}`}>
        <div className="relative px-4 md:px-8 h-16 md:h-24 lg:h-[6.5rem] flex items-center justify-center">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[70] w-8 h-8 flex flex-col items-start justify-center gap-[5px] group"
          >
            <span className={`block h-[1.5px] transition-all duration-500 origin-left ${line} ${open ? "w-6 rotate-[40deg] translate-y-[0.5px]" : "w-7 group-hover:w-6"}`} />
            <span className={`block h-[1.5px] transition-all duration-500 origin-left ${line} ${open ? "w-6 rotate-[-40deg] -translate-y-[0.5px]" : "w-5 group-hover:w-6"}`} />
          </button>
          <Link href="/" onClick={close} aria-label="Indigo & Lavender" className="relative z-[70]">
            <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className={`h-9 w-auto md:h-16 lg:h-[4.5rem] transition-[filter] duration-300 ${open ? "brightness-0 invert" : ""}`} priority />
          </Link>
          <Link href="/basket" onClick={close} aria-label="Basket" className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[70] flex items-center gap-1.5 hover:opacity-60 ${open ? "text-white" : ""}`}>
            <BasketIcon className="h-6 w-6 -mt-1" /><span className="text-[13px]">{count}</span>
          </Link>
        </div>
      </header>

      {/* full-screen menu, unrolling from the top */}
      <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-[#1E2A4A] origin-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "scale-y-100" : "scale-y-0"}`} />
        <div className={`relative h-full overflow-y-auto flex flex-col justify-between px-6 md:px-12 lg:px-16 pt-32 md:pt-48 pb-8 text-white transition-opacity duration-500 ${open ? "opacity-100 delay-200" : "opacity-0"}`}>
          <div className="grid md:grid-cols-12 gap-12">
            <nav className="md:col-span-7 flex flex-col">
              <p className="text-[11px] tracking-[0.2em] uppercase mb-5">Shop</p>
              {FAMILIES.map((f) => (
                <Link key={f.key} href={`/${f.key}`} onClick={close} tabIndex={open ? 0 : -1} className="il-serif text-[clamp(2.2rem,6vw,4rem)] lg:text-[clamp(1.65rem,4.5vw,3rem)] leading-[1.12] hover:opacity-60 transition-opacity">{f.name}</Link>
              ))}
            </nav>
            <div className="md:col-span-4 md:col-start-9 flex flex-col gap-10">
              <nav className="flex flex-col">
                <p className="text-[11px] tracking-[0.2em] uppercase mb-4">Read</p>
                <Link href="/journal" onClick={close} tabIndex={open ? 0 : -1} className="il-serif text-[1.8rem] lg:text-[1.5rem] leading-snug hover:opacity-60">The Journal</Link>
                <Link href="/about" onClick={close} tabIndex={open ? 0 : -1} className="il-serif text-[1.8rem] lg:text-[1.5rem] leading-snug hover:opacity-60">About</Link>
              </nav>
              <nav className="flex flex-col gap-2 text-[12px] tracking-[0.18em] uppercase">
                <p className="text-[11px] tracking-[0.2em] uppercase mb-2">Help</p>
                <Link href="/contact" onClick={close} tabIndex={open ? 0 : -1} className="hover:underline underline-offset-4">Contact</Link>
                <Link href="/shipping" onClick={close} tabIndex={open ? 0 : -1} className="hover:underline underline-offset-4">Shipping</Link>
                <Link href="/returns" onClick={close} tabIndex={open ? 0 : -1} className="hover:underline underline-offset-4">Returns</Link>
                <Link href="/trade" onClick={close} tabIndex={open ? 0 : -1} className="hover:underline underline-offset-4">Trade</Link>
              </nav>
            </div>
          </div>
          <p className="mt-16 text-[11px] tracking-[0.2em] uppercase">Long lunches, salty hair · Since 2012</p>
        </div>
      </div>
    </>
  );
}

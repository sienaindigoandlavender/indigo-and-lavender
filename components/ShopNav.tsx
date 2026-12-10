"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import BasketIcon from "./BasketIcon";
import { FAMILIES } from "@/lib/products";

/* The house burger, as on riaddisiena.com and slowmorocco.com: two uneven lines that cross into an X,
   and a full-screen menu that unrolls from the top. Here the menu is ink blue, like the footer. */
export default function ShopNav() {
  const [open, setOpen] = useState(false);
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
  const line = "bg-[#1C1917]";
  const [group, setGroup] = useState(0);

  return (
    <>
      <div className="bg-ink text-white text-center text-[11px] md:text-[12px] tracking-[0.14em] uppercase py-2.5 px-4">
        <span className="md:hidden">Made by hand in Morocco</span>
        <span className="hidden md:inline">Made by hand in Morocco · Shipped from Marrakech</span>
      </div>
      <header className={`sticky top-0 z-[70] transition-colors duration-300 ${open ? "bg-transparent border-b border-transparent" : "bg-white border-b border-ink/10"}`}>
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
            <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className={`h-9 w-auto md:h-16 lg:h-[4.5rem] transition-[filter] duration-300 `} priority />
          </Link>
          <Link href="/basket" onClick={close} aria-label="Basket" className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[70] flex items-center gap-1.5 hover:opacity-60 `}>
            <BasketIcon className="h-6 w-6 -mt-1" /><span className="text-[13px]">0</span>
          </Link>
        </div>
      </header>

      {/* full-screen menu, as on slowmorocco.com: sage, unrolling from the top, groups that open with a + */}
      <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-[#c8c4b8] origin-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "scale-y-100" : "scale-y-0"}`} />
        <div className={`relative h-full overflow-y-auto flex flex-col justify-between px-6 md:px-10 lg:px-14 pt-28 md:pt-40 pb-6 text-[#1C1917] transition-opacity duration-500 ${open ? "opacity-100 delay-200" : "opacity-0"}`}>
          <nav className="flex flex-col">
            {[
              { head: "Shop", items: [...FAMILIES.map((f) => ({ href: `/${f.key}`, label: f.name }))] },
              { head: "Read", items: [{ href: "/journal", label: "The Journal" }, { href: "/about", label: "About" }] },
              { head: "Good to know", items: [{ href: "/shipping", label: "Shipping" }, { href: "/returns", label: "Returns" }, { href: "/contact", label: "Contact" }] },
            ].map((g, gi) => (
              <div key={g.head} className="mb-3 md:mb-4 w-full md:w-64">
                <button type="button" onClick={() => setGroup(group === gi ? -1 : gi)} aria-expanded={group === gi} tabIndex={open ? 0 : -1}
                  className="w-full flex items-center justify-between gap-6 text-[13px] tracking-[0.12em] uppercase hover:opacity-60 transition-opacity py-1">
                  <span>{g.head}</span>
                  <span aria-hidden className="text-[18px] leading-none font-light">{group === gi ? "\u2212" : "+"}</span>
                </button>
                <div className={`${group === gi ? "flex" : "hidden"} flex-col pt-1 pb-2`}>
                  {g.items.map((it) => (
                    <Link key={it.href} href={it.href} onClick={close} tabIndex={open ? 0 : -1} className="text-sm hover:opacity-60 transition-opacity py-0.5">{it.label}</Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <p className="pt-6 text-[12px] tracking-[0.2em] uppercase">Made by hand in Morocco · Since 2012</p>
        </div>
      </div>
    </>
  );
}

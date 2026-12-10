import Link from "next/link";
import Image from "next/image";
import Newsletter from "./Newsletter";
import ShopNav from "./ShopNav";
import { FAMILIES, stockOf, MTO, type Product } from "@/lib/products";

export function ShopHeader() {
  return <ShopNav />;
}

/* The house ombre footer, as on every site of the ecosystem: three levels, no borders; here in ink blue (#1E2A4A, #18223D, #111830) on her word. */
export function ShopFooter() {
  return (
    <>
      <Newsletter />
      <footer className="text-white">
        <div className="bg-[#1E2A4A] px-6 md:px-12 lg:px-16 pt-20 pb-12 md:pt-28 lg:pt-24 text-center">
          <p className="text-[11px] tracking-[0.2em] uppercase">Indigo &amp; Lavender · Since 2012</p>
          <p className="il-serif mx-auto mt-6 max-w-3xl text-[clamp(2.2rem,4.8vw,4.2rem)] lg:text-[clamp(1.65rem,3.6vw,3.15rem)] leading-[1.04]">Long lunches, salty hair. See you by the sea.</p>
          <Link href="/contact" className="mt-8 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-white pb-1 hover:opacity-70">Say hello</Link>
          <nav className="mx-auto mt-16 md:mt-20 max-w-5xl border-t border-white/25 pt-8 flex flex-wrap justify-center gap-x-8 gap-y-4 text-[11px] tracking-[0.2em] uppercase">
            {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="hover:opacity-60">{f.short}</Link>)}
            <Link href="/journal" className="hover:opacity-60">Journal</Link>
            <Link href="/about" className="hover:opacity-60">About</Link>
            <Link href="/shipping" className="hover:opacity-60">Shipping</Link>
            <Link href="/returns" className="hover:opacity-60">Returns</Link>
            <Link href="/contact" className="hover:opacity-60">Contact</Link>
            <Link href="/trade" className="hover:opacity-60">Trade</Link>
          </nav>
          <p className="mt-10 text-[13px]">Designers, boutiques and hotels: <Link href="/trade" className="border-b border-white pb-0.5 hover:opacity-70">trade prices on request</Link></p>
          <div className="mt-12 md:mt-14">
            <p className="text-[11px] tracking-[0.2em] uppercase">Our other houses</p>
            <ul className="mt-4 space-y-1.5">
              {[
                ["Tilwen", "https://www.tilwen.com"],
                ["Zfriti", "https://www.zfriti.com"],
                ["Slow Morocco", "https://www.slowmorocco.com"],
                ["Riad di Siena", "https://www.riaddisiena.com"],
              ].map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener" className="il-serif text-[1.35rem] lg:text-[1.2rem] hover:opacity-60">{n}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="bg-[#18223D] px-6 md:px-12 lg:px-16 py-12 md:py-16 flex justify-center">
          <Link href="/" aria-label="Indigo & Lavender" className="block w-full max-w-[1100px]">
            <img src="/logo-line.svg" alt="indigo + lavender" className="w-full h-auto invert" />
          </Link>
        </div>
        <div className="bg-[#111830] px-6 md:px-12 lg:px-16 py-5 flex flex-col md:flex-row gap-3 justify-between text-[12px]">
          <p>© {new Date().getFullYear()} Indigo &amp; Lavender · Free shipping · Shipped from Marrakech</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2"><Link href="/terms#intellectual-property" className="hover:underline underline-offset-4">All photographs © Indigo &amp; Lavender. Not to be reproduced without our permission.</Link><Link href="/terms" className="hover:underline underline-offset-4">Terms</Link><Link href="/privacy" className="hover:underline underline-offset-4">Privacy</Link></div>
        </div>
      </footer>
    </>
  );
}

export function Card({ p }: { p: Product }) {
  const out = stockOf(p.slug) <= 0;
  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] bg-[#f6f6f6] overflow-hidden">
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" className={`${p.madeToOrder ? "object-contain p-4" : "object-cover"} mix-blend-multiply transition-opacity duration-500 group-hover:opacity-90`} />
        {(p.family === "blankets" || p.family === "towels") && p.gallery?.[0] && (
          <Image src={p.gallery[0]} alt={`${p.name}, folded`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
        {out && <span className="absolute top-3 right-3 z-10 bg-[#C8102E] text-white px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase">Sold out</span>}
      </div>
      <div className="mt-3 px-1 flex justify-between gap-4 text-[13px]">
        <span className="group-hover:underline underline-offset-4">{p.name}</span>
        <span>{p.price ? `€${p.price}` : ""}</span>
      </div>
      <p className="px-1 text-[12px] mt-0.5">{FAMILIES.find((f) => f.key === p.family)?.one}{p.madeToOrder || p.lead === MTO ? " · Made to order" : ""}</p>
    </Link>
  );
}

export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="shop">
      <ShopHeader />
      <main className="px-6 md:px-12">
        <h1 className="pt-20 pb-14 md:pt-28 text-[clamp(2.2rem,5vw,4rem)] lg:text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.05] tracking-[-0.03em] font-light">{title}</h1>
        <div className="max-w-2xl text-[16px] leading-[1.75] [&_h2]:text-[13px] [&_h2]:tracking-[0.18em] [&_h2]:uppercase [&_h2]:mt-12 [&_h2]:mb-3 [&_p]:mb-4 [&_a]:underline">{children}</div>
      </main>
      <ShopFooter />
    </div>
  );
}

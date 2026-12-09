import Link from "next/link";
import Image from "next/image";
import BasketIcon from "./BasketIcon";
import Newsletter from "./Newsletter";
import { FAMILIES, stockOf, type Product } from "@/lib/products";

export function ShopHeader() {
  return (
    <>
      <div className="bg-ink text-white text-center text-[12px] tracking-[0.14em] uppercase py-2.5 px-4">Made by hand in Morocco · Shipped from Marrakech</div>
      <header className="sticky top-0 z-30 bg-white border-b border-ink/10">
        <div className="relative px-4 md:px-8 pt-5 pb-3 md:pt-7 md:pb-4 flex justify-center">
          <Link href="/" aria-label="Indigo & Lavender">
            <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className="h-11 w-auto md:h-16 lg:h-[4.5rem]" priority />
          </Link>
          <Link href="/basket" aria-label="Basket" className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex items-center gap-1.5 hover:opacity-60"><BasketIcon className="h-6 w-6 -mt-1" /><span className="text-[13px]">0</span></Link>
        </div>
        <nav className="px-4 pb-3 md:pb-4 flex justify-center gap-4 md:gap-10 text-[11px] md:text-[12px] tracking-[0.16em] uppercase">
          {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="whitespace-nowrap hover:underline underline-offset-[6px]">{f.short}</Link>)}
          <Link href="/journal" className="whitespace-nowrap hover:underline underline-offset-[6px]">Journal</Link>
        </nav>
      </header>
    </>
  );
}

const col = "text-[12px] tracking-[0.18em] uppercase mb-5";
/* The house ombre footer, as on every site of the ecosystem: three levels, no borders; here in ink blue (#1E2A4A, #18223D, #111830) on her word. */
export function ShopFooter() {
  return (
    <>
      <Newsletter />
      <footer className="text-white">
        <div className="bg-[#1E2A4A] px-6 md:px-12 lg:px-16 pt-20 pb-16 md:pt-28 md:pb-20 lg:pt-24 grid md:grid-cols-12 gap-14">
          <div className="md:col-span-5">
            <p className="text-[11px] tracking-[0.2em] uppercase">Indigo &amp; Lavender · Since 2012</p>
            <p className="il-serif mt-6 text-[clamp(2.2rem,4.4vw,3.8rem)] lg:text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.04]">Long lunches, salty hair. See you by the sea.</p>
            <Link href="/contact" className="mt-8 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-white pb-1 hover:opacity-70">Say hello</Link>
          </div>
          <div className="md:col-span-6 md:col-start-7 grid grid-cols-2 gap-10 text-[14px]">
            <div><p className={col}>Shop</p><ul className="space-y-3">{FAMILIES.map((f) => <li key={f.key}><Link href={`/${f.key}`} className="hover:underline underline-offset-4">{f.short}</Link></li>)}</ul></div>
            <div><p className={col}>Help</p><ul className="space-y-3">
              <li><Link href="/about" className="hover:underline underline-offset-4">About</Link></li>
              <li><Link href="/journal" className="hover:underline underline-offset-4">Journal</Link></li>
              <li><Link href="/shipping" className="hover:underline underline-offset-4">Shipping</Link></li>
              <li><Link href="/returns" className="hover:underline underline-offset-4">Returns</Link></li>
              <li><Link href="/contact" className="hover:underline underline-offset-4">Contact</Link></li>
            </ul></div>
          </div>
        </div>
        <div className="bg-[#18223D] px-6 md:px-12 lg:px-16 py-12 md:py-16 flex justify-center">
          <Link href="/" aria-label="Indigo & Lavender" className="block w-full max-w-[1100px]">
            <img src="/logo-line.svg" alt="indigo + lavender" className="w-full h-auto invert" />
          </Link>
        </div>
        <div className="bg-[#111830] px-6 md:px-12 lg:px-16 py-5 flex flex-col md:flex-row gap-3 justify-between text-[12px]">
          <p>© {new Date().getFullYear()} Indigo &amp; Lavender · Made by hand in Morocco · Shipped from Marrakech</p>
          <div className="flex gap-6"><Link href="/terms" className="hover:underline underline-offset-4">Terms</Link><Link href="/privacy" className="hover:underline underline-offset-4">Privacy</Link></div>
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
        {out && <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.16em] uppercase">Sold out</span>}
      </div>
      <div className="mt-3 px-1 flex justify-between gap-4 text-[13px]">
        <span className="group-hover:underline underline-offset-4">{p.name}</span>
        <span>{p.price ? `€${p.price}` : ""}</span>
      </div>
      <p className="px-1 text-[12px] mt-0.5">{FAMILIES.find((f) => f.key === p.family)?.one}{p.madeToOrder ? " · Made to order" : ""}</p>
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

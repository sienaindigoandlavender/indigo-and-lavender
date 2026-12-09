import Link from "next/link";
import Image from "next/image";
import BasketIcon from "./BasketIcon";
import { FAMILIES, EMAIL, WHATSAPP, stockOf, type Product, type Family } from "@/lib/products";

/** Each family on its own sunlit wash: sand for the baskets, rose for the blankets, sea for the towels. */
export const WASH: Record<Family, string> = { baskets: "#FFF3DE", blankets: "#FDEBF3", towels: "#E7F1FB" };

export function ShopHeader() {
  return (
    <>
      <div className="bg-lav text-indigo text-center text-[12px] tracking-[0.14em] uppercase py-2.5 px-4">Made by hand in Morocco · Shipped from Marrakech</div>
      <header className="px-6 md:px-12 pt-7 pb-6 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Indigo & Lavender">
          <Image src="/cat.png" alt="" width={36} height={36} className="h-12 w-12" priority />
          <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className="h-9 w-auto md:h-11" priority />
        </Link>
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex gap-8 text-[13px] tracking-[0.14em] uppercase text-indigo">
            {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="hover:opacity-60 transition-opacity">{f.name}</Link>)}
          </nav>
          <Link href="/basket" aria-label="Basket" className="flex items-center gap-1.5 hover:opacity-60"><BasketIcon className="h-6 w-6 -mt-1" /><span className="text-[13px]">0</span></Link>
        </div>
      </header>
      <nav className="md:hidden px-6 pb-4 flex gap-6 text-[12px] tracking-[0.14em] uppercase overflow-x-auto">
        {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="whitespace-nowrap">{f.name}</Link>)}
      </nav>
    </>
  );
}

const col = "text-[12px] tracking-[0.18em] uppercase mb-5";
export function ShopFooter() {
  return (
    <footer className="mt-40 bg-lav">
      <div className="px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-[14px]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-3" aria-label="Indigo & Lavender"><Image src="/cat.png" alt="" width={32} height={32} className="h-8 w-8" /><Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className="h-7 w-auto" /></Link>
          <p className="mt-5 max-w-[16rem]">Baskets, blankets and towels, made by hand in Morocco since 2012.</p>
        </div>
        <div><p className={col}>Shop</p><ul className="space-y-3">{FAMILIES.map((f) => <li key={f.key}><Link href={`/${f.key}`} className="hover:opacity-60">{f.name}</Link></li>)}</ul></div>
        <div><p className={col}>Help</p><ul className="space-y-3">
          <li><Link href="/shipping" className="hover:opacity-60">Shipping</Link></li>
          <li><Link href="/returns" className="hover:opacity-60">Returns</Link></li>
          <li><Link href="/contact" className="hover:opacity-60">Contact</Link></li>
        </ul></div>
        <div><p className={col}>Write to us</p><ul className="space-y-3">
          <li><a href={`mailto:${EMAIL}`} className="hover:opacity-60 break-all">{EMAIL}</a></li>
          <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener" className="hover:opacity-60">WhatsApp</a></li>
        </ul></div>
      </div>
      <div className="px-6 md:px-12 py-6 border-t border-[#26357F]/20 flex flex-col md:flex-row gap-3 justify-between text-[12px]">
        <p>© {new Date().getFullYear()} Indigo &amp; Lavender · Marrakech</p>
        <div className="flex gap-6"><Link href="/terms" className="hover:opacity-60">Terms</Link><Link href="/privacy" className="hover:opacity-60">Privacy</Link></div>
      </div>
    </footer>
  );
}

export function Card({ p }: { p: Product }) {
  const out = stockOf(p.slug) <= 0;
  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden" style={{ background: WASH[p.family] }}>
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04] group-hover:-rotate-1" />
        {out && <span className="absolute top-3 left-3 bg-white text-indigo text-[11px] tracking-[0.14em] uppercase px-2.5 py-1">Sold out</span>}
      </div>
      <div className="mt-4 flex justify-between gap-4 items-baseline">
        <span className="il-display text-[1.45rem] leading-none text-indigo">{p.name}</span>
        <span>{p.price ? `€${p.price}` : ""}</span>
      </div>
      <p className="text-[13px] mt-1">{p.line}</p>
    </Link>
  );
}

export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="shop">
      <ShopHeader />
      <main className="px-6 md:px-12">
        <h1 className="il-display text-indigo pt-20 pb-14 md:pt-28 text-[clamp(2.6rem,5.5vw,4.6rem)] lg:text-[clamp(2rem,4.1vw,3.45rem)] leading-[1.02]">{title}</h1>
        <div className="max-w-2xl text-[16px] leading-[1.75] [&_h2]:text-[13px] [&_h2]:tracking-[0.18em] [&_h2]:uppercase [&_h2]:mt-12 [&_h2]:mb-3 [&_p]:mb-4 [&_a]:underline">{children}</div>
      </main>
      <ShopFooter />
    </div>
  );
}

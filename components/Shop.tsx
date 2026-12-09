import Link from "next/link";
import Image from "next/image";
import BasketIcon from "./BasketIcon";
import Newsletter from "./Newsletter";
import { FAMILIES, EMAIL, WHATSAPP, stockOf, type Product } from "@/lib/products";

export function ShopHeader() {
  return (
    <>
      <div className="bg-ink text-white text-center text-[12px] tracking-[0.14em] uppercase py-2.5 px-4">Made by hand in Morocco · Shipped from Marrakech</div>
      <header className="sticky top-0 z-30 bg-white border-b border-ink/10">
        <div className="px-4 md:px-8 h-16 md:h-20 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 justify-self-start" aria-label="Indigo & Lavender">
            <Image src="/cat.png" alt="" width={36} height={36} className="h-9 w-9 md:h-10 md:w-10" priority />
            <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className="h-7 w-auto md:h-9" priority />
          </Link>
          <nav className="hidden md:flex gap-9 text-[12px] tracking-[0.16em] uppercase">
            {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="hover:underline underline-offset-[6px]">{f.short}</Link>)}
          </nav>
          <div className="flex justify-end">
            <Link href="/basket" aria-label="Basket" className="flex items-center gap-1.5 hover:opacity-60"><BasketIcon className="h-6 w-6 -mt-1" /><span className="text-[13px]">0</span></Link>
          </div>
        </div>
        <nav className="md:hidden px-4 pb-3 flex justify-center gap-6 text-[11px] tracking-[0.16em] uppercase">
          {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="whitespace-nowrap">{f.short}</Link>)}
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
        <div className="bg-[#1E2A4A] px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-[14px]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3" aria-label="Indigo & Lavender">
              <Image src="/cat.png" alt="" width={32} height={32} className="h-9 w-9" />
              <Image src="/logo.png" alt="indigo + lavender" width={437} height={117} className="h-7 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-5 max-w-[16rem]">Baskets, blankets, towels, poufs and rugs, made by hand in Morocco since 2012.</p>
          </div>
          <div><p className={col}>Shop</p><ul className="space-y-3">{FAMILIES.map((f) => <li key={f.key}><Link href={`/${f.key}`} className="hover:underline underline-offset-4">{f.name}</Link></li>)}</ul></div>
          <div><p className={col}>Help</p><ul className="space-y-3">
            <li><Link href="/about" className="hover:underline underline-offset-4">About</Link></li>
            <li><Link href="/shipping" className="hover:underline underline-offset-4">Shipping</Link></li>
            <li><Link href="/returns" className="hover:underline underline-offset-4">Returns</Link></li>
            <li><Link href="/contact" className="hover:underline underline-offset-4">Contact</Link></li>
          </ul></div>
          <div><p className={col}>Write to us</p><ul className="space-y-3">
            <li><a href={`mailto:${EMAIL}`} className="hover:underline underline-offset-4 break-all">{EMAIL}</a></li>
            <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener" className="hover:underline underline-offset-4">WhatsApp</a></li>
          </ul></div>
        </div>
        <div className="bg-[#18223D] px-6 md:px-12 py-6 flex flex-wrap gap-x-8 gap-y-2 text-[12px] tracking-[0.14em] uppercase">
          <span>Made by hand in Morocco</span>
          <span>Shipped from Marrakech</span>
          <span>Since 2012</span>
        </div>
        <div className="bg-[#111830] px-6 md:px-12 py-5 flex flex-col md:flex-row gap-3 justify-between text-[12px]">
          <p>© {new Date().getFullYear()} Indigo &amp; Lavender · Marrakech</p>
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

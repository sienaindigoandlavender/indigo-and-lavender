import Link from "next/link";
import Image from "next/image";
import CatMark from "./CatMark";
import { FAMILIES, type Product } from "@/lib/products";

export function ShopHeader() {
  return (
    <header className="px-6 md:px-12 pt-8 pb-6 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3 text-ink">
        <CatMark />
        <span className="text-[13px] tracking-[0.28em] uppercase">Indigo &amp; Lavender</span>
      </Link>
      <nav className="hidden md:flex gap-8 text-[13px] tracking-[0.14em] uppercase">
        {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`} className="hover:opacity-60 transition-opacity">{f.name}</Link>)}
      </nav>
    </header>
  );
}

export function ShopFooter() {
  return (
    <footer className="mt-40 px-6 md:px-12 py-12 border-t border-ink/10 flex flex-col md:flex-row gap-6 md:items-center justify-between text-[13px]">
      <div className="flex items-center gap-3"><CatMark className="w-5 h-5" /><span className="tracking-[0.28em] uppercase">Indigo &amp; Lavender</span></div>
      <nav className="flex flex-wrap gap-6 tracking-[0.14em] uppercase md:hidden">
        {FAMILIES.map((f) => <Link key={f.key} href={`/${f.key}`}>{f.name}</Link>)}
      </nav>
      <p>Made by hand in Morocco</p>
    </footer>
  );
}

export function Card({ p }: { p: Product }) {
  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] bg-[#f7f7f7] overflow-hidden">
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-4 flex justify-between gap-4 text-[15px]">
        <span>{p.name}</span>
        <span>{p.price ? `€${p.price}` : ""}</span>
      </div>
      <p className="text-[13px] mt-1">{p.line}</p>
    </Link>
  );
}

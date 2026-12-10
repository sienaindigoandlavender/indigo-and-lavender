import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { RowHead } from "@/components/Mag";
import AddToBasket from "@/components/AddToBasket";
import { PRODUCTS, FAMILIES, bySlug, byFamily, EMAIL, stockOf, RUG_SIZES, MTO } from "@/lib/products";
import RugOrder from "@/components/RugOrder";
import { SwatchStrip } from "@/components/Swatches";
import { productLd, crumbs, ld, kindOf } from "@/lib/seo";

export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) return {};
  const fam = FAMILIES.find((f) => f.key === p.family)!;
  const title = `${p.name} ${kindOf(fam.one)} · Indigo & Lavender`;
  return { title, description: `${p.line} ${p.detail}`.slice(0, 300), alternates: { canonical: `/shop/${p.slug}` }, openGraph: { type: "website", title, url: `/shop/${p.slug}`, images: [p.image] } };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  const fam = FAMILIES.find((f) => f.key === p.family)!;
  const msg = encodeURIComponent(`Hello, I would like the ${p.name} (${fam.name}) from indigoandlavender.love.`);
  const out = stockOf(p.slug) <= 0;
  const ask = encodeURIComponent(`Hello, please tell me when the ${p.name} (${fam.name}) is back.`);
  const more = byFamily(p.family).filter((x) => x.slug !== p.slug).slice(0, 4);
  return (
    <div className="shop">
      <ShopHeader />
      <main className="px-4 md:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={ld([productLd(p), crumbs([["Home", "/"], [fam.name, `/${p.family}`], [p.name, `/shop/${p.slug}`]])])} />
        <p className="pt-6 text-[11px] tracking-[0.18em] uppercase"><Link href="/" className="hover:underline underline-offset-4">Home</Link> / <Link href={`/${p.family}`} className="hover:underline underline-offset-4">{fam.short}</Link> / {p.name}</p>
        <div className="pt-6 md:pt-8 grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16 lg:gap-24 items-start">
          <div className="grid gap-2">
            <div className="relative aspect-[4/5] bg-[#f6f6f6]">
              <Image src={p.image} alt={p.name} fill sizes="(min-width:768px) 58vw, 100vw" className={`${p.madeToOrder ? "object-contain" : "object-cover"} mix-blend-multiply`} priority />
              {out && <span className="absolute top-4 right-4 z-10 bg-[#C8102E] text-white px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase">Sold out</span>}
            </div>
            {(p.gallery || []).map((g) => (
              <div key={g} className="relative aspect-[4/5] bg-[#f6f6f6]">
                <Image src={g} alt={`${p.name}, detail`} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="md:sticky md:top-28 md:pt-10">
            <p className="text-[11px] tracking-[0.18em] uppercase">{fam.one}</p>
            <h1 className="il-serif mt-3 text-[clamp(2.2rem,4vw,3.4rem)] lg:text-[clamp(1.65rem,3vw,2.55rem)] leading-[1.02]">{p.name}</h1>
            <p className="mt-2 text-[15px]">{p.line}</p>
            {p.tone && (
              <div className="mt-6 max-w-sm">
                <p className="text-[11px] tracking-[0.18em] uppercase mb-2">The {p.tone.family} palette · {p.tone.code}</p>
                <SwatchStrip earth={p.tone.family} current={p.tone.step} />
              </div>
            )}
            
            {p.sizes && (
              <div className="mt-6">
                <p className="text-[11px] tracking-[0.18em] uppercase">{p.sizes.length === 3 ? "Three sizes" : "Sizes"}</p>
                <ul className="mt-2 text-[14px] leading-relaxed">{p.sizes.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            )}
            <p className="mt-6 text-[15px] tracking-[0.04em]">{p.madeToOrder ? "Made to order · Price on request" : out ? "Sold out" : p.price ? `€${p.price}` : "Price on request"}</p>
            {p.lead && !out && <p className="mt-1 text-[13px]">{p.lead}</p>}
            {p.madeToOrder ? (
              <RugOrder name={p.name} sizes={RUG_SIZES} email={EMAIL} />
            ) : out ? (
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Back in stock: " + p.name)}&body=${ask}`} className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Tell me when it&apos;s back</a>
                <a href={`/contact?about=${encodeURIComponent(p.name)}`} className="border border-ink px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:bg-ink hover:text-white">Ask about this piece</a>
              </div>
            ) : (
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {p.price ? <AddToBasket slug={p.slug} /> : <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(p.name)}&body=${msg}`} className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Order by email</a>}
                <a href={`/contact?about=${encodeURIComponent(p.name)}`} className="border border-ink px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:bg-ink hover:text-white">Ask about this piece</a>
              </div>
            )}
            <details open className="mt-10 border-t border-ink/15 group">
              <summary className="py-4 flex justify-between cursor-pointer list-none text-[12px] tracking-[0.16em] uppercase [&::-webkit-details-marker]:hidden">Details<span aria-hidden className="group-open:rotate-45 transition-transform">+</span></summary>
              <p className="pb-5 text-[14px] leading-relaxed max-w-md">{p.detail}</p>
            </details>
            <ul className="border-t border-ink/15 text-[13px]">
              <li className="py-4 border-b border-ink/15 flex justify-between"><span>{p.family === "towels" ? "Handmade in Türkiye" : "Made by hand in Morocco"}</span><span>{p.madeToOrder ? "Knotted to your size" : p.lead === MTO ? "Made for you" : "Each piece varies a little"}</span></li>
              <li className="py-4 border-b border-ink/15 flex justify-between"><Link href="/shipping" className="hover:opacity-60">Shipping</Link><span>Free, tracked, from Marrakech</span></li>
              <li className="py-4 border-b border-ink/15 flex justify-between"><Link href="/returns" className="hover:opacity-60">Returns</Link><span>{p.madeToOrder || p.lead === MTO ? "Made for you, final sale" : "Final sale"}</span></li>
            </ul>
            
          </div>
        </div>
        {more.length > 0 && (
          <section className="mt-28 -mx-1 md:-mx-4 px-0">
            <RowHead title="You may also like" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[10px] gap-y-12">{more.map((x, i) => <div key={x.slug} className={i === 2 && more.length === 3 ? "hidden lg:block" : ""}><Card p={x} /></div>)}</div>
          </section>
        )}
      </main>
      <ShopFooter />
    </div>
  );
}

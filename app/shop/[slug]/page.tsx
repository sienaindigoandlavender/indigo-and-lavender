import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { PRODUCTS, FAMILIES, bySlug, byFamily, WHATSAPP, EMAIL, stockOf } from "@/lib/products";

export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  return p ? { title: `${p.name} · Indigo & Lavender`, description: p.detail, openGraph: { images: [p.image] } } : {};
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
      <main className="px-6 md:px-12">
        <div className="pt-10 md:pt-16 grid md:grid-cols-[1.3fr_1fr] gap-12 md:gap-24 items-start">
          <div className="relative aspect-[4/5] bg-[#f7f7f7]">
            <Image src={p.image} alt={p.name} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" priority />
          </div>
          <div className="md:sticky md:top-16 md:pt-24">
            <Link href={`/${p.family}`} className="text-[13px] tracking-[0.18em] uppercase hover:opacity-60">{fam.name}</Link>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] lg:text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.03em] font-light">{p.name}</h1>
            <p className="mt-4 text-[17px]">{p.line}</p>
            <p className="mt-8 text-[15px] leading-relaxed max-w-md">{p.detail}</p>
            <p className="mt-10 text-[17px]">{out ? "Sold out" : p.price ? `€${p.price}` : "Price on request"}</p>
            {out ? (
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Back in stock: " + p.name)}&body=${ask}`} className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Tell me when it&apos;s back</a>
                <a href={`https://wa.me/${WHATSAPP}?text=${ask}`} target="_blank" rel="noopener" className="border border-ink px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:bg-ink hover:text-white">Ask on WhatsApp</a>
              </div>
            ) : (
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={`https://wa.me/${WHATSAPP}?text=${msg}`} target="_blank" rel="noopener" className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Order on WhatsApp</a>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(p.name)}&body=${msg}`} className="border border-ink px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:bg-ink hover:text-white">Order by email</a>
              </div>
            )}
            <ul className="mt-10 border-t border-ink/15 text-[14px]">
              <li className="py-4 border-b border-ink/15 flex justify-between"><span>Made by hand in Morocco</span><span>Each piece varies a little</span></li>
              <li className="py-4 border-b border-ink/15 flex justify-between"><Link href="/shipping" className="hover:opacity-60">Shipping</Link><span>Tracked, from Marrakech</span></li>
              <li className="py-4 border-b border-ink/15 flex justify-between"><Link href="/returns" className="hover:opacity-60">Returns</Link><span>Final sale</span></li>
            </ul>
            
          </div>
        </div>
        {more.length > 0 && (
          <section className="mt-40">
            <h2 className="mb-10 text-[clamp(1.4rem,2.5vw,2rem)] tracking-[-0.02em] font-light">More {fam.name.toLowerCase()}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 md:gap-x-10">{more.map((x) => <Card key={x.slug} p={x} />)}</div>
          </section>
        )}
      </main>
      <ShopFooter />
    </div>
  );
}

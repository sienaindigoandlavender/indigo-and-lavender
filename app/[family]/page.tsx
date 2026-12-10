import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { FAMILIES, byFamily, basketGroups, EARTHS, type Family } from "@/lib/products";
import { SwatchStrip } from "@/components/Swatches";
import AddSet from "@/components/AddSet";
import { RowHead } from "@/components/Mag";
import { itemList, crumbs, ld } from "@/lib/seo";

/* A lifestyle picture for the families that have one; the others open on their first piece. */
const LIFE: Record<string, { src: string; alt: string }> = {
  baskets: { src: "/journal/packed-by-a-saturday-in-avignon.jpg", alt: "A French market basket home from the Saturday market in Avignon" },
  towels: { src: "/journal/notes-first-swim.jpg", alt: "A sky blue fouta drying on a warm rock by clear turquoise water" },
};

export const generateStaticParams = () => FAMILIES.map((f) => ({ family: f.key }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { family: string } }) {
  const f = FAMILIES.find((x) => x.key === params.family);
  return f ? { title: `${f.name} · Indigo & Lavender`, description: `${f.name} for Mediterranean living. ${f.line} Free shipping.`, alternates: { canonical: `/${f.key}` }, openGraph: { title: `${f.name} · Indigo & Lavender`, url: `/${f.key}` } } : {};
}

export default function FamilyPage({ params }: { params: { family: string } }) {
  const f = FAMILIES.find((x) => x.key === params.family);
  if (!f) notFound();
  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={ld([itemList(f.name, byFamily(f.key as Family)), crumbs([["Home", "/"], [f.name, `/${f.key}`]])])} />
        <section className="px-4 md:px-8 lg:px-12 pt-8 md:pt-10 grid md:grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="md:col-span-5 pb-2">
            <p className="text-[11px] tracking-[0.2em] uppercase"><Link href="/" className="hover:underline underline-offset-4">Home</Link> / {f.short}</p>
            <h1 className="il-serif mt-8 text-[clamp(2.6rem,6vw,5.2rem)] lg:text-[clamp(1.95rem,4.5vw,3.9rem)] leading-[0.98]">{f.name}</h1>
            <p className="mt-6 max-w-sm text-[16px] leading-[1.7]">{f.line}</p>
            <p className="mt-6 text-[11px] tracking-[0.2em] uppercase">{byFamily(f.key as Family).length} pieces · {f.key === "towels" ? "Handmade in Türkiye" : "Made by hand"}</p>
            {f.key === "poufs" && (
              <p className="mt-6 max-w-md text-[12px] leading-[2] tracking-[0.14em] uppercase">
                {EARTHS.map((e, i) => <span key={e.key}>{i > 0 && <span className="mx-2">·</span>}<a href={`#${e.key}`} className="hover:underline underline-offset-4">{e.name}</a></span>)}
              </p>
            )}
            {f.key === "baskets" && (
              <p className="mt-6 max-w-md text-[12px] leading-[2] tracking-[0.14em] uppercase">
                {basketGroups().map((g, i) => <span key={g.title}>{i > 0 && <span className="mx-2">·</span>}<a href={`#${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="hover:underline underline-offset-4">{g.title}</a></span>)}
              </p>
            )}
          </div>
          <div className="md:col-span-7">
            {f.key === "poufs" ? (
              <div className="grid grid-cols-4 gap-[6px] md:max-w-[560px] md:ml-auto">
                {EARTHS.flatMap((e) => e.shades.map(([name, hex], i) => (
                  <a key={name} href={`#${e.key}`} className="block group">
                    <div className="aspect-[5/3] border border-transparent group-hover:border-ink" style={{ background: hex }} />
                    <p className="mt-1 text-[10px] tracking-[0.14em] uppercase">{e.code} {String(i + 1).padStart(2, "0")} · {name}</p>
                  </a>
                )))}
              </div>
            ) : (
            <div className={`relative bg-[#f6f6f6] overflow-hidden ${LIFE[f.key] ? "aspect-[4/5] md:max-w-[520px] md:ml-auto" : "aspect-[16/10]"}`}>
              {LIFE[f.key]
                ? <Image src={LIFE[f.key].src} alt={LIFE[f.key].alt} fill priority sizes="(min-width:768px) 58vw, 100vw" className="object-cover" />
                : <Image src={byFamily(f.key as Family)[0].image} alt={f.name} fill priority sizes="(min-width:768px) 58vw, 100vw" className={f.key === "blankets" ? "object-cover object-[50%_65%]" : "object-contain p-8 mix-blend-multiply"} />}
            </div>
            )}
          </div>
        </section>
        {f.key === "poufs" ? EARTHS.map((e) => {
          const items = byFamily("poufs").filter((p) => p.tone?.family === e.key);
          return (
            <section key={e.key} id={e.key} className="px-4 md:px-8 lg:px-12 mt-16 md:mt-24 scroll-mt-28">
              <RowHead title={e.name} />
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
                <div className="md:col-span-4">
                  <p className="text-[15px] leading-[1.7] max-w-sm">{e.line}</p>
                  <div className="mt-6 max-w-sm"><SwatchStrip earth={e.key} /></div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <AddSet slugs={items.map((p) => p.slug)} label="Add all four" />
                    <span className="text-[12px] tracking-[0.12em] uppercase">The {e.name.toLowerCase()} stack · 4 × €150</span>
                  </div>
                </div>
                <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-x-[10px] gap-y-10">
                  {items.map((p) => <Card key={p.slug} p={p} />)}
                </div>
              </div>
            </section>
          );
        }) : f.key === "baskets" ? basketGroups().map((g) => (
          <div key={g.title} id={g.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="px-4 md:px-8 lg:px-12 mt-16 md:mt-20 scroll-mt-28">
            <RowHead title={g.title} />
            <p className="-mt-4 mb-8 text-[14px]">{g.line}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[10px] gap-y-12">
              {g.items.map((p) => <Card key={p.slug} p={p} />)}
            </div>
          </div>
        )) : (
        <div className="px-4 md:px-8 lg:px-12 mt-16 md:mt-20">
          <RowHead title={`All ${f.short.toLowerCase()}`} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[10px] gap-y-12">
            {byFamily(f.key as Family).map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </div>
        )}
        <div className="h-16 md:h-32 lg:h-24" />
      </main>
      <ShopFooter />
    </div>
  );
}

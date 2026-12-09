import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import HeroCarousel from "@/components/HeroCarousel";
import { FAMILIES, byFamily, PRODUCTS } from "@/lib/products";

/* A retailer's home page, after J.Crew and Banana Republic: edge-to-edge pictures, small capital labels, "Shop now". */

function Label({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="mt-4 px-4 md:px-0">
      {kicker ? <div className="text-[11px] tracking-[0.18em] uppercase">{kicker}</div> : null}
      <div className="mt-1 text-[clamp(1.25rem,2vw,1.6rem)] lg:text-[clamp(1rem,1.5vw,1.2rem)] tracking-[0.06em] uppercase">{title}</div>
      <span className="mt-2 inline-block text-[12px] tracking-[0.16em] uppercase underline underline-offset-[6px]">Shop now</span>
    </div>
  );
}

export default function Home() {
  const [, blankets, , poufs] = FAMILIES;
  const lead = (k: (typeof FAMILIES)[number]["key"]) => byFamily(k)[0];
  const arrivals = [byFamily("baskets")[1], byFamily("poufs")[0], byFamily("blankets")[2], byFamily("towels")[2], byFamily("poufs")[2], byFamily("baskets")[3]].filter(Boolean);

  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <HeroCarousel />

        {/* the families, edge to edge */}
        <section className="mt-2 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-2">
          {FAMILIES.map((f, i) => {
            const p = lead(f.key);
            return (
              <Link key={f.key} href={`/${f.key}`} className="group block">
                <div className="relative aspect-[4/5] md:aspect-[3/4] bg-[#f6f6f6] overflow-hidden">
                  <Image src={p.image} alt={f.name} fill priority={i === 0} sizes="(min-width:1024px) 25vw, 50vw" className="object-cover mix-blend-multiply transition-transform duration-[1200ms] group-hover:scale-[1.02]" />
                </div>
                <div className="px-3 md:px-5 pt-4 pb-2">
                  <div className="text-[11px] tracking-[0.18em] uppercase">Made in Morocco</div>
                  <div className="mt-1 text-[clamp(1.25rem,2vw,1.6rem)] lg:text-[clamp(1rem,1.5vw,1.2rem)] tracking-[0.06em] uppercase">{f.name}</div>
                  <span className="mt-2 inline-block text-[12px] tracking-[0.16em] uppercase underline underline-offset-[6px]">Shop now</span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* the line */}
        <section className="px-6 py-20 md:py-28 lg:py-24 text-center">
          <p className="text-[11px] tracking-[0.2em] uppercase">Indigo &amp; Lavender · Since 2012</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-[clamp(1.8rem,3.6vw,3rem)] lg:text-[clamp(1.35rem,2.7vw,2.25rem)] leading-[1.15] tracking-[0.04em] uppercase font-light">
            Made by hand in Morocco, for summers by the sea
          </h1>
          <Link href="/baskets" className="mt-7 inline-block bg-ink text-white px-10 py-4 text-[12px] tracking-[0.18em] uppercase hover:opacity-85">Shop the collection</Link>
        </section>

        {/* new arrivals */}
        <section className="px-3 md:px-4">
          <div className="px-1 mb-5 flex items-baseline justify-between">
            <h2 className="text-[12px] tracking-[0.18em] uppercase">New arrivals</h2>
            <Link href="/baskets" className="text-[12px] tracking-[0.16em] uppercase underline underline-offset-[6px]">Shop all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-2 gap-y-10">
            {arrivals.map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </section>

        {/* two large pictures */}
        <section className="mt-24 md:mt-32 grid md:grid-cols-2 gap-2 md:px-4">
          {[blankets, poufs].filter(Boolean).map((f) => {
            const p = byFamily(f.key)[1] ?? lead(f.key);
            return (
              <Link key={f.key} href={`/${f.key}`} className="group block">
                <div className="relative aspect-[4/5] bg-[#f6f6f6] overflow-hidden">
                  <Image src={p.image} alt={f.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover mix-blend-multiply transition-transform duration-[1200ms] group-hover:scale-[1.02]" />
                </div>
                <Label kicker={f.short} title={f.line.split(",")[0].replace(/\.$/, "")} />
              </Link>
            );
          })}
        </section>

        {/* shop by category */}
        <section className="mt-24 md:mt-32 px-3 md:px-4">
          <h2 className="px-1 mb-5 text-[12px] tracking-[0.18em] uppercase">Shop by category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {FAMILIES.map((f) => {
              const p = byFamily(f.key).slice(-1)[0];
              return (
                <Link key={f.key} href={`/${f.key}`} className="group block">
                  <div className="relative aspect-square bg-[#f6f6f6] overflow-hidden">
                    <Image src={p.image} alt={f.name} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover mix-blend-multiply" />
                  </div>
                  <p className="mt-3 px-1 text-[12px] tracking-[0.16em] uppercase group-hover:underline underline-offset-[6px]">{f.short}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* the promise, as a retailer states it */}
        <section className="mt-24 md:mt-32 border-y border-ink/10">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/10 text-center">
            {[
              ["Made by hand", "Woven in Morocco. Every piece varies a little."],
              ["Shipped from Marrakech", "Tracked delivery, packed by us."],
              [`${PRODUCTS.length} pieces`, "Baskets, blankets, towels and poufs, chosen one by one."],
            ].map(([t, s]) => (
              <div key={t} className="px-6 py-8">
                <p className="text-[12px] tracking-[0.18em] uppercase">{t}</p>
                <p className="mt-2 text-[13px]">{s}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <ShopFooter />
    </div>
  );
}

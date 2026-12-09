import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { FAMILIES, byFamily } from "@/lib/products";

export default function Home() {
  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <section className="px-6 md:px-12 pt-24 pb-32 md:pt-36 md:pb-44 max-w-5xl">
          <h1 className="text-[clamp(2.4rem,6vw,5rem)] lg:text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.03em] font-light">
            Baskets, blankets, towels<br />and poufs, made by hand in Morocco.
          </h1>
        </section>

        <section className="px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {FAMILIES.map((f) => {
            const hero = byFamily(f.key)[0];
            return (
              <Link key={f.key} href={`/${f.key}`} className="group block">
                <div className="relative aspect-[4/5] bg-[#f7f7f7] overflow-hidden">
                  <Image src={hero.image} alt={f.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" priority />
                </div>
                <h2 className="mt-5 text-[13px] tracking-[0.18em] uppercase">{f.name}</h2>
                <p className="mt-1 text-[15px]">{f.line}</p>
              </Link>
            );
          })}
        </section>

        {FAMILIES.map((f) => (
          <section key={f.key} className="px-6 md:px-12 mt-40">
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] tracking-[-0.02em] font-light">{f.name}</h2>
              <Link href={`/${f.key}`} className="text-[13px] tracking-[0.14em] uppercase hover:opacity-60">See all</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 md:gap-x-10">
              {byFamily(f.key).slice(0, 4).map((p) => <Card key={p.slug} p={p} />)}
            </div>
          </section>
        ))}
      </main>
      <ShopFooter />
    </div>
  );
}

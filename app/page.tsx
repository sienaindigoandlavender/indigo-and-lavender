import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card, WASH } from "@/components/Shop";
import { FAMILIES, byFamily } from "@/lib/products";

/* Mediterranean light: photographs from Unsplash (Unsplash licence), hotlinked as Unsplash asks, credited on the picture. */
const U = (id: string, w: number) => `https://images.unsplash.com/${id}?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=${w}`;
const LIGHT = {
  hero: { src: U("photo-1602584386319-fa8eb4361c2c", 1400), alt: "Wooden chairs by the sea in Little Venice, Mykonos", by: "Despina Galani", href: "https://unsplash.com/@despinagalani" },
  shutters: { src: U("photo-1607621623501-148e4e7f9d60", 1200), alt: "A green plant at a blue wooden window on a white wall", by: "Christos Andriopoulos", href: "https://unsplash.com/@likechristos" },
  harbour: { src: U("photo-1602008194020-13ac6665ebdb", 1600), alt: "A white house over the water in Naoussa, Paros", by: "Despina Galani", href: "https://unsplash.com/@despinagalani" },
};

const PLACES = ["Saint-Tropez", "Mykonos", "Puglia", "Essaouira", "Camargue", "Capri", "Formentera", "Paros", "Sidi Bou Saïd", "Hydra"];

function Credit({ by, href }: { by: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="absolute bottom-2 right-2 bg-white/90 px-2 py-0.5 text-[10px] tracking-[0.08em] text-[#111]">
      Photo {by} · Unsplash
    </a>
  );
}

export default function Home() {
  const basket = byFamily("baskets")[0];
  return (
    <div className="shop">
      <ShopHeader />
      <main>
        {/* the hero: words on white, the sea beside them */}
        <section className="px-6 md:px-12 pt-12 md:pt-20 grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-[12px] tracking-[0.22em] uppercase text-indigo">Since 2012 · Marrakech</p>
            <h1 className="il-display text-indigo mt-5 text-[clamp(3.2rem,8vw,7rem)] lg:text-[clamp(2.4rem,6vw,5.25rem)] leading-[0.95]">
              Mediterranean living, woven by hand.
            </h1>
            <p className="mt-7 max-w-md text-[17px] leading-relaxed">
              Market baskets that come home full of figs, foutas that dry in ten minutes on the rocks, and pom pom blankets for the
              evenings when the wind turns.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/baskets" className="bg-indigo text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase hover:opacity-90">Shop the baskets</Link>
              <Link href="/towels" className="border border-[#26357F] text-indigo px-8 py-4 text-[13px] tracking-[0.18em] uppercase hover:bg-[#26357F] hover:text-white">The foutas</Link>
            </div>
          </div>
          <div className="md:col-span-6 lg:col-span-7 relative">
            <div className="relative aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-[#EAF2FA]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LIGHT.hero.src} alt={LIGHT.hero.alt} className="absolute inset-0 h-full w-full object-cover" />
              <Credit by={LIGHT.hero.by} href={LIGHT.hero.href} />
            </div>
            {basket && (
              <Link
                href={`/shop/${basket.slug}`}
                className="group absolute -bottom-10 -left-4 md:-left-14 w-[42%] md:w-[38%] aspect-square overflow-hidden"
                style={{ background: WASH.baskets }}
              >
                <span className="relative block h-full w-full">
                  <Image src={basket.image} alt={basket.name} fill sizes="20vw" className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-105" />
                </span>
                <span className="il-display absolute bottom-2 left-3 text-indigo text-[1.15rem]">{basket.name}</span>
              </Link>
            )}
          </div>
        </section>

        {/* where these things live */}
        <section className="mt-28 md:mt-36 overflow-hidden border-y border-[#26357F]/15 py-5" aria-label="Where they live">
          <div className="il-marquee">
            {[...PLACES, ...PLACES].map((p, i) => (
              <span key={i} className="il-display text-indigo text-[clamp(1.8rem,3.4vw,2.8rem)] lg:text-[clamp(1.4rem,2.55vw,2.1rem)] flex items-center whitespace-nowrap">
                <span className="px-8">{p}</span>
                <span aria-hidden className="il-dot h-2.5 w-2.5 bg-[#B9A8E6]" />
              </span>
            ))}
          </div>
        </section>

        {/* the three families, each on its own sunlit wash */}
        <section className="px-6 md:px-12 pt-24 md:pt-32 grid md:grid-cols-3 gap-6 md:gap-8">
          {FAMILIES.map((f) => {
            const hero = byFamily(f.key)[0];
            return (
              <Link key={f.key} href={`/${f.key}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden" style={{ background: WASH[f.key] }}>
                  <Image src={hero.image} alt={f.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.05] group-hover:-rotate-1" priority />
                  <span className="il-display absolute left-5 top-4 text-indigo text-[clamp(2rem,3.4vw,2.9rem)] lg:text-[clamp(1.5rem,2.55vw,2.2rem)] leading-none">{f.name}</span>
                </div>
                <p className="mt-4 text-[15px]">{f.line}</p>
                <p className="mt-2 text-[12px] tracking-[0.18em] uppercase text-indigo group-hover:underline underline-offset-4">Shop {f.name.toLowerCase()}</p>
              </Link>
            );
          })}
        </section>

        {/* the white wall and the blue shutter */}
        <section className="px-6 md:px-12 pt-28 md:pt-40 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-5 relative aspect-[3/4] overflow-hidden bg-[#EEF3F8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LIGHT.shutters.src} alt={LIGHT.shutters.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <Credit by={LIGHT.shutters.by} href={LIGHT.shutters.href} />
          </div>
          <div className="md:col-span-7 md:ps-6">
            <p className="text-[12px] tracking-[0.22em] uppercase text-indigo">The house style</p>
            <p className="il-display text-indigo mt-5 text-[clamp(2.2rem,4.6vw,4rem)] lg:text-[clamp(1.65rem,3.45vw,3rem)] leading-[1.05]">
              Long lunches under a white wall, and a basket that comes home full of figs.
            </p>
            <p className="mt-7 max-w-lg text-[17px] leading-relaxed">
              Indigo &amp; Lavender has made the things that go with that life since 2012. Each piece is woven by hand in Morocco, so
              no two are quite the same, and each one is chosen for the light it will live in.
            </p>
          </div>
        </section>

        {/* the shelves */}
        {FAMILIES.map((f) => (
          <section key={f.key} className="px-6 md:px-12 mt-32 md:mt-40">
            <div className="flex items-baseline justify-between mb-10 border-b border-[#26357F]/15 pb-4">
              <h2 className="il-display text-indigo text-[clamp(2.2rem,4vw,3.4rem)] lg:text-[clamp(1.65rem,3vw,2.55rem)] leading-none">{f.name}</h2>
              <Link href={`/${f.key}`} className="text-[12px] tracking-[0.18em] uppercase text-indigo hover:underline underline-offset-4">See all</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 md:gap-x-8">
              {byFamily(f.key).slice(0, 4).map((p) => <Card key={p.slug} p={p} />)}
            </div>
          </section>
        ))}

        {/* see you by the sea */}
        <section className="mt-32 md:mt-44 px-6 md:px-12">
          <Link href="/baskets" className="group relative block aspect-[16/10] md:aspect-[21/9] overflow-hidden bg-[#DCEBF7]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LIGHT.harbour.src} alt={LIGHT.harbour.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_60%] transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
            <span className="absolute left-0 bottom-0 bg-white px-6 py-5 md:px-10 md:py-8">
              <span className="il-display block text-indigo text-[clamp(2rem,4.5vw,3.8rem)] lg:text-[clamp(1.5rem,3.4vw,2.85rem)] leading-none">See you by the sea.</span>
              <span className="mt-3 block text-[12px] tracking-[0.18em] uppercase text-indigo">Shop the baskets</span>
            </span>
          </Link>
          <p className="mt-2 text-right text-[10px] tracking-[0.08em]">
            Photo <a href={LIGHT.harbour.href} target="_blank" rel="noopener" className="underline">{LIGHT.harbour.by}</a> · Unsplash
          </p>
        </section>
      </main>
      <ShopFooter />
    </div>
  );
}

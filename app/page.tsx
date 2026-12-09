import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import HeroCarousel from "@/components/HeroCarousel";
import { FAMILIES, byFamily } from "@/lib/products";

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
  const lead = (k: (typeof FAMILIES)[number]["key"]) => byFamily(k)[0];
  const arrivals = [byFamily("rugs")[0], byFamily("baskets")[1], byFamily("poufs")[0], byFamily("rugs")[1], byFamily("blankets")[2], byFamily("towels")[2]].filter(Boolean);

  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <HeroCarousel />

        {/* the families, edge to edge */}
        <section className="mt-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-2">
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

        {/* the lavender fouta, full width */}
        <section className="mt-24 md:mt-32">
          <Link href="/towels" className="group relative block h-[70vh] min-h-[420px] max-h-[760px] overflow-hidden">
            <Image src="/life/lavender-chair.webp" alt="A lavender fouta over a clear chair by a sunny window" fill sizes="100vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-[1.02]" />
            <span className="absolute left-4 bottom-8 md:left-8 md:bottom-10 bg-white px-6 py-5 md:px-8 md:py-6">
              <span className="block text-[11px] tracking-[0.18em] uppercase">Fouta towels</span>
              <span className="mt-1.5 block text-[clamp(1.3rem,2.2vw,1.9rem)] lg:text-[clamp(1rem,1.65vw,1.45rem)] tracking-[0.05em] uppercase">From the beach to the chair</span>
              <span className="mt-3 inline-block text-[12px] tracking-[0.16em] uppercase underline underline-offset-[6px]">Shop now</span>
            </span>
          </Link>
        </section>

        {/* two lifestyle pictures */}
        <section className="mt-2 grid md:grid-cols-2 gap-2">
          {[
            { src: "/life/basket-hat.webp", alt: "A market basket with a striped fouta, a straw hat and bread by the window", kicker: "Market baskets", title: "Packed for the day", href: "/baskets" },
            { src: "/life/basket-window.webp", alt: "A market basket of flowers and baguettes on a wooden table by the window", kicker: "Market baskets", title: "Home from the market", href: "/baskets" },
          ].map((x) => (
            <Link key={x.src} href={x.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={x.src} alt={x.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.02]" />
              </div>
              <div className="md:px-2"><Label kicker={x.kicker} title={x.title} /></div>
            </Link>
          ))}
        </section>

        {/* shop by category */}
        <section className="mt-24 md:mt-32 px-3 md:px-4">
          <h2 className="px-1 mb-5 text-[12px] tracking-[0.18em] uppercase">Shop by category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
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

      </main>
      <ShopFooter />
    </div>
  );
}

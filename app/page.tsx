import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import HeroCarousel from "@/components/HeroCarousel";
import { RowHead, TallCard, Spread, kick } from "@/components/Mag";
import { FAMILIES, byFamily, PRODUCTS, type Product } from "@/lib/products";
import { STORIES } from "@/lib/journal";
import { storyImage, isPackshot } from "@/lib/journalImage";

/* The home page as a magazine (9 Dec 2026): a cover, a masthead line, Kinfolk rows and editorial spreads.
   White, black ink, roman serif headlines, small spaced capitals. Clean, never busy. */

const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  // A real photo of the pouf here, never a colour rendering (Jacqueline, 10 Dec 2026): the natural leather shot shown on Red Earth, its nearest shade.
  const re = byFamily("poufs").find((x) => x.slug === "pouf-terracotta-4");
  const realPouf: Product | undefined = re ? { ...re, image: "/shop/pouf-tan.webp", gallery: [] } : undefined;
  const arrivals = [byFamily("rugs")[0], byFamily("baskets")[1], realPouf, byFamily("rugs")[1], byFamily("blankets")[2], byFamily("towels")[2]].filter((x): x is Product => Boolean(x))
    // Blankets show their folded shot here, the bed shot on hover (Jacqueline, 10 Dec 2026: "use the blanket folded, not the one on the bed").
    .map((p) => (p.family === "blankets" && p.gallery?.[0] ? { ...p, image: p.gallery[0], gallery: [p.image] } : p));
  const rugs = byFamily("rugs");

  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <HeroCarousel />

        {/* masthead line */}
        <section className="px-6 pt-16 pb-14 md:pt-32 md:pb-24 lg:pt-24 lg:pb-[4.5rem] text-center">
          <p className={kick}>The summer edit · Since 2012</p>
          <h1 className="il-serif mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,5.6vw,5rem)] lg:text-[clamp(1.8rem,4.2vw,3.75rem)] leading-[1.02]">
            Long lunches, salty hair and a basket full of peaches
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-[16px] leading-[1.75]">
            A basket for the market, a fouta for the beach, a pom pom blanket for when the sun goes down. Everything you need for a summer that never quite ends, all made by hand.
          </p>
        </section>

        {/* the collection, Kinfolk row */}
        <section className="px-4 md:px-8 lg:px-12">
          <RowHead title="The collection" href="/baskets" more="Shop all" />
          <div className="-mx-4 px-4 scroll-px-4 flex gap-[10px] overflow-x-auto snap-x snap-mandatory scrollbar-hide md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-y-10 md:overflow-visible">
            {FAMILIES.map((f) => {
              const p = byFamily(f.key)[0];
              return <div key={f.key} className="snap-start shrink-0 w-[62vw] md:w-auto"><TallCard key={f.key} href={`/${f.key}`} src={f.key === "poufs" ? "/shop/pouf-tan.webp" : f.key === "blankets" ? p.gallery?.[0] ?? p.image : p.image} alt={f.name} meta={f.key === "towels" ? "Handmade in Türkiye" : "Made by hand"} title={f.name} line={f.line} contain={f.key === "rugs" || f.key === "blankets"} /></div>;
            })}
          </div>
        </section>

        {/* first spread */}
        <div className="mt-20 md:mt-36 lg:mt-28">
          <Spread
            src="/journal/packed-by-a-saturday-in-avignon.jpg"
            alt="A French market basket with peonies and a baguette on a Avignon café table"
            caption="Avignon, home from the Saturday market."
            kicker="French market baskets"
            title="Home from the market"
            href="/baskets"
            cta="Shop the baskets"
            pieces={[bySlug("basket-barcelona"), bySlug("basket-camargue"), bySlug("basket-paris")]}
          >
            <p className="il-drop">Peonies, a baguette, three peaches you will eat before you get home. It all fits, and somehow there is always room for one more thing.</p>
          </Spread>
        </div>

        {/* full bleed */}
        <section className="mt-20 md:mt-36 lg:mt-28">
          <Link href="/towels" className="group grid grid-cols-2 gap-2 overflow-hidden">
            <span className="relative block aspect-[4/5] overflow-hidden"><Image src="/journal/ten-things-a-fouta-can-be.jpg" alt="Foutas on a table, a chair and a hook in a sunny whitewashed room" fill sizes="50vw" className="object-cover transition-transform duration-[1800ms] group-hover:scale-[1.015]" /></span>
            <span className="relative block aspect-[4/5] overflow-hidden"><Image src="/journal/essaouira-weekend.jpg" alt="A honeycomb fouta over a blue railing above the sea" fill sizes="50vw" className="object-cover transition-transform duration-[1800ms] group-hover:scale-[1.015]" /></span>
          </Link>
          <div className="px-4 md:px-8 lg:px-12 mt-6 grid md:grid-cols-12 gap-6">
            <div className="md:col-span-5">
              <p className={kick}>Fouta towels</p>
              <h2 className="il-serif mt-3 text-[clamp(2rem,3.6vw,3rem)] lg:text-[clamp(1.5rem,2.7vw,2.25rem)] leading-[1.05]">From the beach to the chair</h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 text-[16px] leading-[1.75]">
              <p>A beach towel in the morning, a sarong by lunch. And it dries before you have finished your rosé.</p>
              <Link href="/towels" className="mt-5 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">Shop the foutas</Link>
            </div>
          </div>
        </section>

        {/* second spread */}
        <div className="mt-20 md:mt-36 lg:mt-28">
          <Spread
            flip
            src="/journal/whats-in-my-beach-basket.jpg"
            alt="A palm basket with a fouta, a pom pom blanket and peaches on the sand"
            caption="Packed for the day: a basket, a fouta, the peaches."
            kicker="For the day out"
            title="Packed by ten, on the sand by eleven"
            href="/baskets"
            cta="Shop the edit"
            pieces={[bySlug("basket-sainte-marie"), bySlug("fouta-sky"), bySlug("pompom-jessika")]}
          >
            <p>Sun cream, a paperback you will not finish, a fouta, and a blanket for later. Sand very welcome.</p>
          </Spread>
        </div>

        {/* a line between hairlines */}
        <section className="mx-4 md:mx-8 lg:mx-12 mt-20 md:mt-36 lg:mt-28 border-y border-ink py-16 md:py-20 text-center">
          <p className="il-serif mx-auto max-w-3xl text-[clamp(1.7rem,3.4vw,2.8rem)] lg:text-[clamp(1.3rem,2.55vw,2.1rem)] leading-[1.2]">
            Sent with love, to wherever your summer is.
          </p>
          <p className={`mt-6 ${kick}`}>Indigo &amp; Lavender · Marrakech</p>
        </section>

        {/* rugs */}
        <section className="mt-20 md:mt-36 lg:mt-28 px-4 md:px-8 lg:px-12 grid md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
          <div className="md:col-span-5">
            <p className={kick}>Berber rugs · Made to order</p>
            <h2 className="il-serif mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] lg:text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.02]">The softest thing in the house</h2>
            <p className="mt-6 max-w-md text-[16px] leading-[1.75]">Thick white wool, made for bare feet and lazy Sundays on the floor. Send us the size of your room and we will have it knotted to fit.</p>
            <Link href="/rugs" className="mt-8 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">See the rugs</Link>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-[10px]">
            {rugs.map((p) => (
              <Link key={p.slug} href={`/shop/${p.slug}`} className="group block">
                <div className="relative aspect-[3/4] bg-[#f6f6f6] overflow-hidden">
                  <Image src={p.image} alt={`${p.name} Berber rug`} fill sizes="(min-width:768px) 28vw, 50vw" className="object-contain p-5 mix-blend-multiply transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
                </div>
                <p className="il-serif mt-3 text-[1.25rem] lg:text-[1.1rem] group-hover:underline underline-offset-4 decoration-1">{p.name}</p>
                <p className="text-[12px]">{p.line}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* from the journal */}
        <section className="mt-20 md:mt-36 lg:mt-28 px-4 md:px-8 lg:px-12">
          <RowHead title="From the Journal" href="/journal" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[10px] gap-y-12">
            {STORIES.slice(0, 4).map((st) => { const im = storyImage(st); return <TallCard key={st.slug} href={`/journal/${st.slug}`} src={im} alt={st.alt} meta={st.kind} title={st.title} line={st.dek} contain={isPackshot(im)} />; })}
          </div>
        </section>

        {/* new arrivals */}
        <section className="mt-20 md:mt-36 lg:mt-28 px-4 md:px-8 lg:px-12">
          <RowHead title="New arrivals" href="/baskets" more="Shop all" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-[10px] gap-y-10">
            {arrivals.map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </section>

        {/* Giving (Jacqueline, 10 Dec 2026): a share of every sale goes to the Jarjeer refuge, the same plain band as Riad di Siena's. A fact, never a campaign. */}
        <section className="mt-20 md:mt-36 lg:mt-28 mx-4 md:mx-8 lg:mx-12 border-t border-ink pt-12 md:pt-16 grid md:grid-cols-12 gap-8 items-center">
          <figure className="md:col-span-4 max-w-[360px]">
            <Image src="/giving/donkey.jpg" alt="A grinning donkey, ears up, under pink bougainvillea" width={605} height={756} sizes="(min-width:768px) 360px, 100vw" className="w-full aspect-[4/5] object-cover" />
            <figcaption className="mt-3 il-serif text-[15px]">Cheeky, and very proud of it.</figcaption>
          </figure>
          <div className="md:col-span-6 md:col-start-6">
            <h2 className="il-serif text-[clamp(1.6rem,2.6vw,2.2rem)] lg:text-[clamp(1.2rem,1.95vw,1.65rem)] leading-[1.2]">A share of every sale goes to the Jarjeer Mule and Donkey Refuge.</h2>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.75]">In the foothills of the Atlas, old and abandoned donkeys and mules retire there, get the care they need and roam free, never tethered. If you would like to add something of your own, they welcome it directly.</p>
            <a href="https://donorbox.org/please-support-the-jarjeer-project" target="_blank" rel="noopener" className="mt-6 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">Give to Jarjeer</a>
          </div>
        </section>

        <div className="h-16 md:h-32 lg:h-24" />
      </main>
      <ShopFooter />
    </div>
  );
}

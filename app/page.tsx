import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import HeroCarousel from "@/components/HeroCarousel";
import { RowHead, TallCard, Spread, kick } from "@/components/Mag";
import { FAMILIES, byFamily, PRODUCTS } from "@/lib/products";

/* The home page as a magazine (9 Dec 2026): a cover, a masthead line, Kinfolk rows and editorial spreads.
   White, black ink, roman serif headlines, small spaced capitals. Clean, never busy. */

const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;

export default function Home() {
  const arrivals = [byFamily("rugs")[0], byFamily("baskets")[1], byFamily("poufs")[0], byFamily("rugs")[1], byFamily("blankets")[2], byFamily("towels")[2]].filter(Boolean);
  const rugs = byFamily("rugs");

  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <HeroCarousel />

        {/* masthead line */}
        <section className="px-6 pt-24 pb-20 md:pt-32 md:pb-24 lg:pt-24 lg:pb-[4.5rem] text-center">
          <p className={kick}>The summer edit · Since 2012</p>
          <h1 className="il-serif mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,5.6vw,5rem)] lg:text-[clamp(1.8rem,4.2vw,3.75rem)] leading-[1.02]">
            Summer by the sea, made by hand in Morocco
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-[16px] leading-[1.75]">
            Palm baskets for the market, foutas that dry fast on the terrace, wool blankets for the evenings when the wind comes off the water. Everything here is woven, knotted or stitched by hand.
          </p>
        </section>

        {/* the collection, Kinfolk row */}
        <section className="px-4 md:px-8 lg:px-12">
          <RowHead title="The collection" href="/baskets" more="Shop all" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-[10px] gap-y-10">
            {FAMILIES.map((f) => {
              const p = byFamily(f.key)[0];
              return <TallCard key={f.key} href={`/${f.key}`} src={p.image} alt={f.name} meta="Made in Morocco" title={f.name} line={f.line} contain={f.key === "rugs"} />;
            })}
          </div>
        </section>

        {/* first spread */}
        <div className="mt-28 md:mt-36 lg:mt-28">
          <Spread
            src="/life/basket-window.webp"
            alt="A market basket of flowers and baguettes on a wooden table by the window"
            caption="Barcelona, home from the Saturday market."
            kicker="Market baskets"
            title="Home from the market"
            href="/baskets"
            cta="Shop the baskets"
            pieces={[bySlug("basket-barcelona"), bySlug("basket-camargue"), bySlug("basket-paris")]}
          >
            <p className="il-drop">Bread under one arm, peonies in the basket, the leather handles warm from the sun. The French market basket is woven by hand from doum palm and finished with leather handles, stitched in Morocco.</p>
            <p>Big enough for a week of vegetables, light enough to carry home on foot.</p>
          </Spread>
        </div>

        {/* full bleed */}
        <section className="mt-28 md:mt-36 lg:mt-28">
          <Link href="/towels" className="group relative block h-[80vh] min-h-[460px] max-h-[860px] overflow-hidden">
            <Image src="/life/lavender-chair.webp" alt="A lavender fouta over a clear chair by a sunny window" fill sizes="100vw" className="object-cover transition-transform duration-[1800ms] group-hover:scale-[1.015]" />
          </Link>
          <div className="px-4 md:px-8 lg:px-12 mt-6 grid md:grid-cols-12 gap-6">
            <div className="md:col-span-5">
              <p className={kick}>Fouta towels</p>
              <h2 className="il-serif mt-3 text-[clamp(2rem,3.6vw,3rem)] lg:text-[clamp(1.5rem,2.7vw,2.25rem)] leading-[1.05]">From the beach to the chair</h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 text-[16px] leading-[1.75]">
              <p>Flat-woven cotton, light enough to pack ten, with a fringe knotted by hand. It goes to the beach in the morning, the hammam in the afternoon, and ends the day over the back of a chair.</p>
              <Link href="/towels" className="mt-5 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">Shop the foutas</Link>
            </div>
          </div>
        </section>

        {/* second spread */}
        <div className="mt-28 md:mt-36 lg:mt-28">
          <Spread
            flip
            src="/life/basket-hat.webp"
            alt="A market basket with a striped fouta, a straw hat and bread by the window"
            caption="Packed for the day: a basket, a fouta, the hat."
            kicker="For the day out"
            title="Packed by ten, on the sand by eleven"
            href="/baskets"
            cta="Shop the edit"
            pieces={[bySlug("basket-sainte-marie"), bySlug("fouta-sky"), bySlug("pompom-miss-grey")]}
          >
            <p>A basket on the shoulder, a fouta rolled inside, a blanket for when the sun goes down. Nothing heavy, nothing that minds sand.</p>
          </Spread>
        </div>

        {/* a line between hairlines */}
        <section className="mx-4 md:mx-8 lg:mx-12 mt-28 md:mt-36 lg:mt-28 border-y border-ink py-16 md:py-20 text-center">
          <p className="il-serif mx-auto max-w-3xl text-[clamp(1.7rem,3.4vw,2.8rem)] lg:text-[clamp(1.3rem,2.55vw,2.1rem)] leading-[1.2]">
            Every piece is made by hand in Morocco, by people who have done it all their lives, and sent to you from Marrakech.
          </p>
          <p className={`mt-6 ${kick}`}>Indigo &amp; Lavender · Marrakech</p>
        </section>

        {/* rugs */}
        <section className="mt-28 md:mt-36 lg:mt-28 px-4 md:px-8 lg:px-12 grid md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center">
          <div className="md:col-span-5">
            <p className={kick}>Beni Ourain rugs · Made to order</p>
            <h2 className="il-serif mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] lg:text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.02]">White wool, knotted to your size</h2>
            <p className="mt-6 max-w-md text-[16px] leading-[1.75]">Undyed sheep&rsquo;s wool from the Middle Atlas, a deep soft pile, and the old lines drawn in black or in the wool itself. Tell us the size of the room and the rug is knotted for it.</p>
            <Link href="/rugs" className="mt-8 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">See the four designs</Link>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-[10px]">
            {rugs.map((p) => (
              <Link key={p.slug} href={`/shop/${p.slug}`} className="group block">
                <div className="relative aspect-[3/4] bg-[#f6f6f6] overflow-hidden">
                  <Image src={p.image} alt={`${p.name} Beni Ourain rug`} fill sizes="(min-width:768px) 28vw, 50vw" className="object-contain p-5 mix-blend-multiply transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
                </div>
                <p className="il-serif mt-3 text-[1.25rem] lg:text-[1.1rem] group-hover:underline underline-offset-4 decoration-1">{p.name}</p>
                <p className="text-[12px]">{p.line}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* new arrivals */}
        <section className="mt-28 md:mt-36 lg:mt-28 px-4 md:px-8 lg:px-12">
          <RowHead title="New arrivals" href="/baskets" more="Shop all" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-[10px] gap-y-10">
            {arrivals.map((p) => <Card key={p.slug} p={p} />)}
          </div>
        </section>

        <div className="h-24 md:h-32 lg:h-24" />
      </main>
      <ShopFooter />
    </div>
  );
}

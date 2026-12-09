import Link from "next/link";
import Image from "next/image";
import { ShopHeader, ShopFooter } from "@/components/Shop";
import { RowHead, TallCard, kick } from "@/components/Mag";
import { STORIES } from "@/lib/journal";
import { storyImage, isPackshot } from "@/lib/journalImage";

export const metadata = {
  title: "The Journal · Indigo & Lavender",
  description: "Beach baskets, long lunches, white bedrooms and weekends by the sea. Little stories from Indigo & Lavender.",
  alternates: { canonical: "https://indigoandlavender.love/journal" },
};

export default function Journal() {
  const [lead, ...rest] = STORIES;
  const leadImg = storyImage(lead);
  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-20 text-center">
          <p className={kick}>Indigo &amp; Lavender</p>
          <h1 className="il-serif mt-5 text-[clamp(3rem,7vw,6rem)] lg:text-[clamp(2.25rem,5.25vw,4.5rem)] leading-[0.98]">The Journal</h1>
          <p className="mx-auto mt-5 max-w-md text-[16px] leading-[1.7]">Beach baskets, long lunches, white bedrooms and weekends by the sea.</p>
        </section>

        <section className="px-4 md:px-8 lg:px-12 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <Link href={`/journal/${lead.slug}`} className="group md:col-span-7 relative block aspect-[4/5] bg-[#f6f6f6] overflow-hidden">
            <Image src={leadImg} alt={lead.alt} fill priority sizes="(min-width:768px) 58vw, 100vw" className={`${isPackshot(leadImg) ? "object-contain p-10 mix-blend-multiply" : "object-cover"} transition-transform duration-[1500ms] group-hover:scale-[1.02]`} />
          </Link>
          <div className="md:col-span-5">
            <p className={kick}>{lead.kind}</p>
            <h2 className="il-serif mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] lg:text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.02]"><Link href={`/journal/${lead.slug}`} className="hover:underline underline-offset-4 decoration-1">{lead.title}</Link></h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.65]">{lead.dek}</p>
            <Link href={`/journal/${lead.slug}`} className="mt-7 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">Read on</Link>
          </div>
        </section>

        <section className="mt-24 md:mt-32 lg:mt-24 px-4 md:px-8 lg:px-12">
          <RowHead title="All stories" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-[10px] gap-y-14">
            {rest.map((st) => { const img = storyImage(st); return <TallCard key={st.slug} href={`/journal/${st.slug}`} src={img} alt={st.alt} meta={st.kind} title={st.title} line={st.dek} contain={isPackshot(img)} />; })}
          </div>
        </section>
        <div className="h-24 md:h-32 lg:h-24" />
      </main>
      <ShopFooter />
    </div>
  );
}

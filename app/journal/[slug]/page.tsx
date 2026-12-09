import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { RowHead, TallCard, kick } from "@/components/Mag";
import { STORIES, storyBySlug, type Block } from "@/lib/journal";
import { storyImage, isPackshot } from "@/lib/journalImage";
import { PRODUCTS } from "@/lib/products";

export const generateStaticParams = () => STORIES.map((s) => ({ slug: s.slug }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = storyBySlug(params.slug);
  if (!s) return {};
  const img = storyImage(s);
  return {
    title: `${s.title} · Indigo & Lavender`,
    description: s.dek,
    alternates: { canonical: `https://indigoandlavender.love/journal/${s.slug}` },
    openGraph: { title: s.title, description: s.dek, images: [img] },
  };
}

const fmt = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function BlockView({ b, first }: { b: Block; first: boolean }) {
  if ("h" in b) return <h2 className="il-serif mt-12 mb-4 text-[1.7rem] lg:text-[1.4rem]">{b.h}</h2>;
  if ("list" in b) {
    const L = b.ordered ? "ol" : "ul";
    return <L className={`my-6 space-y-3 ${b.ordered ? "list-decimal" : "list-disc"} ps-6 text-[17px] leading-[1.65] marker:text-[13px] [font-family:"Source_Serif_4_Variable",Georgia,serif]`}>{b.list.map((x) => <li key={x}>{x}</li>)}</L>;
  }
  return <p className={`${first ? "il-drop " : ""}text-[17px] leading-[1.75] mb-5`}>{b.p}</p>;
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  const s = storyBySlug(params.slug);
  if (!s) notFound();
  const img = storyImage(s);
  const pieces = s.pieces.map((x) => PRODUCTS.find((p) => p.slug === x)).filter(Boolean) as typeof PRODUCTS;
  const more = STORIES.filter((x) => x.slug !== s.slug).slice(0, 4);
  const json = { "@context": "https://schema.org", "@type": "Article", headline: s.title, description: s.dek, datePublished: s.date, image: `https://indigoandlavender.love${img}`, author: { "@type": "Organization", name: "Indigo & Lavender" }, publisher: { "@type": "Organization", name: "Indigo & Lavender" } };
  return (
    <div className="shop">
      <ShopHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
        <section className="px-4 md:px-8 lg:px-12 pt-8 md:pt-10 grid md:grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="md:col-span-5 md:pb-4">
            <p className="text-[11px] tracking-[0.2em] uppercase"><Link href="/journal" className="hover:underline underline-offset-4">The Journal</Link> / {s.kind}</p>
            <h1 className="il-serif mt-8 text-[clamp(2.6rem,5.6vw,4.8rem)] lg:text-[clamp(1.95rem,4.2vw,3.6rem)] leading-[1.0]">{s.title}</h1>
            <p className="mt-6 max-w-md text-[18px] leading-[1.6]">{s.dek}</p>
            <p className={`mt-6 ${kick}`}>{fmt(s.date)}</p>
          </div>
          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] bg-[#f6f6f6] overflow-hidden">
              <Image src={img} alt={s.alt} fill priority sizes="(min-width:768px) 58vw, 100vw" className={isPackshot(img) ? "object-contain p-10 mix-blend-multiply" : "object-cover"} />
            </div>
          </div>
        </section>

        <article className="mx-auto max-w-[38rem] px-6 mt-16 md:mt-20">
          {s.body.map((b, i) => <BlockView key={i} b={b} first={i === 0 && "p" in b} />)}
        </article>

        {pieces.length ? (
          <section className="mt-20 md:mt-24 px-4 md:px-8 lg:px-12">
            <RowHead title="In the picture" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[10px] gap-y-10">{pieces.map((p) => <Card key={p.slug} p={p} />)}</div>
          </section>
        ) : null}

        <section className="mt-24 md:mt-32 lg:mt-24 px-4 md:px-8 lg:px-12">
          <RowHead title="More from the Journal" href="/journal" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[10px] gap-y-12">
            {more.map((m) => { const i = storyImage(m); return <TallCard key={m.slug} href={`/journal/${m.slug}`} src={i} alt={m.alt} meta={m.kind} title={m.title} line={m.dek} contain={isPackshot(i)} />; })}
          </div>
        </section>
        <div className="h-24 md:h-32 lg:h-24" />
      </main>
      <ShopFooter />
    </div>
  );
}

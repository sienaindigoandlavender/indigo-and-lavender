import { notFound } from "next/navigation";
import { ShopHeader, ShopFooter, Card } from "@/components/Shop";
import { FAMILIES, byFamily, type Family } from "@/lib/products";

export const generateStaticParams = () => FAMILIES.map((f) => ({ family: f.key }));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { family: string } }) {
  const f = FAMILIES.find((x) => x.key === params.family);
  return f ? { title: `${f.name} · Indigo & Lavender`, description: f.line } : {};
}

export default function FamilyPage({ params }: { params: { family: string } }) {
  const f = FAMILIES.find((x) => x.key === params.family);
  if (!f) notFound();
  return (
    <div className="shop">
      <ShopHeader />
      <main className="px-6 md:px-12">
        <section className="pt-20 pb-24 md:pt-32 md:pb-32 max-w-3xl">
          <p className="text-[12px] tracking-[0.2em] uppercase text-indigo">Indigo &amp; Lavender</p>
          <h1 className="il-display text-indigo mt-3 text-[clamp(3rem,7vw,6rem)] lg:text-[clamp(2.25rem,5.25vw,4.5rem)] leading-[0.98]">{f.name}</h1>
          <p className="mt-6 text-[17px]">{f.line}</p>
        </section>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16 md:gap-x-12">
          {byFamily(f.key as Family).map((p) => <Card key={p.slug} p={p} />)}
        </div>
      </main>
      <ShopFooter />
    </div>
  );
}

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
          <h1 className="text-[clamp(2.2rem,5vw,4.2rem)] lg:text-[clamp(1.8rem,3.8vw,3.2rem)] leading-[1.05] tracking-[-0.03em] font-light">{f.name}</h1>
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

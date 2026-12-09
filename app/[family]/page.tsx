import Link from "next/link";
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
      <main>
        <section className="px-4 md:px-8 pt-10 pb-8 md:pt-14 md:pb-10 text-center border-b border-ink/10">
          <p className="text-[11px] tracking-[0.18em] uppercase"><Link href="/" className="hover:underline underline-offset-4">Home</Link> / {f.short}</p>
          <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] lg:text-[clamp(1.2rem,2.25vw,1.8rem)] tracking-[0.08em] uppercase font-light">{f.name}</h1>
          <p className="mt-2 text-[13px]">{f.line}</p>
        </section>
        <div className="px-4 md:px-8 py-4 flex justify-between text-[12px] tracking-[0.12em] uppercase">
          <span>{byFamily(f.key as Family).length} items</span>
          <span>Made in Morocco</span>
        </div>
        <div className="px-3 md:px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-2 gap-y-12">
          {byFamily(f.key as Family).map((p) => <Card key={p.slug} p={p} />)}
        </div>
      </main>
      <ShopFooter />
    </div>
  );
}

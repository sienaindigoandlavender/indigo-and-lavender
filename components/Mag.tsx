import Link from "next/link";
import Image from "next/image";
import { FAMILIES, type Product } from "@/lib/products";

/* The magazine kit for the shop: Kinfolk row heads, editorial spreads, tall cards. Roman serif headlines, small spaced capitals, black ink. */

export const kick = "text-[11px] tracking-[0.2em] uppercase";

export function RowHead({ title, href, more = "View all" }: { title: string; href?: string; more?: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-ink pb-3 mb-6">
      <h2 className="il-serif text-[clamp(1.6rem,2.6vw,2.2rem)] lg:text-[clamp(1.25rem,1.95vw,1.65rem)]">{title}</h2>
      {href ? <Link href={href} className="text-[12px] tracking-[0.16em] uppercase hover:underline underline-offset-[6px]">{more}</Link> : null}
    </div>
  );
}

/* A tall Kinfolk card: 3:4 picture, tiny meta line, serif title, one line. */
export function TallCard({ href, src, alt, meta, title, line, contain }: { href: string; src: string; alt: string; meta: string; title: string; line?: string; contain?: boolean }) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[3/4] bg-[#f6f6f6] overflow-hidden">
        <Image src={src} alt={alt} fill sizes="(min-width:1024px) 20vw, 50vw" className={`${contain ? "object-contain p-5 mix-blend-multiply" : "object-cover"} transition-transform duration-[1200ms] group-hover:scale-[1.03]`} />
      </div>
      <p className={`mt-3 ${kick} text-[10px]`}>{meta}</p>
      <h3 className="il-serif mt-1 text-[1.35rem] lg:text-[1.15rem] leading-tight group-hover:underline underline-offset-4 decoration-1">{title}</h3>
      {line ? <p className="mt-1 text-[13px] leading-snug">{line}</p> : null}
    </Link>
  );
}

/* A spread: a big picture on one side, the story on the other, and the pieces in it. */
export function Spread({ src, alt, caption, kicker, title, children, pieces, href, cta, flip }: {
  src: string; alt: string; caption?: string; kicker: string; title: string; children: React.ReactNode;
  pieces?: Product[]; href: string; cta: string; flip?: boolean;
}) {
  return (
    <section className="grid md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center px-4 md:px-8 lg:px-12">
      <figure className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <Link href={href} className="group relative block aspect-[4/5] overflow-hidden">
          <Image src={src} alt={alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition-transform duration-[1500ms] group-hover:scale-[1.02]" />
        </Link>
        {caption ? <figcaption className="mt-3 text-[12px]">{caption}</figcaption> : null}
      </figure>
      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <p className={kick}>{kicker}</p>
        <h2 className="il-serif mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] lg:text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.02]">{title}</h2>
        <div className="mt-6 max-w-md text-[16px] leading-[1.75] [&>p+p]:mt-4">{children}</div>
        {pieces && pieces.length ? (
          <div className="mt-8">
            <p className={`${kick} text-[10px] border-b border-ink/20 pb-2`}>In the picture</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {pieces.map((p) => (
                <Link key={p.slug} href={`/shop/${p.slug}`} className="group block">
                  <div className="relative aspect-square bg-[#f6f6f6]"><Image src={p.image} alt={p.name} fill sizes="12vw" className="object-cover mix-blend-multiply" /></div>
                  <p className="mt-2 text-[12px] group-hover:underline underline-offset-4">{p.name}</p>
                  <p className="text-[11px]">{FAMILIES.find((f) => f.key === p.family)?.one}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
        <Link href={href} className="mt-8 inline-block text-[12px] tracking-[0.18em] uppercase border-b border-ink pb-1 hover:opacity-60">{cta}</Link>
      </div>
    </section>
  );
}

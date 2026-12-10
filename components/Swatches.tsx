import Link from "next/link";
import { earthOf } from "@/lib/products";

/** A Pantone-style strip: four chips, colour on top, code and name on a white label below. */
export function SwatchStrip({ earth, current, link = true }: { earth: string; current?: number; link?: boolean }) {
  const e = earthOf(earth);
  if (!e) return null;
  return (
    <div className="grid grid-cols-4 gap-[6px]">
      {e.shades.map(([name, hex], i) => {
        const chip = (
          <div className={`bg-white border ${current === i + 1 ? "border-ink" : "border-ink/15"} transition-colors group-hover:border-ink`}>
            <div className="aspect-[4/3]" style={{ background: hex }} />
            <div className="px-2 py-2">
              <p className="text-[10px] tracking-[0.16em] uppercase">{e.code} {String(i + 1).padStart(2, "0")}</p>
              <p className="text-[12px] leading-tight mt-0.5">{name}</p>
            </div>
          </div>
        );
        return link ? <Link key={name} href={`/shop/pouf-${e.key}-${i + 1}`} className="group block" aria-label={`${name}, ${e.name} ${i + 1}`}>{chip}</Link> : <div key={name}>{chip}</div>;
      })}
    </div>
  );
}

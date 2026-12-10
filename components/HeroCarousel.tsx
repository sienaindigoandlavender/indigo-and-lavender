"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

/* The opening carousel (Jacqueline, 10 Dec 2026: "a bleed horizontal image, minimalist not busy", "fashion shoots with
   more colors", "a minimalist image so that the text can show up big and clear"): one wide picture per slide, full bleed,
   the words large on the empty side of the picture, no box. The banner keeps the picture's own 16:9 shape so nothing is ever cropped (Jacqueline, 10 Dec 2026: "the product cut off is not cool"); on desktop that still runs a little past the fold. `ink` is the colour that reads on that side. */
type Slide = { src: string; alt: string; kicker: string; title: string; href: string; ink: "white" | "black"; pos: string; low?: boolean; high?: boolean };

const SLIDES: Slide[] = [
  { src: "/hero/goat-foutas.jpg", alt: "A white goat on a sunny rooftop under sky blue, coral and lavender foutas drying on a line", kicker: "Fouta towels", title: "Hello, summer", href: "/towels", ink: "white", pos: "78% center" },
  { src: "/hero/cat-poufs.jpg", alt: "A Maine Coon cat lounging on a stack of pink, mint, saffron and gold leather poufs on a white terrace above the sea", kicker: "Leather poufs", title: "Take a seat", href: "/poufs", ink: "white", pos: "80% top" },
  { src: "/hero/donkey-cheeky.jpg", alt: "A cheeky donkey grinning into the camera with a market basket and a pom pom blanket on its back", kicker: "Baskets and blankets", title: "Off to market", href: "/baskets", ink: "white", pos: "75% top" },
  { src: "/hero/golden-pool.jpg", alt: "A golden retriever lounging on a pink striped pom pom blanket on a sun lounger by a turquoise pool", kicker: "Pom pom blankets", title: "Pool day", href: "/blankets", ink: "white", pos: "68% center" },
  { src: "/hero/lamb-rug.jpg", alt: "A lamb leaping onto a white Beni Ourain rug airing on a sunny stone terrace in Puglia", kicker: "Berber rugs", title: "Jump right in", href: "/rugs", ink: "white", pos: "75% center", high: true },
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <section
      className="relative w-full aspect-[16/9] overflow-hidden bg-[#f6f6f6]"
      aria-roledescription="carousel"
      aria-label="Indigo & Lavender"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, k) => (
        <div
          key={k}
          className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          aria-hidden={k !== i}
        >
          <Image src={s.src} alt={s.alt} fill priority={k === 0} sizes="100vw" className="object-cover" style={{ objectPosition: s.pos }} />
          <Link href={s.href} className={`absolute left-6 right-6 md:right-auto ${s.low ? "bottom-[10%] md:bottom-[9%]" : s.high ? "top-[5%] md:top-[7%]" : "top-[12%] md:top-[18%]"} md:left-12 lg:left-16 max-w-[640px] group ${s.ink === "white" ? "text-white" : "text-[#111]"}`} tabIndex={k === i ? 0 : -1}>
            <span className="block text-[10px] md:text-[13px] tracking-[0.22em] uppercase">{s.kicker}</span>
            <span className="il-serif mt-1 md:mt-3 block text-[clamp(1.6rem,7vw,2.4rem)] md:text-[clamp(3.6rem,7vw,6.5rem)] lg:text-[calc(clamp(3.6rem,7vw,6.5rem)*0.8)] leading-[0.95]">{s.title}</span>
            <span className={`mt-2 md:mt-6 inline-block text-[10px] md:text-[13px] tracking-[0.2em] uppercase border-b pb-1 ${s.ink === "white" ? "border-white" : "border-[#111]"} group-hover:opacity-70`}>Shop now</span>
          </Link>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3">
        {SLIDES.map((s, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show ${s.kicker}`}
            aria-current={k === i}
            className={`il-dot h-2 w-2 transition-colors ${k === i ? "bg-[#111]" : "bg-white border border-[#111]"}`}
          />
        ))}
      </div>
      <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous" className="absolute left-0 top-1/2 -translate-y-1/2 px-4 py-6 text-[#111] text-[22px] hidden md:block hover:opacity-60">‹</button>
      <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next" className="absolute right-0 top-1/2 -translate-y-1/2 px-4 py-6 text-[#111] text-[22px] hidden md:block hover:opacity-60">›</button>
    </section>
  );
}

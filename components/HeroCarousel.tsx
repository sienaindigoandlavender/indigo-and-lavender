"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

/* The opening carousel: our lifestyle pictures (the Journal renders, 10 Dec 2026), one slide at a time, slow fade.
   A slide is one landscape picture, or two portrait pictures side by side on wide screens. */
type Slide = { pics: { src: string; alt: string }[]; kicker: string; title: string; href: string };

const SLIDES: Slide[] = [
  { pics: [{ src: "/journal/notes-first-swim.jpg", alt: "A sky blue fouta drying on a warm rock by clear turquoise water" }, { src: "/journal/ten-things-a-fouta-can-be.jpg", alt: "Foutas on a table, a chair and a hook in a sunny whitewashed room" }], kicker: "Fouta towels", title: "Hello, summer", href: "/towels" },
  { pics: [{ src: "/journal/packed-by-a-saturday-in-paris.jpg", alt: "A French market basket with peonies and a baguette on a Paris café table" }, { src: "/journal/one-basket-weekend.jpg", alt: "A French market basket and a pom pom blanket on a white bed by the sea" }], kicker: "French market baskets", title: "Home from the market", href: "/baskets" },
  { pics: [{ src: "/journal/whats-in-my-beach-basket.jpg", alt: "A palm basket with a fouta, a pom pom blanket and peaches on the sand" }, { src: "/journal/picnic-at-five.jpg", alt: "A basket, cherries and a fouta on a pink striped pom pom blanket in the dunes" }], kicker: "Baskets and foutas", title: "Packed for the beach", href: "/baskets" },
  { pics: [{ src: "/journal/the-hallway.jpg", alt: "A sunny white hallway with a basket on a hook, an indigo pouf and a striped rug" }, { src: "/journal/the-white-bedroom.jpg", alt: "A white bedroom with a Beni Ourain rug, a white pouf and an ivory pom pom blanket" }], kicker: "For the house", title: "Come on in", href: "/rugs" },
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
      className="relative h-[78vh] min-h-[460px] max-h-[860px] overflow-hidden bg-[#f6f6f6]"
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
          <div className={`grid h-full ${s.pics.length > 1 ? "md:grid-cols-2" : ""}`}>
            {s.pics.map((p, j) => (
              <div key={p.src} className={`relative h-full ${j > 0 ? "hidden md:block" : ""}`}>
                <Image src={p.src} alt={p.alt} fill priority={k === 0} sizes={s.pics.length > 1 ? "(min-width:768px) 50vw, 100vw" : "100vw"} className="object-cover" />
              </div>
            ))}
          </div>
          <Link href={s.href} className="absolute left-4 right-4 sm:right-auto bottom-12 md:left-8 md:bottom-16 bg-white px-5 py-4 md:px-8 md:py-6 group" tabIndex={k === i ? 0 : -1}>
            <span className="block text-[11px] tracking-[0.18em] uppercase">{s.kicker}</span>
            <span className="il-serif mt-1.5 md:mt-2 block text-[1.45rem] md:text-[clamp(1.6rem,2.8vw,2.4rem)] lg:text-[clamp(1.2rem,2.1vw,1.8rem)] leading-[1.05]">{s.title}</span>
            <span className="mt-3 inline-block text-[12px] tracking-[0.16em] uppercase underline underline-offset-[6px]">Shop now</span>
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

"use client";
import Link from "next/link";
import { useState } from "react";
import { addToBasket } from "@/lib/basket";

/** Adds the four shades of one earth to the basket, each at its own price. */
export default function AddSet({ slugs, label }: { slugs: string[]; label: string }) {
  const [added, setAdded] = useState(false);
  return added ? (
    <Link href="/basket" className="inline-block bg-ink text-white px-6 py-3 text-[12px] tracking-[0.18em] uppercase hover:opacity-85">Added · View basket</Link>
  ) : (
    <button type="button" onClick={() => { slugs.forEach((s) => addToBasket(s)); setAdded(true); }} className="bg-ink text-white px-6 py-3 text-[12px] tracking-[0.18em] uppercase hover:opacity-85">{label}</button>
  );
}

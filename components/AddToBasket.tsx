"use client";
import Link from "next/link";
import { useState } from "react";
import { addToBasket } from "@/lib/basket";

export default function AddToBasket({ slug }: { slug: string }) {
  const [added, setAdded] = useState(false);
  return added ? (
    <Link href="/basket" className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Added · View basket</Link>
  ) : (
    <button type="button" onClick={() => { addToBasket(slug); setAdded(true); }} className="bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-center hover:opacity-85">Add to basket</button>
  );
}

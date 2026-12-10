"use client";
// The basket lives in this browser only (localStorage, wrapped in try/catch). Prices are never trusted from here.
export type Item = { slug: string; qty: number };
const KEY = "il-basket";
export function readBasket(): Item[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function writeBasket(items: Item[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  try { window.dispatchEvent(new Event(KEY)); } catch {}
}
export function addToBasket(slug: string, qty = 1) {
  const items = readBasket();
  const it = items.find((i) => i.slug === slug);
  if (it) it.qty = Math.min(20, it.qty + qty); else items.push({ slug, qty });
  writeBasket(items);
}
export const basketCount = () => readBasket().reduce((s, i) => s + i.qty, 0);
export const BASKET_EVENT = KEY;

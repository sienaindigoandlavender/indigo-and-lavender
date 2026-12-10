import { PRODUCTS, FAMILIES } from "@/lib/products";
import { STORIES } from "@/lib/journal";
const U = "https://indigoandlavender.love";
export default function sitemap() {
  return [{ url: U }, ...["about","shipping","returns","terms","privacy","contact","trade"].map((x) => ({ url: `${U}/${x}` })), ...FAMILIES.map((f) => ({ url: `${U}/${f.key}` })), ...PRODUCTS.map((p) => ({ url: `${U}/shop/${p.slug}` })), { url: `${U}/journal` }, ...STORIES.map((s) => ({ url: `${U}/journal/${s.slug}`, lastModified: s.date }))];
}

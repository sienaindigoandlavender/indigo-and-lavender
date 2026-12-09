import { PRODUCTS, FAMILIES } from "@/lib/products";
const U = "https://indigoandlavender.love";
export default function sitemap() {
  return [{ url: U }, ...["about","shipping","returns","terms","privacy","contact"].map((x) => ({ url: `${U}/${x}` })), ...FAMILIES.map((f) => ({ url: `${U}/${f.key}` })), ...PRODUCTS.map((p) => ({ url: `${U}/shop/${p.slug}` }))];
}

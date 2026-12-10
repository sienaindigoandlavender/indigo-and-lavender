import { PRODUCTS, FAMILIES } from "@/lib/products";
import { STORIES } from "@/lib/journal";
import { storyImage } from "@/lib/journalImage";
const U = "https://indigoandlavender.love";
const abs = (u: string) => (u.startsWith("http") ? u : U + u);
export default function sitemap() {
  return [
    { url: U, changeFrequency: "weekly" as const, priority: 1 },
    ...FAMILIES.map((f) => ({ url: `${U}/${f.key}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...PRODUCTS.map((p) => ({ url: `${U}/shop/${p.slug}`, priority: 0.8, images: [p.image, ...(p.gallery || [])].map(abs) })),
    { url: `${U}/journal`, priority: 0.7 },
    ...STORIES.map((s) => ({ url: `${U}/journal/${s.slug}`, lastModified: s.date, priority: 0.6, images: [abs(storyImage(s))] })),
    ...["about", "trade", "contact", "shipping", "returns", "terms", "privacy"].map((x) => ({ url: `${U}/${x}`, priority: 0.3 })),
  ];
}

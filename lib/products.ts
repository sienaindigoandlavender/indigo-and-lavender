// The Indigo & Lavender shop (Jacqueline, 9 Dec 2026): French market baskets, pom pom blankets, fouta towels.
// Photos from her Drive (Bonnalie Brodeur shoots), in public/shop/. Prices: add `price` (EUR) when confirmed;
// without one the page reads "Price on request".
export type Family = "baskets" | "blankets" | "towels";
export type Product = { slug: string; family: Family; name: string; line: string; detail: string; image: string; price?: number };

export const FAMILIES: { key: Family; name: string; line: string }[] = [
  { key: "baskets", name: "Market baskets", line: "Palm leaf, woven by hand, leather handles." },
  { key: "blankets", name: "Pom pom blankets", line: "Wool and cotton, with pom poms on every corner." },
  { key: "towels", name: "Fouta towels", line: "Light cotton for the beach, the hammam and the bath." },
];

const b = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `basket-${slug}`, family: "baskets", name, line, detail, image: `/shop/basket-${slug}.webp` });
const p = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `pompom-${slug}`, family: "blankets", name, line, detail, image: `/shop/pompom-${slug}.webp` });
const f = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `fouta-${slug}`, family: "towels", name, line, detail, image: `/shop/fouta-${slug}.webp` });

export const PRODUCTS: Product[] = [
  b("sainte-marie", "Sainte-Marie", "Long leather straps, worn on the shoulder.", "Woven doum palm with long and short tan leather handles and stitched leather tabs. Big enough for the market, the beach and everything in between."),
  b("saint-gilles", "Saint-Gilles", "The shoulder basket with stitched straps.", "Woven doum palm, wide body, long tan leather straps with zigzag stitching and riveted tabs."),
  b("camargue", "Camargue", "The big one, short handles.", "A deep, wide market basket in woven doum palm with short tan leather handles. For the weekly shop and the picnic."),
  b("barcelona", "Barcelona", "The classic French market basket.", "Woven doum palm with rolled brown leather handles and stitched leaf tabs."),
  b("brittany-ink", "Brittany", "Wide open, ink blue handles.", "A soft, wide-mouthed basket in natural palm with wrapped ink blue leather handles."),
  b("kyoto", "Kyoto", "Long and low, a single handle.", "Rectangular woven reed basket with one arched handle wrapped in brown leather. For bread, flowers or the bottles."),
  b("puglia", "Puglia", "The round one.", "A round palm basket with plaited palm handles. Light, small, made to carry in the hand."),
  p("rose", "Rose", "Ivory wool with hot pink stripes.", "Handwoven Moroccan wool blanket, ivory striped in fuchsia, pom poms on the ends. For the bed or the sofa."),
  p("claire", "Claire", "Ivory wool, a black border.", "Handwoven ivory wool with a single black line and ivory pom poms. Quiet and graphic."),
  p("turquoise", "Turquoise", "All turquoise, pom poms to match.", "Woven cotton in one bright turquoise, finished with full pom poms."),
  p("berry-field", "Berry Field", "Stripes of berry, teal and violet.", "Woven cotton striped in raspberry, red, teal and violet, with violet pom poms."),
  p("miss-grey", "Miss Grey", "Soft dove grey cotton.", "Woven cotton in pale grey with grey pom poms. Goes with everything."),
  f("sky", "Sky", "Pale blue with ivory stripes.", "Flat-woven cotton fouta in sky blue with ivory stripes and a twisted fringe. Dries fast, packs small."),
  f("sky-terry", "Sky Terry", "Flat weave on one side, terry on the other.", "Sky blue fouta backed with soft natural terry, so it dries like a towel and folds like a scarf."),
  f("ink-dot", "Ink Dot", "Black and ivory honeycomb.", "Thick cotton honeycomb in black and ivory with a checked, knotted fringe. For the bath."),
  f("earth-dot", "Earth Dot", "Honeycomb in earth stripes.", "Cotton honeycomb striped in clay, plum, sand and ivory with a knotted fringe."),
];

// Stock (Jacqueline, 9 Dec 2026: "All inventory at 0 for now"). 0 = sold out everywhere.
// To sell, give a slug a number in STOCK or raise DEFAULT_STOCK.
export const DEFAULT_STOCK = 0;
export const STOCK: Record<string, number> = {};
export const stockOf = (slug: string) => STOCK[slug] ?? DEFAULT_STOCK;

export const byFamily = (f: Family) => PRODUCTS.filter((x) => x.family === f);
export const bySlug = (s: string) => PRODUCTS.find((x) => x.slug === s);
export const WHATSAPP = "212618070450";
export const EMAIL = "happy@indigoandlavender.love";

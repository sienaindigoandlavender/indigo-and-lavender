// The Indigo & Lavender shop (Jacqueline, 9 Dec 2026): French market baskets, pom pom blankets, fouta towels.
// Photos from her Drive (Bonnalie Brodeur shoots), in public/shop/. Prices: add `price` (EUR) when confirmed;
// without one the page reads "Price on request".
export type Family = "baskets" | "blankets" | "towels" | "poufs" | "rugs";
export type Product = { slug: string; family: Family; name: string; line: string; detail: string; image: string; price?: number; gallery?: string[]; madeToOrder?: boolean; lead?: string; active?: boolean; sizes?: string[]; tone?: { family: string; code: string; hex: string; step: number } };

/** Made-to-order sizes for the Berber rugs, in feet (cm shown under each), plus a custom size in feet or cm. */
// Pom pom blankets come in the three usual sizes, nothing smaller (Jacqueline, 10 Dec 2026: "Smaller than that does not bring me any profits").
export const BLANKET_SIZES = ["200 × 250 cm · 78 × 98 in", "200 × 300 cm · 78 × 118 in", "240 × 300 cm · 94 × 118 in"];
export const RUG_SIZES = ["5 × 8", "6 × 9", "8 × 10", "9 × 12", "10 × 14"]; /* feet */

export const FAMILIES: { key: Family; name: string; short: string; one: string; line: string }[] = [
  { key: "baskets", name: "French market baskets", short: "Baskets", one: "French market basket", line: "Palm leaf, woven by hand, leather handles." },
  { key: "blankets", name: "Pom pom blankets", short: "Blankets", one: "Pom pom blanket", line: "Wool and cotton, with pom poms on every corner." },
  { key: "towels", name: "Fouta towels", short: "Towels", one: "Fouta towel", line: "Light cotton, terry on the reverse. Handmade in Türkiye." },
  { key: "poufs", name: "Ottoman leather poufs", short: "Poufs", one: "Ottoman leather pouf", line: "Goat leather, stitched and embroidered by hand." },
  { key: "rugs", name: "Berber rugs", short: "Rugs", one: "Berber rug", line: "White Beni Ourain and flat-woven Zanafi, made to your size." },
];

const b = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `basket-${slug}`, family: "baskets", name, line, detail, image: `/shop/basket-${slug}.webp` });
const p = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `pompom-${slug}`, family: "blankets", name, line, detail, image: `/shop/pompom-${slug}.webp` });
const o = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `pouf-${slug}`, family: "poufs", name, line, detail, image: `/shop/pouf-${slug}.webp` });
const r = (slug: string, name: string, line: string, detail: string): Product => ({ slug: `rug-${slug}`, family: "rugs", name, line, detail, image: `/shop/rug-${slug}.webp`, gallery: [`/shop/rug-${slug}-2.webp`], madeToOrder: true });
// Rugs whose pictures come through /rug-img (app/rug-img/[key]/route.ts).
const rr = (slug: string, name: string, line: string, detail: string, two = false): Product => ({ slug: `rug-${slug}`, family: "rugs", name, line, detail, image: `/rug-img/${slug}`, ...(two ? { gallery: [`/rug-img/${slug}-2`] } : {}), madeToOrder: true });
const f = (slug: string, name: string, line: string, detail: string, reverse = false): Product => ({ slug: `fouta-${slug}`, family: "towels", name, line, detail, image: `/shop/fouta-${slug}.webp`, ...(reverse ? { gallery: [`/shop/fouta-${slug}-reverse.webp`] } : {}) });

// Lead times (Jacqueline, 10 Dec 2026): classic pouf colours go out quickly; rarer pouf colours and every blanket are made to order, about 10 days.
export const QUICK = "Ready to ship in a few days";
export const MTO = "Made to order, about 10 days";

export const ALL_PRODUCTS: Product[] = [
  b("sainte-marie", "Sainte-Marie", "Long leather straps, worn on the shoulder.", "Woven doum palm with long and short tan leather handles and stitched leather tabs. Big enough for the market, the beach and everything in between."),
  b("saint-gilles", "Saint-Gilles", "The shoulder basket with stitched straps.", "Woven doum palm, wide body, long tan leather straps with zigzag stitching and riveted tabs."),
  b("camargue", "Camargue", "The big one, short handles.", "A deep, wide French market basket in woven doum palm with short tan leather handles. For the weekly shop and the picnic."),
  b("barcelona", "Barcelona", "The classic French market basket.", "Woven doum palm with rolled brown leather handles and stitched leaf tabs."),
  b("brittany-ink", "Brittany", "Wide open, ink blue handles.", "A soft, wide-mouthed basket in natural palm with wrapped ink blue leather handles."),
  { ...b("paris", "Paris", "Pale leather handles, wide and light.", "Woven doum palm with flat natural leather handles, stitched and tied in gold thread. Wide open, light to carry."), gallery: ["/shop/basket-paris-2.webp"] },
  b("bordeaux", "Bordeaux", "Rolled brown handles, a deep body.", "A deep doum palm basket with rolled brown leather handles and stitched leaf tabs."),
  { ...b("avignon", "Avignon", "Braided leather handles.", "A tall, wide doum palm basket with braided natural leather handles and riveted tabs."), gallery: ["/shop/basket-avignon-2.webp", "/shop/basket-avignon-3.webp"] },
  b("brittany-brown", "Brittany Brown", "Wide open, chestnut handles.", "The soft, wide-mouthed palm basket with wrapped chestnut leather handles."),
  b("brittany-orange", "Brittany Orange", "Wide open, coral handles.", "The soft, wide-mouthed palm basket with wrapped coral leather handles."),
  // The 2018 shoot (Drive "2018-03_web_01"), all baskets in for Jacqueline to curate (10 Dec 2026).
  b("arles", "Arles", "Short palm handles, nothing else.", "The simplest French market basket: woven doum palm with short plaited palm handles. Light, soft and ready for the market."),
  b("cassis", "Cassis", "Short tan handles, riveted.", "Woven doum palm with short flat tan leather handles, stitched and riveted."),
  b("uzes", "Uzès", "Short brown handles, riveted.", "Woven doum palm with short flat brown leather handles, riveted at each end."),
  b("menton", "Menton", "Rolled green handles.", "Woven doum palm with rolled bottle green leather handles and stitched leaf tabs."),
  b("saint-tropez", "Saint-Tropez", "Short black handles.", "Woven doum palm with short rolled black leather handles and stitched leaf tabs."),
  b("monaco", "Monaco", "Short gold handles.", "Woven doum palm with short rolled gold leather handles and leaf tabs. A little shine for the port."),
  b("collioure", "Collioure", "Short red handles.", "Woven doum palm with short rolled red leather handles and stitched leaf tabs."),
  b("antibes", "Antibes", "Open weave, braided handles.", "An oval open-weave palm basket with braided natural leather handles and riveted leaf tabs."),
  b("nice", "Nice", "Open weave, rolled brown handles.", "A big oblong open-weave palm basket with short rolled dark brown leather handles."),
  b("bandol", "Bandol", "The tall tote, tan handles.", "A tall, square palm tote with flat tan leather handles stitched in ivory."),
  b("gordes", "Gordes", "Square, with a palm handle.", "A wide, square palm tote with one plaited palm handle on each side."),
  b("sete", "Sète", "Tall, on a palm cord.", "A tall palm tote on long plaited palm cords, worn on the shoulder."),
  b("lourmarin", "Lourmarin", "The picnic hamper.", "An open-weave palm hamper with a lid, a palm loop and a knotted palm button."),
  { ...b("positano", "Positano", "The basket on your back.", "A palm backpack trimmed in tan leather, with a short top handle and two adjustable leather straps."), gallery: ["/shop/basket-positano-2.webp"] },
  b("amalfi", "Amalfi", "Coiled, on a braided strap.", "A coiled rattan shoulder basket on a long braided dark leather strap."),
  b("saint-remy", "Saint-Rémy", "Leather fringe all round.", "A palm basket wrapped in long tan leather fringe, with braided leather handles."),
  b("capri", "Capri", "The round one, palm handles.", "A round, flat palm basket with plaited palm handles."),
  b("capri-rose", "Capri Rose", "The round one, pink handles.", "A round, flat palm basket with handles wrapped in pink leather."),
  b("capri-navy", "Capri Navy", "The round one, navy handles.", "A round, flat palm basket with handles wrapped in navy leather."),
  b("capri-tan", "Capri Tan", "The round one, tan handles.", "A round, flat palm basket with handles wrapped in tan leather."),
  b("kyoto", "Kyoto", "Long and low, a single handle.", "Rectangular woven reed basket with one arched handle wrapped in brown leather. For bread, flowers or the bottles."),
  b("puglia", "Puglia", "The round one.", "A round palm basket with plaited palm handles. Light, small, made to carry in the hand."),
  // One shoot only (Jacqueline, 10 Dec 2026: "we only use these 10-12 blankets, so that the visual images are harmonized"):
  // every live blanket is photographed on the same floor (Drive "Original Files / 2015-08 - Pompom web 01" and the
  // catalogue folder "Pom Pom Blankets", ABD-02-xx-1), with its folded studio shot second (ABD-02-xx-2; Jacqueline,
  // 10 Dec 2026: "use the one that is folded"). Names are the catalogue's. The others are switched off, never deleted.
  { ...p("rose", "Rose", "Ivory wool with hot pink stripes.", "Handwoven Moroccan wool blanket, ivory striped in fuchsia, pom poms on the ends. For the bed or the sofa."), gallery: ["/shop/pompom-rose-folded.webp"] },
  { ...p("claire", "Claire", "Ivory wool, a black border.", "Handwoven ivory wool with a single black line and ivory pom poms. Quiet and graphic."), gallery: ["/shop/pompom-claire-folded.webp"] },
  { ...p("amelie", "Amélie", "Ivory wool with bright orange stripes.", "Handwoven Moroccan wool blanket, ivory striped in orange, with orange pom poms."), gallery: ["/shop/pompom-amelie-folded.webp"] },
  { ...p("marie", "Marie", "Ivory wool, one wide black band.", "Handwoven ivory wool with a single broad charcoal band and black pom poms."), gallery: ["/shop/pompom-marie-folded.webp"] },
  { ...p("alize", "Alizé", "Ivory wool with fine black stripes.", "Handwoven ivory wool with fine black stripes and black pom poms."), gallery: ["/shop/pompom-alize-folded.webp"] },
  { ...p("jessika", "Jessika", "All ivory, pom poms to match.", "Handwoven ivory wool, flecked here and there, with full ivory pom poms. The one that goes with everything."), gallery: ["/shop/pompom-jessika-folded.webp"] },
  { ...p("carmen", "Carmen", "Stripes of orange, saffron and turquoise.", "Handwoven ivory wool striped in orange, saffron, turquoise and a little pink, with pom poms in every colour of the stripes."), gallery: ["/shop/pompom-carmen-folded.webp"] },
  { ...p("julia", "Julia", "Ivory and black, stripe for stripe.", "Handwoven wool in even ivory and black stripes, finished with black and ivory pom poms."), gallery: ["/shop/pompom-julia-folded.webp"] },
  { ...p("lily", "Lily", "Black wool, one ivory stripe.", "Handwoven black wool crossed by a single ivory stripe, with black and ivory pom poms."), gallery: ["/shop/pompom-lily-folded.webp"] },
  { ...p("chloe", "Chloé", "Black wool with ivory lines.", "Handwoven black wool crossed with ivory lines, finished with black pom poms."), active: false },
  { ...p("turquoise", "Turquoise", "All turquoise, pom poms to match.", "Woven cotton in one bright turquoise, finished with full pom poms."), active: false },
  { ...p("berry-field", "Berry Field", "Stripes of berry, teal and violet.", "Woven cotton striped in raspberry, red, teal and violet, with violet pom poms."), active: false },
  { ...p("miss-grey", "Miss Grey", "Soft dove grey cotton.", "Woven cotton in pale grey with grey pom poms. Goes with everything."), active: false },
  f("aegean", "Aegean", "Sea blue, terry on the reverse.", "Aegean blue with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("lagoon", "Lagoon", "Turquoise, terry on the reverse.", "Lagoon turquoise with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("mint", "Mint", "Pale mint, terry on the reverse.", "Mint with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("limoncello", "Limoncello", "Lemon yellow, terry on the reverse.", "Lemon yellow with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("dune", "Dune", "Pale sand, terry on the reverse.", "Pale sand with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("driftwood", "Driftwood", "Warm taupe, terry on the reverse.", "Warm taupe with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("charcoal", "Charcoal", "Near black, terry on the reverse.", "Charcoal with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("navy", "Navy", "Harbour navy, diamond weave.", "Navy with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("rose", "Rosé", "A glass of rosé, diamond weave.", "Dusty rosé with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("cypress", "Cypress", "Hillside green, diamond weave.", "Cypress green with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("hydrangea", "Hydrangea", "Garden blue, diamond weave.", "Hydrangea blue with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("dove", "Dove", "Soft grey, diamond weave.", "Dove grey with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("carob", "Carob", "Deep brown, diamond weave.", "Carob brown with a wide ivory band. Diamond weave, light as a sarong, dries in minutes on a hot rock. Twisted fringe. Handmade in Türkiye."),
  f("sky", "Sky", "Pale blue, terry on the reverse.", "Sky blue with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("lavender", "Lavender", "Our namesake, terry on the reverse.", "Lavender with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("coral", "Coral", "Watermelon pink, terry on the reverse.", "Coral with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("poppy", "Poppy", "Tomato red, terry on the reverse.", "Poppy red with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("mauve", "Mauve", "Dusty rose, terry on the reverse.", "Mauve with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("plum", "Plum", "Smoky violet, terry on the reverse.", "Plum with ivory stripes. Flat weave on the face, soft natural terry on the reverse: it dries like a towel and folds like a scarf. Twisted fringe. Handmade in Türkiye.", true),
  f("ink-dot", "Ink Dot", "Black and ivory honeycomb.", "Thick cotton honeycomb terry in black and ivory with a checked, knotted fringe. For the bath. Handmade in Türkiye."),
  f("earth-dot", "Earth Dot", "Honeycomb in earth stripes.", "Cotton honeycomb terry striped in clay, plum, sand and ivory with a knotted fringe. Handmade in Türkiye."),
  f("smoke-dot", "Smoke Dot", "Honeycomb in greys and ivory.", "Cotton honeycomb terry striped in smoke, charcoal and ivory with a knotted fringe. Handmade in Türkiye."),
  f("carnival-dot", "Carnival Dot", "Every colour at once.", "Cotton honeycomb terry striped in every colour of the souk, with a knotted rainbow fringe. Handmade in Türkiye."),
  { ...o("white", "White", "Soft white, natural stitching.", "White with natural stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("vanilla", "Vanilla", "Butter cream, a little sunshine.", "Vanilla with pale gold stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("nude", "Nude", "The colour of sand at noon.", "Nude with ivory stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("coffee-cream", "Coffee Cream", "Café au lait, extra milk.", "Coffee cream with ivory stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("mist", "Mist", "Pale grey, morning by the sea.", "Mist grey with white stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("silver", "Silver", "Disco ball, but make it a footstool.", "Silver with grey stitching. Moroccan leather with a metallic finish, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("gold", "Gold", "For the Sundays that sparkle.", "Gold with champagne stitching. Moroccan leather with a metallic finish, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("copper", "Copper", "Warm metal, ivory star.", "Copper with ivory stitching. Moroccan leather with a metallic finish, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("limoncello", "Limoncello", "Fresh from the Amalfi coast.", "Limoncello yellow, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("citrus", "Citrus", "Lemon yellow, white stitching.", "Citrus yellow with white stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("saffron", "Saffron", "Warm saffron.", "Saffron with gold stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("blood-orange", "Blood Orange", "Spritz o'clock.", "Blood orange with bright orange stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("poppy", "Poppy", "Poppy red.", "Poppy red, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("blush", "Blush", "Pink like the first rosé.", "Pastel pink with deeper pink stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("fuchsia", "Fuchsia", "Bright fuchsia.", "Fuchsia with violet embroidery. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("violet", "Violet", "Deep violet, lavender stitching.", "Violet with lavender stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("indigo", "Indigo", "Deep indigo, white stitching.", "Indigo blue with white stitching and a white star. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("ink", "Ink", "Midnight blue, cobalt star.", "Ink blue with cobalt stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("teal", "Teal", "The deep end of the pool.", "Teal, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("turquoise", "Turquoise", "Lagoon blue.", "Turquoise with blue stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("mint", "Mint", "Fresh green.", "Mint green, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("forest", "Forest", "Deep green, cool shade.", "Forest green, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: MTO },
  { ...o("tan", "Tan", "Saddle brown, ivory stitching.", "Natural tan with ivory stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("chocolate", "Chocolate", "Dark chocolate brown.", "Chocolate brown, tone-on-tone stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  { ...o("midnight", "Midnight", "Black, with a white star.", "Midnight black with white stitching. Moroccan leather, stitched and embroidered by hand. Shipped empty, ready to fill."), price: 150, lead: QUICK },
  // Only white and simple, Mediterranean (Jacqueline, 10 Dec 2026): Atlas (black lattice) and Timahdite (grey diamonds) switched off.
  { ...r("atlas", "Atlas", "Ivory wool, a black diamond lattice.", "The classic Beni Ourain: thick ivory wool from the Middle Atlas, hand-knotted, with a loose black diamond lattice and a dark band at each end. Made to order in your size."), active: false },
  r("ifrane", "Ifrane", "White on white, diamonds in the pile.", "All white wool, the diamonds drawn in the pile itself, so the pattern appears and disappears with the light. Hand-knotted to order in your size."),
  { ...r("azrou", "Azrou", "White wool, carved lines.", "A white Beni Ourain with raised lines running its length, knotted by hand in thick, soft wool. Made to order in your size."), active: false },
  { ...r("timahdite", "Timahdite", "Ivory with soft grey diamonds.", "Ivory wool with two rows of fine grey and pale blue diamonds, hand-knotted in the Middle Atlas. Made to order in your size."), active: false },
  rr("imouzzer", "Imouzzer", "White wool, one long ink cross.", "A white Beni Ourain with a single ink cross and soft grey bands at each end, hand-knotted in thick, soft wool. Shown at 276 × 210 cm. Made to order in your size.", true),
  rr("boulemane", "Boulemane", "Snow white, a whisper of diamonds.", "A big, deep-pile white Beni Ourain with a faint lattice you only see when the light slants. Thick wool, long fringes. Shown at 340 × 241 cm. Made to order in your size.", true),
  rr("ain-leuh", "Ain Leuh", "White, framed in straw.", "A white Beni Ourain with a straw-yellow border and fine diamonds in the same soft gold. Shown at 263 × 162 cm. Made to order in your size.", true),
  rr("sefrou", "Sefrou", "White, sky blue diamonds.", "A white Beni Ourain flat weave with a lattice of sky blue diamonds, light and easy to move from room to room. Shown at 246 × 150 cm. Made to order in your size.", true),
  rr("midelt", "Midelt", "White, a rainbow of diamonds.", "A white Beni Ourain flat weave with diamonds drawn in pink, yellow, blue and green, like a box of crayons left out in the sun. Shown at 241 × 152 cm. Made to order in your size.", true),
  rr("khenifra", "Khenifra", "White, caramel diamonds.", "A white Beni Ourain flat weave with a lattice of soft caramel diamonds and long fringes. Shown at 240 × 145 cm. Made to order in your size.", true),
  rr("tounfite", "Tounfite", "White, a dark diamond lattice.", "A white Beni Ourain flat weave crossed by a clean lattice of dark diamonds. Light, flat and happy under a dining table. Shown at 285 × 196 cm. Made to order in your size.", true),
  rr("asilah", "Asilah", "White, one ink stripe.", "A Zanafi flat weave in white wool with one fine ink stripe. Light, flat and easy under a table or a bed. Shown at 303 × 205 cm. Made to order in your size."),
  rr("tangier", "Tangier", "Charcoal weave, ivory zigzags.", "A Zanafi flat weave in a charcoal and ivory weave, its edges cut into big ivory zigzags. Shown at 320 × 214 cm. Made to order in your size.", true),
  rr("dakhla", "Dakhla", "Indigo, white diamonds.", "A Zanafi flat weave in deep indigo wool with a lattice of fine white diamonds, the blue of the lagoon at dusk. Shown at 297 × 195 cm. Made to order in your size.", true),
  rr("taghazout", "Taghazout", "Plum, faint diamonds.", "A Zanafi flat weave in soft plum wool, with faint diamonds that come and go with the light. Shown at 308 × 182 cm. Made to order in your size.", true),
  { ...rr("essaouira", "Essaouira", "The white runner, fine lines.", "A long Zanafi runner in white wool, crossed by fine dark lines. For the hall, the stairs or beside the bed. Shown at 437 × 133 cm. Made to order in your size."), active: false },
  { ...rr("oualidia", "Oualidia", "Pale grey, white diamonds.", "A Zanafi flat weave in pale grey wool with fine white diamond lines. Shown at 246 × 145 cm. Made to order in your size."), active: false },
  { ...rr("mirleft", "Mirleft", "Smoky brown and white bands.", "A Zanafi flat weave in smoky brown and white bands, like a deckchair on a quiet afternoon. Shown at 246 × 155 cm. Made to order in your size."), active: false },
];

// Stock (Jacqueline, 9 Dec 2026: "All inventory at 0 for now"). 0 = sold out everywhere.
// To sell, give a slug a number in STOCK or raise DEFAULT_STOCK.
/** The pouf palette (Jacqueline, 10 Dec 2026: "they are commodities… we define earth colors… for each color 4 ombre colors, like a Pantone palette";
 * "Mediterranean colors, color names that remind us of the earth"). Five earths, four steps each, light to deep. The pictures are colour renderings
 * of one pouf (public/shop/pouf-<earth>-<n>.webp); each pouf is dyed to order. The old 25 colours stay in ALL_PRODUCTS, switched off. */
export const EARTHS: { key: string; name: string; code: string; line: string; shades: [string, string][] }[] = [
  { key: "saffron", name: "Saffron", code: "SAF", line: "Sand, honey and spice, the colours of a long afternoon.", shades: [["Sand", "#EDD29C"], ["Acacia Honey", "#E4AF55"], ["Saffron", "#D08A27"], ["Ochre", "#A0611B"]] },
  { key: "terracotta", name: "Terracotta", code: "TER", line: "Roof tiles, garden pots and sun on old walls.", shades: [["Pink Clay", "#E7C3AC"], ["Sienna", "#D69772"], ["Terracotta", "#BD6442"], ["Red Earth", "#8A3F28"]] },
  { key: "indigo", name: "Indigo", code: "IND", line: "From the haze on the horizon to the deep water.", shades: [["Aegean Haze", "#C3CDDF"], ["Cornflower", "#8B9FC4"], ["Indigo", "#3E5288"], ["Deep Sea", "#1E2A4C"]] },
  { key: "olive", name: "Olive", code: "OLV", line: "The grove at noon, sage underfoot.", shades: [["Sage", "#C8CCA6"], ["Lichen", "#A3A673"], ["Olive Grove", "#777A44"], ["Caper", "#4A4D2A"]] },
  { key: "slate", name: "Slate", code: "SLT", line: "Limestone, pebbles and the rocks the sea has polished.", shades: [["Limestone", "#D5D4CF"], ["Pebble", "#A6A8A8"], ["Slate", "#6E7477"], ["Basalt", "#3D4346"]] },
];
const PALETTE_POUFS: Product[] = EARTHS.flatMap((e) => e.shades.map(([name, hex], i) => ({
  slug: `pouf-${e.key}-${i + 1}`, family: "poufs" as Family, name, image: `/shop/pouf-${e.key}-${i + 1}.webp`, price: 150, lead: MTO,
  line: `${e.name} ${String(i + 1).padStart(2, "0")}, ${["the lightest", "the soft middle", "the true colour", "the deepest"][i]} of the four.`,
  detail: `${name}, ${e.code} ${String(i + 1).padStart(2, "0")} in our ${e.name} palette. Goat leather, stitched and embroidered by hand in ivory thread. Shipped empty, ready to fill. Dyed to order: the picture is a colour rendering of the shade.`,
  tone: { family: e.key, code: `${e.code} ${String(i + 1).padStart(2, "0")}`, hex, step: i + 1 },
})));
export const earthOf = (key: string) => EARTHS.find((e) => e.key === key);

/** What the shop shows: switched-off pieces stay in ALL_PRODUCTS, out of sight. Blankets carry their two sizes. */
export const PRODUCTS: Product[] = [...ALL_PRODUCTS.filter((x) => x.family !== "poufs"), ...PALETTE_POUFS, ...ALL_PRODUCTS.filter((x) => x.family === "poufs")].filter((x) => x.active !== false && (x.family !== "poufs" || !!x.tone)).map((x) => (x.family === "blankets" ? { ...x, sizes: BLANKET_SIZES, lead: MTO } : x));

export const DEFAULT_STOCK = 0;
export const STOCK: Record<string, number> = {};
export const stockOf = (slug: string) => (/^(rug|pouf|pompom)-/.test(slug) ? 1 : STOCK[slug] ?? DEFAULT_STOCK); // rugs, poufs and blankets are made to order, never sold out (Jacqueline, 10 Dec 2026)

export const byFamily = (f: Family) => PRODUCTS.filter((x) => x.family === f);

/** Baskets shown by type, not as one pile (Jacqueline, 10 Dec 2026: "collected by type of basket"). A basket missing here falls into the last group. */
export const BASKET_GROUPS: { title: string; line: string; slugs: string[] }[] = [
  { title: "Short leather handles", line: "The classic, carried in the hand.", slugs: ["camargue", "barcelona", "bordeaux", "paris", "cassis", "uzes", "saint-tropez", "collioure", "monaco"] },
  { title: "Long handles", line: "On the shoulder, hands free for the peaches.", slugs: ["sainte-marie", "saint-gilles", "avignon", "menton", "sete", "saint-remy"] },
  { title: "Soft and wide", line: "Wide open, wrapped handles, room for everything.", slugs: ["brittany-ink", "brittany-orange", "brittany-brown", "arles"] },
  { title: "Open weave", line: "Light and airy, made for the beach.", slugs: ["antibes", "nice", "lourmarin"] },
  { title: "Round", line: "The round ones.", slugs: ["capri", "capri-rose", "capri-navy", "capri-tan", "puglia"] },
  { title: "Totes and backpacks", line: "Square, tall or on your back.", slugs: ["bandol", "gordes", "positano"] },
  { title: "One of a kind", line: "The odd ones out, in the best way.", slugs: ["kyoto", "amalfi"] },
];
export function basketGroups() {
  const all = byFamily("baskets");
  const used = new Set<string>();
  const groups = BASKET_GROUPS.map((g) => ({ ...g, items: g.slugs.map((s) => all.find((p) => p.slug === `basket-${s}`)).filter((p): p is Product => { if (p) used.add(p.slug); return !!p; }) }));
  const rest = all.filter((p) => !used.has(p.slug));
  if (rest.length) groups[groups.length - 1].items.push(...rest);
  return groups.filter((g) => g.items.length);
}
export const bySlug = (s: string) => PRODUCTS.find((x) => x.slug === s);
export const WHATSAPP = "212618070450";
export const EMAIL = "happy@indigoandlavender.love";

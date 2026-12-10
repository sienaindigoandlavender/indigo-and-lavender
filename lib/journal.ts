/* The Journal (9 Dec 2026): light, sunny pieces about the life around the things we make. Never lessons.
   Each piece names the products in its picture. Pictures are rendered in Higgsfield from our own product photos
   (prompts in docs/journal-prompts.md) and saved as public/journal/<slug>.jpg; until a render lands, the page
   shows `fallback` (one of our own photos). */

export type Block = { p: string } | { h: string } | { list: string[]; ordered?: boolean };

export type Story = {
  slug: string;
  kind: "Guides" | "At the table" | "By the sea" | "At home" | "Packed by" | "Notes";
  title: string;
  dek: string;
  date: string; // ISO
  fallback: string;
  alt: string;
  pieces: string[]; // product slugs
  body: Block[];
};

export const KINDS: Story["kind"][] = ["Guides", "At the table", "By the sea", "At home", "Packed by", "Notes"];

export const STORIES: Story[] = [
  {
    slug: "whats-in-my-beach-basket",
    kind: "Guides",
    title: "What's in my beach basket",
    dek: "Seven things, one basket, and absolutely no room for the laptop.",
    date: "2026-12-09",
    fallback: "/life/basket-floor.webp",
    alt: "A palm basket full of folded foutas on a sunny floor",
    pieces: ["basket-sainte-marie", "fouta-sky", "pompom-jessika"],
    body: [
      { p: "There is a rule in this house: if it does not fit in the basket, it is not coming to the beach. It has saved us from many folding chairs." },
      { list: [
        "A fouta, rolled, not folded. It doubles as a sarong when lunch turns out to be somewhere with chairs.",
        "A pom pom blanket for later, when the sun drops and everyone suddenly remembers they have shoulders.",
        "Sun cream, the good kind, the one that smells like holidays.",
        "A paperback you have been meaning to finish since last summer. You will read four pages.",
        "Peaches. Too many peaches.",
        "A bottle of water, frozen the night before, so it is still cold at three.",
        "Sunglasses, and the spare pair, because someone always forgets theirs.",
      ] },
      { p: "Long straps on the shoulder, everything inside, one hand free for the ice cream. That is the whole plan." },
    ],
  },
  {
    slug: "ten-things-a-fouta-can-be",
    kind: "Guides",
    title: "Ten things a fouta can be (besides a towel)",
    dek: "It dries fast, packs flat and has a second career in almost every room.",
    date: "2026-12-08",
    fallback: "/life/lavender-chair.webp",
    alt: "A lavender fouta draped over a clear chair",
    pieces: ["fouta-sky", "fouta-earth-dot", "fouta-ink-dot"],
    body: [
      { p: "We bought our first fouta for the hammam. It has since been a picnic, a curtain and, once, a very convincing toga." },
      { list: [
        "A sarong, knotted at the hip, for the walk from the sand to lunch.",
        "A tablecloth for a long lunch outside. Crumbs shake off over the railing.",
        "A picnic rug that folds back into a handbag.",
        "A scarf on the plane, when the air conditioning has opinions.",
        "A throw over the arm of the sofa, to hide the spot the cat likes.",
        "A headwrap after the swim.",
        "A summer curtain, clipped to a rod, so the light comes through in stripes.",
        "Gift wrapping that is part of the gift.",
        "A bed cover on hot nights, when the duvet goes to the cupboard until October.",
        "And yes, a towel. It is very good at that too.",
      ], ordered: true },
    ],
  },
  {
    slug: "one-basket-weekend",
    kind: "Guides",
    title: "The one-basket weekend",
    dek: "Two nights away, no suitcase, no regrets.",
    date: "2026-12-07",
    fallback: "/life/entry.webp",
    alt: "An entrance with a French market basket, a straw hat and a fouta on a hook",
    pieces: ["basket-camargue", "fouta-lavender", "pompom-claire"],
    body: [
      { p: "A weekend by the sea needs less than you think. Two dresses, one swimsuit, the sandals you are wearing, and a basket big enough to swallow the lot." },
      { p: "Roll everything. The fouta goes in last, on top, because the first thing you will want when you arrive is the water. The blanket rides along for the evening terrace, and for the drive home when someone falls asleep in the back." },
      { p: "Coming back, the basket fills up again: bread from the bakery near the beach, a bottle someone recommended, a bunch of herbs you will forget in the car. That is how you know it was a good weekend." },
    ],
  },
  {
    slug: "a-long-lunch",
    kind: "At the table",
    title: "A long lunch that runs into dinner",
    dek: "The table is outside, the fouta is the tablecloth, and nobody is looking at their watch.",
    date: "2026-12-06",
    fallback: "/life/basket-table.webp",
    alt: "A French market basket with flowers and baguettes on a wooden table",
    pieces: ["fouta-earth-dot", "basket-kyoto", "pouf-saffron"],
    body: [
      { p: "It starts at one with a plate of tomatoes and a little salt. By four there are figs on the table and someone has opened another bottle. By seven it is somehow dinner." },
      { p: "Throw a fouta over the table instead of a cloth. It does not mind wine, it goes in the machine, and it looks like you planned it. Bread goes in the long basket, still warm, a tea towel over the top. A pouf at the end of the table turns into an extra seat when the neighbours wander over." },
      { h: "On the table" },
      { list: ["Tomatoes, olive oil, salt", "Bread from the morning", "A big salad nobody finishes", "Grilled fish or a slow chicken", "Figs, peaches, a block of chocolate", "Mint tea when the sun goes down"] },
    ],
  },
  {
    slug: "picnic-at-five",
    kind: "At the table",
    title: "A picnic at five o'clock",
    dek: "The best hour of a summer day, packed in a round basket.",
    date: "2026-12-05",
    fallback: "/life/basket-window.webp",
    alt: "A French market basket of flowers and baguettes by a sunny window",
    pieces: ["basket-puglia", "pompom-rose", "fouta-sky"],
    body: [
      { p: "Lunch picnics are for people who like squinting. Five o'clock is when the heat lets go, the light turns gold on everyone's face and the sand is warm instead of furious." },
      { p: "Pack small: the round basket, a pink pom pom blanket to sit on, a fouta for the hands and the crumbs. Inside, cherries, a wedge of cheese, a baguette broken in three, and something cold to share." },
      { p: "Stay until the first person says they are cold. Then stay a little longer, under the blanket." },
    ],
  },
  {
    slug: "essaouira-weekend",
    kind: "By the sea",
    title: "Essaouira, with the wind in the basket",
    dek: "Three hours from Marrakech, a white and blue town that smells of the sea.",
    date: "2026-12-04",
    fallback: "/life/sofa-fouta.webp",
    alt: "A blue and ivory fouta over the arm of a white sofa",
    pieces: ["basket-paris", "fouta-ink-dot", "pompom-julia"],
    body: [
      { p: "Essaouira is where Marrakech goes to breathe. White walls, blue shutters, gulls with very strong opinions, and a wind that keeps the whole town cool when the rest of Morocco is baking." },
      { p: "Walk the ramparts in the morning, eat grilled sardines at the port for lunch, and spend the afternoon doing very little on a roof terrace. The wind means you will want a layer at dusk, even in July: that is what the blanket is for." },
      { h: "In the basket" },
      { list: ["A fouta for the beach and for drying off after", "A light wool blanket for the evening wind", "Sunglasses that stay on in a breeze", "Room for whatever you find in the medina"] },
    ],
  },
  {
    slug: "the-white-bedroom",
    kind: "At home",
    title: "The white bedroom",
    dek: "Bare feet, white wool, and a Sunday that does not start until eleven.",
    date: "2026-12-03",
    fallback: "/shop/rug-ifrane.webp",
    alt: "The Ifrane Beni Ourain rug, white on white",
    pieces: ["rug-ifrane", "pompom-claire", "pouf-white"],
    body: [
      { p: "Some rooms are for doing things. This one is for not. White walls, white linen, and a thick white rug so the first step of the day lands somewhere soft." },
      { p: "Throw a pom pom blanket across the foot of the bed for the cool mornings. A white leather pouf does the work of a bedside table, a footstool and, when friends stay over, a place to drop a suitcase." },
      { p: "Keep the colour for the things that come and go: a bunch of flowers, a striped fouta on the chair, the light through the shutters at seven." },
    ],
  },
  {
    slug: "the-hallway",
    kind: "At home",
    title: "The hallway does the heavy lifting",
    dek: "Keys, hats, baskets and a rug that forgives sandy feet.",
    date: "2026-12-02",
    fallback: "/life/hat-hook.webp",
    alt: "A shelf with a straw hat and a French market basket on hooks",
    pieces: ["basket-barcelona", "pouf-indigo", "rug-asilah"],
    body: [
      { p: "The hallway is the first thing you see coming home and the last thing on the way out, so it should make you smile both times." },
      { p: "A row of hooks for the hats and the basket that never really gets unpacked. A pouf to sit on while you fight with your sandals. A white Zanafi with one ink stripe running down its length, flat enough for the door to swing over and happy to be shaken out on the step." },
      { p: "That is it. No console table covered in mail. Nobody needs that energy at the front door." },
    ],
  },
  {
    slug: "packed-by-a-saturday-in-avignon",
    kind: "Packed by",
    title: "Packed by: a Saturday in Avignon",
    dek: "A French market basket goes to the market, which is exactly what it was hoping for.",
    date: "2026-12-01",
    fallback: "/life/basket-table.webp",
    alt: "A French market basket with flowers and baguettes on a wooden table",
    pieces: ["basket-paris", "basket-barcelona", "fouta-sky"],
    body: [
      { p: "Saturday starts at the market under the plane trees. Radishes with their leaves still on, a chicken for later, a cheese the man insists on, peonies because it is May and it would be rude not to." },
      { p: "The basket fills in this order: the heavy things at the bottom, the bread standing up at the side, the flowers on top with their heads out, like passengers looking at the view." },
      { p: "Then coffee on the square, the basket at your feet, everyone glancing at it on the way past. A basket like that does a lot of talking." },
    ],
  },
  {
    slug: "notes-first-swim",
    kind: "Notes",
    title: "Notes on the first swim",
    dek: "Cold, then not cold, then the best part of the year.",
    date: "2026-11-30",
    fallback: "/life/lavender-fouta.webp",
    alt: "A lavender fouta with ivory stripes and a knotted fringe",
    pieces: ["fouta-sky", "fouta-lavender", "basket-saint-gilles"],
    body: [
      { p: "Every year there is a day when someone says the water is fine. It is not fine. It is freezing. Everyone goes in anyway, screaming a little, and comes out laughing." },
      { p: "Then comes the best ten minutes of the whole summer: wrapped in a fouta, salt drying on your skin, sun on your back, a peach in one hand." },
      { p: "After that, it is summer. Officially. The baskets come down from the top of the wardrobe and do not go back up until October." },
    ],
  },
];

export const storyBySlug = (s: string) => STORIES.find((x) => x.slug === s);

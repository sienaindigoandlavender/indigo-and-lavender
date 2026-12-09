# indigoandlavender.love — notes for Claude

The neutral guest site (Jacqueline, 6 Nov 2026). Airbnb guests must never see "Riad di Siena": their arrival links live here.

- `/` is only a password box (`SITE_PASSWORD` in Vercel; unset = nothing opens). A curious visitor sees nothing else.
- `/welcome?b=…&k=…` (the guest's signed link; data from the house's `/api/welcome-data`). `/arrival` (arrival time, proxied `/api/arrival`) and `/keys` (data from `/api/keys-data`; passport upload via `/api/passport`, tax link via `/api/tax`).
- `/the-riad/directions` (No. 37), `/the-riad/transfer`, `/the-riad/dinners`; `/the-douaria/directions` (No. 35), `/the-douaria/transfer`.
- Data comes from the main site's API server-side (`lib/upstream.ts`, `UPSTREAM_URL`); `neutral()` strips the old name and links from every response. The browser never calls riaddisiena.com.
- Never "Riad di Siena", never riaddisiena.com, never a link to another brand (Slow Morocco, Zfriti, Dance with Lions…). Signed Jacqueline, Zahra and Mouad. Exception (Jacqueline, 14 Nov 2026): the ii footer (`IIFooter`, Booking guests only) links Morocco → slowmorocco.com and a LEARN column (derb.so, darija.io, amazigh.online, tsawer.org); the bare Airbnb pages still link nowhere.
- noindex everywhere (robots, X-Robots-Tag).

## House rules (every site)
- Text is never light grey: ink at full strength; smaller, never paler.
- Square corners everywhere; only true circles stay round.
- Forms: single underline fields, transparent.
- Dates with the house calendar (`components/DatePicker.tsx`), never a browser date input.
- No visible scrollbars.
- Also served through ii.riaddisiena.com for Booking.com guests (14 Nov 2026): the-douaria rewrites the guest pages and APIs here; `assetPrefix: "/il-static"` in next.config.js must stay. /api/tax accepts redirects back to ii.riaddisiena.com.

- Voice (Jacqueline, 23 Nov 2026): light, never pompous. No educating, no lecturing, no sermons. House rule for every site.

- Moved (Jacqueline, 24 Nov 2026): every guest page now lives on riaddisiena.com; this site 308s /welcome, /arrival, /keys, /the-riad/*, /the-douaria/* and /api/tax there (`next.config.js`). The domain becomes the Indigo & Lavender lifestyle shop (from 26 Nov 2026).

- The voice is law (Jacqueline, 26 Nov 2026; also in the Oud note "The voice (law)"). I share my knowledge and my love of Morocco with the reader as a friend, never a pompous guide: genuine, here to share the joy and the information that delight. The voice is the Queen of Wands, the Empress, the High Priestess and the Inner Child (not the Fool). Never soften, erase or play small: sovereign, bowing to no one; the content is authority, not asking permission or to be liked. Laughter and fun are part of the joy, never fear and never a way to soften. Authentic and raw, never hurtful, no political correctness or awkwardness; the real, not the shiny and palatable. Call out the bullshit without throwing anyone shade or under the bus. NEVER criticise Morocco in any way, no subtle digs, no religion, no political stance: always on Morocco's side. If a line makes the writer sound like an asshole, it is the wrong energy. House rule for every site.

## The shop (Jacqueline, 9 Dec 2026)
- `/` is now the Indigo & Lavender shop, no Shopify, no magazine: French market baskets, pom pom blankets, fouta towels. White ground, Inter, plenty of empty space, square corners. Products in `lib/products.ts` (photos from her Drive, Bonnalie Brodeur shoots, in `public/shop/`). Pages: `/`, `/baskets`, `/blankets`, `/towels`, `/shop/<slug>`. Orders go by WhatsApp or email until a checkout is wanted. Stock 0 everywhere for now (Jacqueline, 9 Dec 2026): `DEFAULT_STOCK`/`STOCK` in lib/products.ts; sold out shows "Tell me when it's back". Basket icon = Zfriti's (`components/BasketIcon.tsx`). Footer + /shipping, /returns (no returns, Jacqueline 9 Dec 2026; damaged or wrong: photo within 48h, replace or refund), /terms, /privacy, /contact, /basket; add `price` (EUR) to a product to show it. Her cat (`public/cat.png`, also `app/icon.png` favicon and `app/apple-icon.png`) and the script wordmark (`public/logo.png`) sit in the header and footer. The shop is indexable; the old guest paths still 308 to riaddisiena.com and /api stays noindex.
- Sexier, still white (Jacqueline, 9 Dec 2026: "Make it sexier… keep it with the white background… Mediterranean living, full of light and joy"): indigo `#26357F` is the brand ink (headings, nav, buttons, links), lavender the soft wash (top strip `bg-lav`, footer, place-name dots); titles in Fraunces italic (`.il-display`), body stays Inter. Each family sits on its own sunlit wash (`WASH` in components/Shop.tsx: sand for baskets, rose for blankets, sea for towels), packshots blended onto it with `mix-blend-multiply`. Home (`app/page.tsx`): hero words beside a Mykonos photo with a basket tile overlapping it, a drifting band of Mediterranean place names (stops for reduced motion), the three family tiles, a white-wall-and-blue-shutter band, the shelves, and a closing harbour picture "See you by the sea." Mediterranean photos are Unsplash (Despina Galani, Christos Andriopoulos), hotlinked from images.unsplash.com as Unsplash asks and credited on the picture; swap them for her own photos when she has them (`LIGHT` in app/page.tsx).

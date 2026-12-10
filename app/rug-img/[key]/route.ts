// Rug pictures served from our own path (Jacqueline, 10 Dec 2026): the pieces come from the supplier's photos,
// kept off the page's HTML so no outside name or listing number shows. Cached hard at the edge.
const SB = "https://siwkrvcvbhpvjkfdpnue.supabase.co/storage/v1/object/public/tilwen-images";
const SS = (n: string, sig: string) => `https://www.tilwen.com/api/stockstore/image?src=94352%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_${n}&sig=${sig}`;

const SRC: Record<string, string> = {
  imouzzer: SS("001", "9fe00e5b1c93dea6eabb789de442dd5c"),
  "imouzzer-2": SS("002", "ef199dd3c4d54c94dbb42b284401150a"),
  sefrou: "https://www.tilwen.com/api/stockstore/image?src=93487%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_001&sig=eff7523f85ba57e1a265512b8cbfa10c",
  "sefrou-2": "https://www.tilwen.com/api/stockstore/image?src=93487%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_002&sig=2146eb92474c1ea9b6c814b828fb216c",
  midelt: "https://www.tilwen.com/api/stockstore/image?src=93484%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_001&sig=88dada88009586a8b17f35cef69db55d",
  "midelt-2": "https://www.tilwen.com/api/stockstore/image?src=93484%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_002&sig=4822a978f8aa86ae851a9c309c00a6a8",
  khenifra: "https://www.tilwen.com/api/stockstore/image?src=93480%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_001&sig=e1408dbeb5ecdffbf8381224350bb771",
  "khenifra-2": "https://www.tilwen.com/api/stockstore/image?src=93480%2Fr%2F2020-s-moroccan-modern-kilim-beni-ourain-rug_002&sig=4cdf0de6cd6e76f695fa13c545c08951",
  boulemane: "https://www.tilwen.com/api/stockstore/image?src=94662%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_001&sig=21e8d1f045ec1ffcbe97561874ac9c70",
  "boulemane-2": "https://www.tilwen.com/api/stockstore/image?src=94662%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_002&sig=66bfd875ef8003cba3807d7bb43c34fe",
  "ain-leuh": "https://www.tilwen.com/api/stockstore/image?src=94566%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_001&sig=0c22448ed275777ecc9ef2a0edfeeea9",
  "ain-leuh-2": "https://www.tilwen.com/api/stockstore/image?src=94566%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_002&sig=f0e72843457ba225c61e93230008bb26",
  tangier: "https://www.tilwen.com/api/stockstore/image?src=94445%2Fr%2F2020-s-moroccan-kilim-zanafi_001&sig=0dc66d0e12ab019d9ee591d5f4430b82",
  "tangier-2": "https://www.tilwen.com/api/stockstore/image?src=94445%2Fr%2F2020-s-moroccan-kilim-zanafi_002&sig=83c669775126ee4705752635e2521e01",
  dakhla: "https://www.tilwen.com/api/stockstore/image?src=94464%2Fr%2F2020-s-moroccan-blue-kilim-zanafi_001&sig=31deb45b4edccaf648e3ed8d276639c9",
  "dakhla-2": "https://www.tilwen.com/api/stockstore/image?src=94464%2Fr%2F2020-s-moroccan-blue-kilim-zanafi_002&sig=09906ab24de159c252fbef98011cb47d",
  tounfite: "https://www.tilwen.com/api/stockstore/image?src=94443%2Fr%2F2020-s-moroccan-beni-ourain-kilim_001&sig=2ed8befa1e14769c2e529b1ed730ea59",
  "tounfite-2": "https://www.tilwen.com/api/stockstore/image?src=94443%2Fr%2F2020-s-moroccan-beni-ourain-kilim_002&sig=bcb573ac89393fc1f949808f4c3894db",
  taghazout: "https://www.tilwen.com/api/stockstore/image?src=94472%2Fr%2F2020-s-moroccan-kilim-zanafi_001&sig=3bec43b96568d8161cb8d61c2f0382d0",
  "taghazout-2": "https://www.tilwen.com/api/stockstore/image?src=94472%2Fr%2F2020-s-moroccan-kilim-zanafi_002&sig=f8421149fe1588f6e376beaa9a343ef5",
  asilah: `${SB}/new-kilim-zanafi-303-x-205-cm-glb-102216/2-1600.webp`,
  essaouira: `${SB}/new-kilim-zanafi-437-x-133-cm-glb-102226/2-1600.webp`,
  oualidia: `${SB}/new-kilim-zanafi-246-x-145-cm-glb-100764/2-1600.webp`,
  mirleft: `${SB}/new-kilim-zanafi-246-x-155-cm-glb-101432/2-1600.webp`,
};

export async function GET(_req: Request, { params }: { params: { key: string } }) {
  const url = SRC[params.key];
  if (!url) return new Response("Not found", { status: 404 });
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) return new Response("Not found", { status: 404 });
  return new Response(res.body, {
    headers: { "Content-Type": res.headers.get("content-type") || "image/webp", "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable" },
  });
}

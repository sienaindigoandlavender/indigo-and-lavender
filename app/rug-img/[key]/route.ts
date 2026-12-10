// Rug pictures served from our own path (Jacqueline, 10 Dec 2026): the pieces come from the supplier's photos,
// kept off the page's HTML so no outside name or listing number shows. Cached hard at the edge.
const SB = "https://siwkrvcvbhpvjkfdpnue.supabase.co/storage/v1/object/public/tilwen-images";
const SS = (n: string, sig: string) => `https://www.tilwen.com/api/stockstore/image?src=94352%2Fr%2F2020-s-moroccan-beni-ourain-wool-rug_${n}&sig=${sig}`;

const SRC: Record<string, string> = {
  imouzzer: SS("001", "9fe00e5b1c93dea6eabb789de442dd5c"),
  "imouzzer-2": SS("002", "ef199dd3c4d54c94dbb42b284401150a"),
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

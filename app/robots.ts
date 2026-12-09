export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }], sitemap: "https://indigoandlavender.love/sitemap.xml" };
}

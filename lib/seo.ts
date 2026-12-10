// Structured data and search wording for indigoandlavender.love.
// Stance (Jacqueline, 10 Dec 2026): pure Mediterranean living, never a "made in Morocco" shop.
import { FAMILIES, stockOf, type Product } from "@/lib/products";

export const SITE = "https://indigoandlavender.love";
export const BRAND = "Indigo & Lavender";
/** "Tan ottoman" no: keep proper words capitalised. */
export const kindOf = (one: string) => (/^(French|Ottoman|Berber)/.test(one) ? one : one.charAt(0).toLowerCase() + one.slice(1));
const abs = (u: string) => (u.startsWith("http") ? u : `${SITE}${u}`);

export const org = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": `${SITE}/#store`,
  name: BRAND,
  url: SITE,
  logo: `${SITE}/logo.png`,
  email: "happy@indigoandlavender.love",
  foundingDate: "2012",
  founder: { "@type": "Person", name: "Jacqueline P. Ng", "alternateName": ["Jacqueline Ng"] },
  slogan: "Mediterranean living, the slow kind.",
  description: "Mediterranean living: French market baskets, pom pom blankets, fouta towels, leather poufs and Berber rugs for long lunches, beach days and lazy Sundays.",
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: BRAND,
  url: SITE,
  publisher: { "@id": `${SITE}/#store` },
  inLanguage: "en",
};

const shipping = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "EUR" },
};
const noReturns = { "@type": "MerchantReturnPolicy", returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted", url: `${SITE}/returns` };

export function productLd(p: Product) {
  const fam = FAMILIES.find((f) => f.key === p.family)!;
  const images = [p.image, ...(p.gallery || [])].map(abs);
  const url = `${SITE}/shop/${p.slug}`;
  const available = p.madeToOrder || stockOf(p.slug) > 0;
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name} ${kindOf(fam.one)}`,
    description: p.detail,
    image: images,
    url,
    sku: p.slug,
    category: fam.name,
    brand: { "@type": "Brand", name: BRAND },
  };
  if (p.price) {
    ld.offers = {
      "@type": "Offer",
      url,
      price: p.price,
      priceCurrency: "EUR",
      availability: available ? (p.lead && !/ready/i.test(p.lead) ? "https://schema.org/MadeToOrder" : "https://schema.org/InStock") : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE}/#store` },
      shippingDetails: shipping,
      hasMerchantReturnPolicy: noReturns,
    };
  }
  return ld;
}

export function crumbs(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

export function itemList(name: string, products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/shop/${p.slug}`, name: p.name })),
  };
}

export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

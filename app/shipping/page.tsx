import { Page } from "@/components/Shop";
export const metadata = { title: "Shipping · Indigo & Lavender", alternates: { canonical: "/shipping" } };
export default function Shipping() {
  return (
    <Page title="Shipping">
      <p>Every piece leaves our workshop in Marrakech, wrapped by hand.</p>
      <h2>Where we ship</h2>
      <p>Anywhere in Morocco, and to Europe, the United Kingdom, North America and most other countries.</p>
      <h2>How long it takes</h2>
      <p>Pieces in stock leave within 3 working days. Our classic pouf colours are ready in a few days; the rarer colours and every pom pom blanket are made for you, which takes about 10 days. Then, in Morocco, it arrives in 2 to 4 days. Abroad, allow 5 to 10 working days with a tracked courier.</p>
      <h2>What it costs</h2>
      <p>Nothing. Shipping is free, everywhere we send. It is already in the price.</p>
      <h2>Duties and taxes</h2>
      <p>Orders sent outside Morocco may be charged import duties or taxes by your country. These are set by your customs office and paid on delivery.</p>
      <h2>Tracking</h2>
      <p>You receive a tracking link as soon as your parcel leaves Marrakech.</p>
    </Page>
  );
}

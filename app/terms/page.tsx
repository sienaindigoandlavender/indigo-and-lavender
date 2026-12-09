import { Page } from "@/components/Shop";
import { EMAIL } from "@/lib/products";
export const metadata = { title: "Terms · Indigo & Lavender" };
export default function Terms() {
  return (
    <Page title="Terms">
      <p>These terms apply to every order placed with Indigo &amp; Lavender, Marrakech, Morocco.</p>
      <h2>Orders</h2>
      <p>You order by email or WhatsApp. An order is confirmed once we have confirmed the price, delivery cost and availability in writing and received your payment.</p>
      <h2>Prices</h2>
      <p>Prices are shown in euros and include the price of the piece. Delivery, and any duties or taxes in your country, are added as described on the <a href="/shipping">Shipping</a> page.</p>
      <h2>Stock</h2>
      <p>Most pieces are made in small numbers. If a piece sells out before your order is confirmed, we tell you straight away and you pay nothing.</p>
      <h2>Returns</h2>
      <p>See the <a href="/returns">Returns</a> page. Nothing in these terms limits your rights as a consumer under the law of your country.</p>
      <h2>Photographs and text</h2>
      <p>The photographs and words on this site belong to Indigo &amp; Lavender and may not be used without our permission.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </Page>
  );
}

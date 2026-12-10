import { Page } from "@/components/Shop";
import { EMAIL } from "@/lib/products";
export const metadata = { title: "Returns · Indigo & Lavender", alternates: { canonical: "/returns" } };
export default function Returns() {
  return (
    <Page title="Returns">
      <p>Every sale is final. We do not take returns or exchanges.</p>
      <h2>Damaged or wrong</h2>
      <p>If a piece arrives damaged, or we sent the wrong one, send a photo to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> within 48 hours of delivery. We replace it or refund it in full, shipping included.</p>
      <h2>Made by hand</h2>
      <p>Every basket, blanket and towel is made by hand, so sizes, weave and colour vary a little from piece to piece and from the photographs. That is part of what you are buying, and it is not a defect.</p>
      <h2>Before you order</h2>
      <p>Ask us anything: measurements, colour, more photographs. We would rather answer ten questions than have you unsure.</p>
    </Page>
  );
}

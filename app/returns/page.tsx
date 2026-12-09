import { Page } from "@/components/Shop";
import { EMAIL } from "@/lib/products";
export const metadata = { title: "Returns · Indigo & Lavender" };
export default function Returns() {
  return (
    <Page title="Returns">
      <p>If a piece is not right for you, you can send it back within 14 days of delivery.</p>
      <h2>How to return</h2>
      <p>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your name and the piece. We reply with the return address. The piece must be unused, unwashed and in its packaging.</p>
      <h2>Refunds</h2>
      <p>We refund the price of the piece within 14 days of receiving it, by the way you paid. Return shipping is paid by you, unless the piece arrived damaged or we sent the wrong one.</p>
      <h2>Damaged or wrong</h2>
      <p>Send us a photo within 48 hours of delivery and we replace the piece or refund it in full, shipping included.</p>
      <h2>Made by hand</h2>
      <p>Every basket, blanket and towel is made by hand, so sizes, weave and colour vary a little from piece to piece and from the photographs. That is part of what you are buying, and it is not a defect.</p>
    </Page>
  );
}

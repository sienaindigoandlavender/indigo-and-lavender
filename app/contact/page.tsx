import { Page } from "@/components/Shop";
import { EMAIL, WHATSAPP } from "@/lib/products";
export const metadata = { title: "Contact · Indigo & Lavender" };
export default function Contact() {
  return (
    <Page title="Contact">
      <p>For an order, a question about a piece or a trade enquiry, write to us. We answer within a day.</p>
      <h2>Email</h2>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      <h2>WhatsApp</h2>
      <p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">Message us on WhatsApp</a></p>
    </Page>
  );
}

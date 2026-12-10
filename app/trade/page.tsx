import { Page } from "@/components/Shop";
import ContactForm from "@/components/ContactForm";

// Trade, wholesale and designers (Jacqueline, 10 Dec 2026: "Add a wholesale/trade/designer section somewhere in the
// footer"). The trade price list goes out on request, by email, never on the page; enquiries come through the contact form.
export const metadata = {
  title: "Trade · Indigo & Lavender",
  description: "For interior designers, boutiques, hotels and stylists: pom pom blankets, French market baskets, foutas, poufs and Beni Ourain rugs made to order, at trade prices.",
};

export default function Trade() {
  return (
    <Page title="Trade">
      <p>For interior designers, boutiques, hotels, restaurants and stylists. If you are dressing a room, a shop window or a whole house by the sea, we would love to hear from you.</p>
      <h2>What we offer</h2>
      <p>Our trade price list on request, for the whole collection: pom pom blankets in three sizes, French market baskets, foutas, leather poufs.</p>
      <p>White Beni Ourain rugs, knotted to the size of your room.</p>
      <p>Quantities for a project, a season or a shop, packed in Marrakech and sent anywhere in the world.</p>
      <h2>How it works</h2>
      <p>Tell us who you are, what you are working on and what you have your eye on. We send the trade price list and answer within a day.</p>
      <ContactForm about="Trade enquiry" />
    </Page>
  );
}

import { Page } from "@/components/Shop";
import { EMAIL } from "@/lib/products";
export const metadata = { title: "Privacy · Indigo & Lavender", alternates: { canonical: "/privacy" } };
export default function Privacy() {
  return (
    <Page title="Privacy">
      <p>We keep what you tell us to a minimum and use it only for your order.</p>
      <h2>What we keep</h2>
      <p>Your name, email or phone number, and delivery address, when you order or ask to hear when a piece is back.</p>
      <h2>What we do with it</h2>
      <p>We use it to answer you, send your order and give the courier your address. We never sell it or share it with anyone else.</p>
      <h2>Cookies</h2>
      <p>This site sets no advertising or tracking cookies.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete what we hold about you at any time: write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Page>
  );
}

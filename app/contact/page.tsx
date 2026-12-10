import { Page } from "@/components/Shop";
import ContactForm from "@/components/ContactForm";
import { EMAIL } from "@/lib/products";

export const metadata = { title: "Contact · Indigo & Lavender", alternates: { canonical: "https://indigoandlavender.love/contact" } };

export default function Contact({ searchParams }: { searchParams: { about?: string } }) {
  return (
    <Page title="Contact">
      <p>For an order or a question about a piece, write to us here. We answer within a day.</p>
      <p>Designers, boutiques and hotels: please apply on our <a href="/trade">trade page</a>.</p>
      <ContactForm about={searchParams.about ? String(searchParams.about).slice(0, 200) : ""} />
      <p className="mt-14 text-[14px]">Or by email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </Page>
  );
}

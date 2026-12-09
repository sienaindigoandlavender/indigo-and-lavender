import Link from "next/link";
import { Page } from "@/components/Shop";
export const metadata = { title: "Basket · Indigo & Lavender", robots: { index: false } };
export default function Basket() {
  return (
    <Page title="Your basket">
      <p>Your basket is empty.</p>
      <p className="mt-10"><Link href="/" className="!no-underline inline-block bg-ink text-white px-8 py-4 text-[13px] tracking-[0.18em] uppercase">Back to the shop</Link></p>
    </Page>
  );
}

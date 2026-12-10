import { Page } from "@/components/Shop";
import BasketView from "@/components/BasketView";
export const metadata = { title: "Basket · Indigo & Lavender", robots: { index: false } };
export default function Basket() {
  return (
    <Page title="Your basket">
      <BasketView />
    </Page>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import IIFooter from "@/components/IIFooter";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://indigoandlavender.love"),
  title: { default: "Indigo & Lavender · Baskets, blankets, towels, poufs and Beni Ourain rugs made in Morocco", template: "%s" },
  description: "French market baskets, pom pom blankets, fouta towels, Ottoman leather poufs and white Beni Ourain rugs made to order, all made by hand in Morocco.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-ink">
        {children}
        {headers().get("x-via") === "ii" ? <IIFooter /> : null}
        {/* Jacqueline's secret door (10 Nov 2026), as on riaddisiena.com: two small dots, bottom right,
            to copy the directions fast. First = No. 37, second = No. 35. */}
        {headers().get("x-via") !== "ii" && <footer className="flex justify-end gap-2 px-6 py-4 print:hidden">
          <Link href="/the-riad/directions" className="w-2.5 h-2.5 rounded-full bg-ink/20 hover:bg-ink/40 transition-colors" aria-label="Directions to No. 37" />
          <Link href="/the-douaria/directions" className="w-2.5 h-2.5 rounded-full bg-ink/20 hover:bg-ink/40 transition-colors" aria-label="Directions to No. 35" />
        </footer>}
      </body>
    </html>
  );
}

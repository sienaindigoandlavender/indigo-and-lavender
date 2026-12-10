import type { Metadata } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import PhotoGuard from "@/components/PhotoGuard";
import Analytics from "@/components/Analytics";
import { org, website, ld } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://indigoandlavender.love"),
  title: { default: "Indigo & Lavender · Mediterranean living: market baskets, pom pom blankets, fouta towels", template: "%s" },
  description: "Mediterranean living, the slow kind. French market baskets, pom pom blankets, fouta towels, leather poufs and Berber rugs for long lunches, beach days and lazy Sundays. Free shipping.",
  openGraph: { type: "website", siteName: "Indigo & Lavender", locale: "en_GB", images: [{ url: "/hero/goat-foutas.jpg", width: 1344, height: 756 }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={ld([org, website])} />
        {children}
        <PhotoGuard />
        <Analytics />
      </body>
    </html>
  );
}

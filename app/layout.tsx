import type { Metadata } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import PhotoGuard from "@/components/PhotoGuard";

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
        <PhotoGuard />
      </body>
    </html>
  );
}

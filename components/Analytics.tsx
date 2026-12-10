import Script from "next/script";

// Google Analytics 4, property "Indigo & Lavender" (Jacqueline, 10 Dec 2026). The measurement id is public by design.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-4MDB2QE2T6";

export default function Analytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}

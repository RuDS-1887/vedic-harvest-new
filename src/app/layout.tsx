import type { Metadata } from "next";
import StructuredData from "@/components/structured-data";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MotionProvider from "@/components/motion-provider";
import { BUSINESS } from "@/lib/products";


export const metadata: Metadata = {
  metadataBase: new URL("https://vedicharvest.in"),
  title: {
    default: "Vedic Harvest — A2 Gir Cow Ghee & Raw Tulsi Honey",
    template: "%s · Vedic Harvest",
  },
  description:
    "Bilona-churned A2 Gir cow ghee and raw, lab-tested Tulsi honey, made in Narsanda, Gujarat. Free delivery in Nadiad, Anand, V. V. Nagar and Vadodara.",
  openGraph: {
    title: "Vedic Harvest — A2 Gir Cow Ghee & Raw Tulsi Honey",
    description:
      "Bilona-churned A2 Gir cow ghee and raw, lab-tested Tulsi honey, made in Narsanda, Gujarat.",
    type: "website",
    locale: "en_IN",
  },
  other: { "theme-color": "#FAF5EA" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS.legalName,
    url: "https://vedicharvest.in",
    email: BUSINESS.email,
    telephone: BUSINESS.phone,
    slogan: BUSINESS.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Narsanda",
      addressRegion: "Gujarat",
      postalCode: "387345",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/fraunces-wght.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hanken-wght.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-[var(--color-paper)]"
        >
          Skip to content
        </a>
        <StructuredData data={jsonLd} />
        <MotionProvider />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

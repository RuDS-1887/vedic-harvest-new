import type { Metadata } from "next";
import {
  Yatra_One,
  Tillana,
  Anek_Devanagari,
  Anek_Latin,
  Anek_Gujarati,
  Farsan,
  Fraunces,
} from "next/font/google";
import StructuredData from "@/components/structured-data";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MotionProvider from "@/components/motion-provider";
import { BUSINESS } from "@/lib/products";

// ------- Devanagari + Gujarati faces --------------------------------
// All OFL, self-hosted by next/font. The Latin subset is loaded with
// each so English text inside a Devanagari/Gujarati element still looks
// typographically consistent.
const yatraOne = Yatra_One({
  weight: "400",
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-yatra",
});

const tillana = Tillana({
  weight: ["400", "600", "700"],
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-tillana",
});

// Body / UI face for Devanagari.
const anekDeva = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  variable: "--font-anek-deva",
  axes: ["wdth"],
});

// Latin companion for Anek — used for nav, buttons and condensed UI labels.
const anekLatin = Anek_Latin({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anek",
  axes: ["wdth"],
});

const anekGujarati = Anek_Gujarati({
  subsets: ["gujarati", "latin"],
  display: "swap",
  variable: "--font-anek-guj",
});

const farsan = Farsan({
  weight: "400",
  subsets: ["gujarati", "latin"],
  display: "swap",
  variable: "--font-farsan",
});

// True italic for the hero's second headline line. The self-hosted
// Fraunces in globals.css carries only the roman axis, so without this
// the browser would synthesise the slant and lose the italic letterforms.
const frauncesItalic = Fraunces({
  weight: "variable",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces-italic",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vedicharvest.in"),
  title: {
    default: "Vedic Harvest — A2 Gir Cow Ghee & Raw Tulsi Honey",
    template: "%s · Vedic Harvest",
  },
  description:
    "Bilona-churned A2 Gir cow ghee and raw, lab-tested Tulsi honey, made in Narsanda, Gujarat.",
  openGraph: {
    title: "Vedic Harvest — A2 Gir Cow Ghee & Raw Tulsi Honey",
    description:
      "Bilona-churned A2 Gir cow ghee and raw, lab-tested Tulsi honey, made in Narsanda, Gujarat.",
    type: "website",
    locale: "en_IN",
  },
  other: { "theme-color": "#FAF5EA" },
};

const fontVars = [
  yatraOne.variable,
  tillana.variable,
  anekDeva.variable,
  anekLatin.variable,
  anekGujarati.variable,
  farsan.variable,
  frauncesItalic.variable,
].join(" ");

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
    <html lang="en-IN" suppressHydrationWarning className={fontVars}>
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

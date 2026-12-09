import type { Metadata, Viewport } from "next";
import { Inter, Homemade_Apple } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Reveals from "@/components/Reveals";
import Preloader from "@/components/Preloader";
import CompareSwitch from "@/components/CompareSwitch";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Magneta (brandbook display face), bundled so it also loads under a base path.
const magneta = localFont({
  src: "../fonts/Magneta-Medium.ttf",
  weight: "500",
  style: "normal",
  variable: "--font-magneta",
  display: "swap",
});

// Set on the GitHub Pages build: share images resolve there, and the preview stays out of search.
const PREVIEW_URL = process.env.NEXT_PUBLIC_SITE_URL;

const hand = Homemade_Apple({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PREVIEW_URL || "https://laivasanjose.betasman.com"),
  ...(PREVIEW_URL && { robots: { index: false, follow: false } }),
  title: {
    default: "LAIVA San José · Boutique hotel in the heart of San José del Cabo",
    template: "%s · LAIVA San José",
  },
  description:
    "A pink oasis of architecture, desert gardens and rooftop views in the historic centre of San José del Cabo. Nine rooms and suites named after Baja’s native plants, steps from the Art District.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "LAIVA San José by Tasman",
    locale: "en_US",
    url: "/",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "The rose-plaster façade of LAIVA San José" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f1e9d4",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "LAIVA San José by Tasman",
  url: "https://laivasanjose.betasman.com",
  email: "laivasanjose@betasman.com",
  telephone: "+52 624 689 0258",
  image: "https://laivasanjose.betasman.com/og/home.jpg",
  numberOfRooms: 9,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Manuel Doblado 10, Centro",
    addressLocality: "San José del Cabo",
    addressRegion: "B.C.S.",
    postalCode: "23400",
    addressCountry: "MX",
  },
  amenityFeature: ["Rooftop pool", "Restaurant", "Bar", "Coffee bar", "Central patio"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${hand.variable} ${magneta.variable}`} suppressHydrationWarning>
      <head>
        <script
          // mark JS early so reveal states never flash
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('laiva-seen'))document.documentElement.classList.add('seen')}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        {children}
        <Reveals />
        <CompareSwitch />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

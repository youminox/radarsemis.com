import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import RadarSemisChatWidget from "@/components/RadarSemisChatWidget";
import { JsonLd } from "@/components/Breadcrumbs";
import {
  SITE_NAME,
  SITE_URL,
  organizationLd,
  personLd,
} from "@/lib/content";

const outfit = localFont({
  src: "../fonts/Outfit-Variable-latin.woff2",
  variable: "--font-outfit",
  display: "swap",
  weight: "400 800",
});

const inter = localFont({
  src: "../fonts/Inter-Variable-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "RadarSemis.com · Noticias de Semiconductores, Estadística Bursátil y Hardware IA",
    template: "%s | RadarSemis.com",
  },
  description:
    "Diario financiero de empresas de semiconductores (NVIDIA, TSMC, ASML, AMD, Broadcom, Micron), estadística histórica semanal y mensual de Dow Jones, Nasdaq y SOX, y guías de hardware IA y setups de trading en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              organizationLd,
              personLd,
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                publisher: { "@id": `${SITE_URL}/#org` },
                inLanguage: "es",
              },
            ],
          }}
        />
        <SmoothScroll />
        {children}
        <RadarSemisChatWidget />
      </body>
    </html>
  );
}

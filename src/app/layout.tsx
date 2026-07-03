import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://savore-restaurant.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Savoré — A Culinary Experience Beyond Expectations",
    template: "%s | Savoré",
  },
  description:
    "Savoré is a two-Michelin-star fine dining restaurant offering a modern tasting menu, curated wine pairings, and an intimate dining room in the heart of New York.",
  keywords: ["fine dining", "Michelin star restaurant", "tasting menu", "luxury restaurant New York", "Savoré"],
  authors: [{ name: "Savoré" }],
  openGraph: {
    title: "Savoré — A Culinary Experience Beyond Expectations",
    description:
      "A two-Michelin-star tasting menu experience. Reserve your table at Savoré.",
    url: siteUrl,
    siteName: "Savoré",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Savoré fine dining" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savoré — A Culinary Experience Beyond Expectations",
    description: "A two-Michelin-star tasting menu experience in New York.",
    images: ["/images/og-cover.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icons/favicon.ico" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Savoré",
  description: "A two-Michelin-star fine dining restaurant offering a modern tasting menu.",
  servesCuisine: "Contemporary French",
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "412 Hudson Terrace",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10014",
    addressCountry: "US",
  },
  telephone: "+1-212-555-0198",
  acceptsReservations: "True",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink text-cream">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

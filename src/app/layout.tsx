import type { Metadata } from "next";
import "./globals.css";
import { dmSerifDisplay, openSans, signatie } from "@/app/fonts";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bijouxcelestia.com";

export const metadata: Metadata = {
  title: "Celestia — Bijoux Argent 925 & Moissanite · Joaillerie Algérie",
  description:
    "Bagues et colliers artisanaux en argent 925 et pierres fines. Sur-mesure en 2 semaines. Livraison 58 wilayas. Celestia Bijoux Algérie.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
    // Indique à Google les deux langues disponibles sur ce même site
    languages: {
      "fr-DZ": "/",
      "ar-DZ": "/",
    },
  },
  openGraph: {
    title: "Celestia — Bijoux Argent 925 & Moissanite · Joaillerie Algérie",
    description:
      "Bagues et colliers artisanaux en argent 925 et pierres fines. Sur-mesure en 2 semaines. Livraison 58 wilayas. Celestia Bijoux Algérie.",
    url: siteUrl,
    siteName: "Celestia Bijoux",
    locale: "fr_DZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Celestia — Bijoux Argent 925 & Moissanite · Joaillerie Algérie",
    description:
      "Bagues et colliers artisanaux en argent 925 et pierres fines. Sur-mesure en 2 semaines. Livraison 58 wilayas. Celestia Bijoux Algérie.",
  },
};

// JSON-LD — Structure de données enrichies pour Google (rich snippets)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Celestia Bijoux",
  alternateName: ["Celestia", "سيليستيا مجوهرات"],
  url: siteUrl,
  description:
    "Marque algérienne de haute joaillerie artisanale. Bagues, colliers et créations sur-mesure en argent 925 et moissanite. Livraison dans les 58 wilayas.",
  foundingDate: "2024",
  areaServed: {
    "@type": "Country",
    name: "Algeria",
    sameAs: "https://www.wikidata.org/wiki/Q262",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "DZ",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["French", "Arabic"],
    },
  ],
  sameAs: [
    "https://www.instagram.com/bijoux.celestia/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr-DZ"
      className={`${dmSerifDisplay.variable} ${openSans.variable} ${signatie.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD — lu par Google, Bing, et les assistants IA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]"
        suppressHydrationWarning
      >
        <SmoothScroll />
        <LanguageProvider>
          <ThemeProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

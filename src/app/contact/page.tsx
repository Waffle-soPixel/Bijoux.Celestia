import type { Metadata } from "next";
import React from "react";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact & Service Client | Celestia Bijoux Algérie",
  description:
    "Contactez la maison de joaillerie en ligne Celestia Bijoux. Support client direct via WhatsApp (0557 32 66 58 / 0541 78 96 99) et Instagram. Siège à Alger Centre (Q382+HW) et créations façonnées avec notre atelier partenaire.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Support Client — Celestia Bijoux Algérie",
    description:
      "Écrivez à notre équipe pour toute question, suivi de commande ou projet sur-mesure. WhatsApp direct et ancrage à Alger Centre.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/celestia-haute-joaillerie-univers-bijoux.webp",
        width: 1200,
        height: 630,
        alt: "Contact Celestia Bijoux Algérie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Support — Celestia Bijoux",
    description: "Contactez notre équipe joaillière en Algérie via WhatsApp et Instagram.",
    images: ["/celestia-haute-joaillerie-univers-bijoux.webp"],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contactez Celestia Bijoux",
        description:
          "Service client et assistance joaillière de la maison Celestia Bijoux en Algérie.",
        url: "https://bijouxcelestia.com/contact",
      },
      {
        "@type": "JewelryStore",
        name: "Celestia Bijoux",
        image: "https://bijouxcelestia.com/celestia-haute-joaillerie-univers-bijoux.webp",
        telephone: ["+213557326658", "+213541789699"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Q382+HW Alger Centre",
          addressLocality: "Alger",
          addressRegion: "Alger",
          addressCountry: "DZ",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 36.7725,
          longitude: 3.0588,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        sameAs: ["https://www.instagram.com/bijoux.celestia/"],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactContent />
    </>
  );
}

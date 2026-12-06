import type { Metadata } from "next";
import React from "react";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact & Service Client | Bijoux Celestia Algérie",
  description:
    "Contactez la maison de joaillerie en ligne Bijoux Celestia. Support client direct via WhatsApp (0557 32 66 58 / 0541 78 96 99) et Instagram. Livraison 58 wilayas et créations façonnées avec notre atelier partenaire.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Support Client — Bijoux Celestia Algérie",
    description:
      "Écrivez à notre équipe pour toute question, suivi de commande ou projet sur-mesure. Support WhatsApp direct et livraison 58 wilayas.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/celestia-haute-joaillerie-univers-bijoux.webp",
        width: 1200,
        height: 630,
        alt: "Contact Bijoux Celestia Algérie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Support — Bijoux Celestia",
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
        name: "Contactez Bijoux Celestia",
        description:
          "Service client et assistance joaillière de la maison Bijoux Celestia en Algérie.",
        url: "https://bijouxcelestia.com/contact",
      },
      {
        "@type": "JewelryStore",
        name: "Bijoux Celestia",
        image: "https://bijouxcelestia.com/celestia-haute-joaillerie-univers-bijoux.webp",
        telephone: ["+213557326658", "+213541789699"],
        areaServed: {
          "@type": "Country",
          name: "Algeria",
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

import type { Metadata } from "next";
import React from "react";
import SavoirFaireContent from "@/components/savoir-faire/SavoirFaireContent";

export const metadata: Metadata = {
  title: "Notre Savoir-Faire & Travail d'Atelier | Bijoux Celestia",
  description:
    "Découvrez le savoir-faire joaillier Celestia : sélection rigoureuse de moissanite VVS1 certifiée GRA, travail de l'Argent 925 rhodié et confection avec notre atelier partenaire.",
  alternates: { canonical: "/savoir-faire" },
  openGraph: {
    title: "Notre Savoir-Faire Joaillier — Bijoux Celestia",
    description:
      "Façonnage manuel en argent 925 rhodié, sertissage de moissanite d'exception et créations sur-mesure réalisées avec notre atelier partenaire.",
    url: "/savoir-faire",
    type: "website",
    images: [
      {
        url: "/atelier-artisan-bijoux-argent-925.webp",
        width: 1200,
        height: 630,
        alt: "Atelier d'orfèvrerie partenaire Bijoux Celestia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notre Savoir-Faire Joaillier — Bijoux Celestia",
    description:
      "L'artisanat joaillier d'exception : argent 925 rhodié et moissanite taillée à la main.",
    images: ["/atelier-artisan-bijoux-argent-925.webp"],
  },
};

export default function SavoirFairePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "Notre Savoir-Faire Joaillier — Bijoux Celestia",
        description:
          "L'artisanat joaillier d'exception : fabrication manuelle en argent 925 massif rhodié et sertissage de moissanite certifiée.",
        publisher: {
          "@type": "JewelryStore",
          name: "Bijoux Celestia",
          url: "https://bijouxcelestia.com",
          image: "https://bijouxcelestia.com/atelier-artisan-bijoux-argent-925.webp",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Pourquoi l'argent 925 rhodié ne noircit-il pas ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "L'argent 925 rhodié reçoit un bain électrolytique de rhodium, un métal rare et précieux de la famille du platine. Ce plaquage protège l'argent contre l'oxydation naturelle causée par l'air et l'humidité, lui confère un éclat miroir inaltérable et garantit une finition hypoallergénique.",
            },
          },
          {
            "@type": "Question",
            name: "Quelle est la différence entre la moissanite et le diamant ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La moissanite possède une dureté de 9,25 sur l'échelle de Mohs (très proche des 10 du diamant) et un indice de réfraction de 2,65 supérieur à celui du diamant naturel (2,42), ce qui lui donne un éclat et des feux de lumière encore plus intenses, tout en étant éthique et certifiée GRA.",
            },
          },
          {
            "@type": "Question",
            name: "Comment sont serties les pierres chez Celestia ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Chez Celestia, chaque pierre est sertie à la main par les artisans de notre atelier partenaire à l'aide d'échoppes sous loupe binoculaire. L'artisan rabat individuellement chaque griffe en argent sur la gemme sans aucune colle industrielle pour garantir un maintien à vie.",
            },
          },
          {
            "@type": "Question",
            name: "Quel est le délai de confection pour une bague sur-mesure ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Nos créations sur-mesure (tailles du 48 au 62, demi-tailles ou gravures personnalisées) sont confectionnées à la main par notre atelier partenaire en un délai moyen de 10 à 14 jours ouvrés avant expédition sécurisée.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SavoirFaireContent />
    </>
  );
}

import type { Metadata } from "next";
import React from "react";
import LivraisonContent from "@/components/livraison/LivraisonContent";

export const metadata: Metadata = {
  title: "Livraison 58 Wilayas & Paiement à la Réception (Anderson) | Bijoux Celestia",
  description:
    "Livraison sécurisée dans les 58 wilayas d'Algérie avec notre partenaire Anderson Logistique. Paiement main à la main en espèces à la réception. Consultez les tarifs à domicile et bureau.",
  alternates: { canonical: "/livraison" },
  openGraph: {
    title: "Livraison 58 Wilayas & Paiement en Main Propre — Bijoux Celestia",
    description:
      "Expédition sécurisée par Anderson Logistique dans les 58 wilayas d'Algérie. Paiement à la livraison sans avance. Tarifs et délais officiels.",
    url: "/livraison",
    type: "website",
    images: [
      {
        url: "/ecrin-coffret-bijoux-celestia.webp",
        width: 1200,
        height: 630,
        alt: "Expédition et livraison bijoux Celestia Algérie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Livraison 58 Wilayas — Bijoux Celestia Algérie",
    description: "Paiement en main propre à la livraison avec Anderson Logistique.",
    images: ["/ecrin-coffret-bijoux-celestia.webp"],
  },
};

export default function LivraisonPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Livraison 58 Wilayas & Paiement à la Réception — Bijoux Celestia",
        description:
          "Modalités de livraison et grille tarifaire officielle du transporteur Anderson Logistique pour les 58 wilayas d'Algérie.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Comment se déroule le paiement de ma commande chez Celestia ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Le paiement s'effectue exclusivement en espèces en main propre (main à la main) directement auprès du livreur Anderson au moment où vous recevez votre colis à domicile ou au bureau.",
            },
          },
          {
            "@type": "Question",
            name: "Quel est le transporteur utilisé pour la livraison en Algérie ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Toutes nos expéditions sont prises en charge par notre partenaire officiel Anderson Logistique, assurant un suivi et une couverture complète des 58 wilayas.",
            },
          },
          {
            "@type": "Question",
            name: "Quelle est la différence entre la livraison à domicile et en bureau (Stop-Desk) ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La livraison à domicile vous est remise directement à votre adresse après contact téléphonique du livreur. La livraison en bureau (Stop-Desk) vous permet de récupérer votre colis vous-même à l'agence Anderson de votre wilaya avec un tarif d'expédition plus avantageux.",
            },
          },
          {
            "@type": "Question",
            name: "Quels sont les délais de livraison pour Alger, Oran et les autres wilayas ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Les délais moyens sont de 24h à 48h (J/J+1) pour le Centre et le Nord (Alger, Blida, Boumerdès, Oran, Constantine, Sétif...), de 48h à 72h (J+2 à J+3) pour les Hauts Plateaux et le Sud proche, et de 4 à 5 jours pour le Grand Sud.",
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
      <LivraisonContent />
    </>
  );
}

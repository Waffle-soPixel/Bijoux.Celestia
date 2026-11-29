import type { Metadata } from "next";
import SurMesureContent from "@/components/sur-mesure/SurMesureContent";

export const metadata: Metadata = {
  title: "Bijoux Sur-Mesure en Argent 925 | Celestia Algérie",
  description:
    "Créez votre bijou unique sur-mesure en argent 925 avec Celestia. Choisissez votre modèle, précisez vos préférences — notre atelier partenaire façonne votre pièce et la livre dans les 58 wilayas.",
  alternates: { canonical: "/sur-mesure" },
  openGraph: {
    title: "Bijoux Sur-Mesure en Argent 925 — Celestia Bijoux Algérie",
    description:
      "Votre bijou unique en argent 925 façonné sur commande, livré partout en Algérie. Paiement à la réception.",
    url: "/sur-mesure",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bijoux Sur-Mesure — Celestia",
    description: "Votre bijou unique en argent 925, façonné sur commande et livré partout en Algérie.",
  },
};

/* ── JSON-LD : Service + FAQPage ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Bijoux Sur-Mesure en Argent 925 — Celestia",
      description:
        "Service de création de bijoux personnalisés sur-mesure en argent 925 certifié. Bagues, colliers, bracelets façonnés par notre atelier partenaire selon vos préférences, livrés dans les 58 wilayas algériennes.",
      provider: {
        "@type": "Organization",
        name: "Celestia Bijoux",
        url: "https://bijouxcelestia.com",
      },
      areaServed: { "@type": "Country", name: "Algeria" },
      serviceType: "Joaillerie personnalisée sur-mesure",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Quel est le délai de réalisation d'un bijou sur-mesure chez Celestia ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le délai varie selon le modèle choisi et la disponibilité des pierres. Nous vous communiquons un délai précis dès confirmation de votre commande.",
          },
        },
        {
          "@type": "Question",
          name: "Peut-on modifier un bijou existant de la collection Celestia ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui, vous pouvez choisir un modèle de notre collection et demander des modifications : changement de pierre, taille personnalisée, finitions différentes.",
          },
        },
        {
          "@type": "Question",
          name: "Comment passer une commande sur-mesure chez Celestia ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choisissez votre modèle, précisez votre taille et vos préférences, puis contactez-nous via WhatsApp (0557 32 66 58) ou Instagram DM (@bijoux.celestia). Notre équipe confirme votre commande et les délais.",
          },
        },
        {
          "@type": "Question",
          name: "Le bijou sur-mesure est-il livré partout en Algérie ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui, nous livrons dans les 58 wilayas via Anderson Logistique. Le paiement s'effectue en espèces à la réception du colis.",
          },
        },
      ],
    },
  ],
};

export default function SurMesurePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SurMesureContent />
    </>
  );
}

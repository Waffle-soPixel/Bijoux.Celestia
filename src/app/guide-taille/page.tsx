import type { Metadata } from "next";
import React from "react";
import GuideTailleContent from "@/components/guide-taille/GuideTailleContent";

export const metadata: Metadata = {
  title: "Guide des Tailles de Bagues & Astuces de Mesure | Bijoux Celestia",
  description:
    "Comment mesurer votre taille de bague chez vous ? 3 astuces simples sans baguier, tableau officiel de correspondance d'atelier (48 à 62 en mm) et confection sur-mesure à Alger.",
  alternates: { canonical: "/guide-taille" },
  openGraph: {
    title: "Guide des Tailles de Bagues — Bijoux Celestia",
    description:
      "3 astuces simples pour mesurer votre doigt et trouver votre taille de bague idéale (48 à 62). Façonnage sur-mesure en atelier.",
    url: "/guide-taille",
    type: "website",
    images: [
      {
        url: "/celestia-haute-joaillerie-univers-bijoux.webp",
        width: 1200,
        height: 630,
        alt: "Guide des tailles bague Bijoux Celestia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guide des Tailles de Bagues — Bijoux Celestia",
    description: "Comment mesurer facilement votre tour de doigt pour votre bague Celestia.",
    images: ["/celestia-haute-joaillerie-univers-bijoux.webp"],
  },
};

export default function GuideTaillePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        name: "Comment mesurer sa taille de bague sans baguier à la maison",
        description:
          "Méthodes pas-à-pas pour connaître sa taille de bague exacte en millimètres avec une règle ou une bandelette de papier.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Mesurer le diamètre intérieur d'une bague existante",
            text: "Posez une bague à plat sur une règle millimétrée. Mesurez la largeur intérieure vide au centre du cercle sans compter les bords en métal (16,5 mm intérieur = taille 52).",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Mesurer la circonférence du doigt avec une bandelette",
            text: "Enroulez une bandelette de papier de 1 cm autour de la phalange centrale, marquez le point de croisement au stylo et mesurez la distance dépliée en millimètres (54 mm = taille 54).",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Vérifier la correspondance d'atelier",
            text: "Consultez le tableau des tailles Celestia de 48 à 62 pour choisir votre taille ou demandez une demi-taille personnalisée à l'artisan.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Comment savoir sa taille de bague sans baguier ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pour trouver votre taille de bague sans baguier, mesurez le diamètre intérieur d'une bague existante à l'aide d'une règle millimétrée (16,5 mm = taille 52), ou enroulez une bandelette de papier autour de votre articulation pour relever le tour de doigt en millimètres (54 mm = taille 54).",
            },
          },
          {
            "@type": "Question",
            name: "Que faire si je suis entre deux tailles de bague ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Si vous hésitez entre deux tailles, choisissez toujours la taille supérieure. Les doigts ont tendance à gonfler légèrement avec la chaleur, l'effort ou en fin de journée. De plus, l'atelier Celestia propose des demi-tailles sur simple demande.",
            },
          },
          {
            "@type": "Question",
            name: "Comment mesurer discrètement la taille de bague pour un cadeau ou une surprise ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Empruntez une bague portée au doigt souhaité, tracez le cercle intérieur au crayon fin sur du papier, ou posez la bague à plat sur une règle graduée et prenez une photo nette à envoyer directement à l'atelier joaillier pour validation.",
            },
          },
          {
            "@type": "Question",
            name: "À quel diamètre correspond la taille de bague 52 ou 54 ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La taille 52 correspond à un diamètre intérieur de 16,5 mm (circonférence de 52 mm). La taille 54 correspond à un diamètre intérieur de 17,2 mm (circonférence de 54 mm).",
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
      <GuideTailleContent />
    </>
  );
}

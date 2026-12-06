import React from "react";
import Image from "next/image";
import styles from "@/StylePages/socialGallery.module.css";

/**
 * Constante centrale configurable pour vos 4 réseaux sociaux
 * Modifiez les URLs et poignées à tout moment ici
 */
export const SOCIAL_NETWORKS = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@bijoux.celestia",
    url: "https://www.instagram.com/bijoux.celestia/",
    image: "/inspiration-collection-citrine-lumineuse.webp",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Bijoux Celestia",
    url: "https://www.facebook.com/profile.php?id=61585408153084",
    image: "/inspiration-nature-eclat-floral.webp",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    handle: "Bijoux Celestia",
    url: "https://www.pinterest.com/Bijouxcelestiadz/",
    image: "/ecrin-coffret-bijoux-celestia.webp",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@bijouxcelestia.dz",
    url: "https://www.tiktok.com/@bijouxcelestia.dz/",
    image: "/inspiration-collection-pierres-fines.webp",
  },
];

/**
 * Section 7 — Galerie Réseaux Sociaux
 * Emplacement stratégique : Juste avant le Footer (dernière section de la page d'accueil)
 * Rendu visuel fidèle : 4 visuels aux coins arrondis, titre discret et épuré
 */
export default function SocialGallerySection() {
  return (
    <section aria-label="Rejoignez notre univers sur les réseaux sociaux" className={styles.section}>
      <div className={styles.container}>

        {/* ─── Titre éditorial centré (comme sur l'image) ─── */}
        <div className={styles.header}>
          <h2 className={styles.title}>SUIVEZ BIJOUX CELESTIA SUR LES RÉSEAUX</h2>
          <p className={styles.subtitle}>@bijoux.celestia · L’artisanat d’art au quotidien</p>
        </div>

        {/* ─── Grille des 4 cartes visuelles arrondies ─── */}
        <div className={styles.grid}>
          {SOCIAL_NETWORKS.map((network) => (
            <a
              key={network.id}
              href={network.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              aria-label={`Rejoindre Celestia sur ${network.name}`}
            >
              <Image
                src={network.image}
                alt={`Celestia sur ${network.name}`}
                fill
                sizes="(max-width: 480px) 50vw, (max-width: 900px) 50vw, 25vw"
                className={styles.image}
              />
              <div className={styles.overlay}>
                <p className={styles.networkName}>{network.name}</p>
                <p className={styles.handle}>{network.handle}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}


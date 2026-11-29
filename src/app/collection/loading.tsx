import React from "react";
import styles from "@/StylePages/skeleton.module.css";

export default function CollectionLoading() {
  return (
    <div className={styles.collectionPage} aria-busy="true" aria-label="Chargement de la collection">
      {/* ─── Bannière Skeleton Pleine Largeur ─── */}
      <div className={styles.collectionBanner}>
        <div className={styles.bannerContent}>
          <div className={`${styles.bannerTitlePlaceholder} ${styles.shimmer}`} />
          <div className={`${styles.bannerDescPlaceholder} ${styles.shimmer}`} />
        </div>
      </div>

      <div className={styles.container}>
        {/* ─── Barre de filtres Skeleton ─── */}
        <div className={styles.filtersBar}>
          <div className={styles.filtersLeft}>
            <div className={`${styles.filterPill} ${styles.shimmer}`} />
            <div className={`${styles.filterPill} ${styles.shimmer}`} />
            <div className={`${styles.filterPill} ${styles.shimmer}`} />
            <div className={`${styles.filterPill} ${styles.shimmer}`} />
          </div>
          <div className={`${styles.filterCount} ${styles.shimmer}`} />
        </div>

        {/* ─── Grille 4 colonnes de cartes bijoux (8 cartes) ─── */}
        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className={styles.card}>
              <div className={`${styles.cardImageWrapper} ${styles.shimmer}`} />
              <div className={styles.cardContent}>
                <div className={`${styles.cardLineTitle} ${styles.shimmer}`} />
                <div className={`${styles.cardLineSub} ${styles.shimmer}`} />
                <div className={`${styles.cardLinePrice} ${styles.shimmer}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

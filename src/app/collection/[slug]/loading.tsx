import React from "react";
import styles from "@/StylePages/skeleton.module.css";

export default function ProductDetailLoading() {
  return (
    <div className={styles.productPage} aria-busy="true" aria-label="Chargement du bijou">
      <div className={styles.productContainer}>
        {/* Fil d'ariane placeholder */}
        <div className={`${styles.breadcrumbSkeleton} ${styles.shimmer}`} />

        <div className={styles.productGrid}>
          {/* Colonne gauche : Galerie photos */}
          <div className={styles.gallerySkeleton}>
            <div className={`${styles.mainImageSkeleton} ${styles.shimmer}`} />
            <div className={styles.thumbnailsRow}>
              <div className={`${styles.thumbnailSkeleton} ${styles.shimmer}`} />
              <div className={`${styles.thumbnailSkeleton} ${styles.shimmer}`} />
              <div className={`${styles.thumbnailSkeleton} ${styles.shimmer}`} />
            </div>
          </div>

          {/* Colonne droite : Détails produit */}
          <div className={styles.productDetailsSkeleton}>
            <div className={`${styles.productCategoryTag} ${styles.shimmer}`} />
            <div className={`${styles.productTitleSkeleton} ${styles.shimmer}`} />
            <div className={`${styles.productPriceSkeleton} ${styles.shimmer}`} />

            <div className={styles.productSeparator} />

            <div className={`${styles.productOptionLabel} ${styles.shimmer}`} />
            <div className={`${styles.productSizeSelector} ${styles.shimmer}`} />

            <div className={`${styles.productButtonSkeleton} ${styles.shimmer}`} />
            <div className={`${styles.productButtonSkeleton} ${styles.shimmer}`} style={{ opacity: 0.85 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

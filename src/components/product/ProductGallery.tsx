"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "@/StylePages/productDetail.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  imageAlts?: string[];
}

export default function ProductGallery({ images, productName, imageAlts }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const validImages = images.length > 0 ? images : ["/bague-argent-925-moissanite-celestia.webp"];
  const currentImage = validImages[activeIndex] || validImages[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={styles.gallerySection}>
      {/* Affichage Principal */}
      <div className={styles.mainImageWrapper}>
        <Image
          src={currentImage}
          alt={imageAlts?.[activeIndex] || `${productName} — Vue ${activeIndex + 1} | Bijoux Celestia`}
          fill
          priority
          sizes="(max-width: 960px) 100vw, 55vw"
          className={styles.mainImage}
        />

        {/* Flèches de navigation (si plus d'une photo) */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Image précédente"
              className={`${styles.galleryNavBtn} ${styles.galleryNavPrev}`}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Image suivante"
              className={`${styles.galleryNavBtn} ${styles.galleryNavNext}`}
            >
              <ChevronRight size={20} />
            </button>
            <div className={styles.imageCounter}>
              {activeIndex + 1} / {validImages.length}
            </div>
          </>
        )}
      </div>

      {/* Rangée de Miniatures (Thumbnails) */}
      {validImages.length > 1 && (
        <div className={styles.thumbnailsRow}>
          {validImages.map((imgSrc, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Voir image ${idx + 1}`}
              className={`${styles.thumbnailBtn} ${
                activeIndex === idx ? styles.thumbnailBtnActive : ""
              }`}
            >
              <Image
                src={imgSrc}
                alt={imageAlts?.[idx] || `${productName} miniature ${idx + 1} | Bijoux Celestia`}
                fill
                sizes="72px"
                className={styles.thumbnailImg}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


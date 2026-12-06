"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "@/StylePages/home.module.css";

export default function HeroSection() {
  const bannerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateHeroScroll = () => {
      const y = window.scrollY;
      const expandProgress = Math.min(Math.max(y / 340, 0), 1);
      const currentFactor = 1 - expandProgress;
      const currentRadius = (1 - expandProgress) * 28;

      if (bannerRef.current) {
        bannerRef.current.style.setProperty("--expand-factor", String(currentFactor));
        bannerRef.current.style.setProperty("--current-radius", `${currentRadius}px`);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeroScroll);
        ticking = true;
      }
    };

    updateHeroScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section aria-label="Collection Haute Joaillerie Celestia" className={styles.heroSection}>
      {/* Titre SEO accessible */}
      <h1 className={styles.srOnly}>
        Bijoux Celestia — Haute Joaillerie Argent 925 & Moissanite en Algérie
      </h1>

      {/* Espace d'accueil du logo Hero (qui se déplace au scroll) */}
      <div className={styles.heroLogoSpacer} />

      {/* ─── Bannière Visuelle de Collection (S'élargit à 100% au scroll) ─── */}
      <div
        ref={bannerRef}
        className={styles.bannerWrapper}
        style={
          {
            "--expand-factor": "1",
            "--current-radius": "28px",
          } as React.CSSProperties
        }
      >
        <div className={styles.bannerCard}>
          <Image
            src="/celestia-haute-joaillerie-univers-bijoux.webp"
            alt="Univers joaillerie et élégance Celestia — bagues et créations en argent 925"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.bannerOverlay} />
        </div>
      </div>
    </section>
  );
}

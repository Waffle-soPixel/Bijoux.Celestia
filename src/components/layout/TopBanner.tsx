"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/StylePages/topBanner.module.css";

export default function TopBanner() {
  const { t } = useLanguage();

  return (
    <aside aria-label="Annonce boutique" className={styles.banner}>
      <span className={styles.text}>{t.topBanner}</span>
    </aside>
  );
}

// Server Component pur — pas de "use client"
// Le texte FR est dans le HTML initial → indexé par Google dès le crawl
// Le texte AR est aussi dans le HTML → Google peut l'indexer aussi
// La bascule FR↔AR se fait entièrement via CSS (dir="rtl" sur <html>)
// Zéro JS requis pour ce composant.

import styles from "@/StylePages/home.module.css";

export default function BrandManifesto() {
  return (
    <section aria-label="Manifesto Bijoux Celestia" className={styles.manifestoSection}>
      <div className={styles.manifestoContainer}>

        {/* ── Version Française : toujours dans le HTML, indexée par Google ── */}
        <p className={`${styles.manifestoText} ${styles.manifestoFr}`}>
          <strong className={styles.manifestoBold}>
            Bienvenue dans une nouvelle dimension joaillière.
          </strong>
          <span className={styles.manifestoRegular}>
            Celestia allie design méticuleux, artisanat d&apos;exception et métaux
            précieux pour élever votre style et éveiller vos sens.
          </span>
        </p>

        {/* ── Version Arabe : dans le HTML, visible en RTL via CSS ── */}
        <p className={`${styles.manifestoText} ${styles.manifestoAr}`} lang="ar">
          <strong className={styles.manifestoBold}>
            مرحباً بكم في بُعد جديد للصياغة الراقية.
          </strong>
          <span className={styles.manifestoRegular}>
            تجمع سيليستيا بين التصميم المتقن، الحرفية الاستثنائية والمعادن
            الثمينة لترتقي بأناقتكِ وتوقظ حواسكِ.
          </span>
        </p>

      </div>
    </section>
  );
}


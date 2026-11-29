import React from "react";
import styles from "@/StylePages/trust.module.css";

/**
 * Section 5 — Réassurance & Engagements Celestia
 * Server Component pur : Zéro JS, SEO total FR/AR dans le HTML
 * Adapté Algérie : DZD, Argent 925 & Moissanite, 58 Wilayas, Paiement à la livraison
 */
export default function TrustSection() {
  return (
    <section aria-label="Engagements et réassurance Celestia" className={styles.section}>
      <div className={styles.container}>

        {/* ── Version Française (par défaut) ── */}
        <div className={styles.contentFr}>
          <h2 className={styles.title}>L’esprit tranquille, tout simplement.</h2>
          <div className={styles.grid}>
            {/* Carte 1 : Matières */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Matières choisies</h3>
              <p className={styles.cardText}>
                Argent 925 certifié, moissanite d’exception et pierres fines uniquement.
              </p>
            </div>

            {/* Carte 2 : Livraison */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Livraison soignée</h3>
              <p className={styles.cardText}>
                Expédition sécurisée vers les 58 wilayas, protégée dans un écrin de protection.
              </p>
            </div>

            {/* Carte 3 : Paiement */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Paiement à la livraison</h3>
              <p className={styles.cardText}>
                Réglez en toute sérénité en dinars (DZD) à la réception de votre commande.
              </p>
            </div>

            {/* Carte 4 : Authenticité / Contrôle */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Contrôle & Authenticité</h3>
              <p className={styles.cardText}>
                Chaque création est vérifiée et polie à la main dans notre atelier avant envoi.
              </p>
            </div>
          </div>
        </div>

        {/* ── Version Arabe (activée via [dir="rtl"]) ── */}
        <div className={styles.contentAr} lang="ar">
          <h2 className={styles.title}>راحة بال تامة، بكل بساطة.</h2>
          <div className={styles.grid}>
            {/* Carte 1 */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>معادن وأحجار أصيلة</h3>
              <p className={styles.cardText}>
                فضة عيار 925 معتمدة، مويسانيت فاخر وأحجار كريمة منتقاة فقط.
              </p>
            </div>

            {/* Carte 2 */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>توصيل معتنى به</h3>
              <p className={styles.cardText}>
                شحن آمن إلى 58 ولاية، محمي بعناية داخل علبة تقديم خاصة.
              </p>
            </div>

            {/* Carte 3 */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>الدفع عند الاستلام</h3>
              <p className={styles.cardText}>
                ادفعوا بالدينار الجزائري بكل ثقة واطمئنان عند استلام طردكم.
              </p>
            </div>

            {/* Carte 4 */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>فحص وموثوقية</h3>
              <p className={styles.cardText}>
                تُفحص كل قطعة وتُصقل يدوياً في ورشتنا لضمان بريق يدوم.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


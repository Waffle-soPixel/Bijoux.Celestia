import React from "react";
import styles from "@/StylePages/reviews.module.css";

/**
 * Section 6 — Avis Clients Authentiques (Instagram / WhatsApp)
 * Server Component : SEO total, rendu statique sans JS, bilingue FR/AR pur
 * Basé sur le wireframe Figma et les retours vérifiés de la clientèle algérienne
 */
export default function ReviewsSection() {
  return (
    <section aria-label="Avis de nos clientes et clients" className={styles.section}>
      <div className={styles.container}>

        {/* ── Version Française ── */}
        <div className={styles.contentFr}>
          <div className={styles.header}>
            <h2 className={styles.title}>Ils portent CELESTIA</h2>
            <p className={styles.ratingMeta}>4,9/5 · D’après nos commandes vérifiées</p>
          </div>

          <div className={styles.grid}>
            {/* Avis 1 — Retranscrit du message client */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="Note 5 sur 5">★★★★★</div>
                <p className={styles.quote}>
                  « Le travail est super propre et encore plus beau en vrai ! Les détails de la lune et les pierres sont parfaits. Merci infiniment pour votre sérieux, votre gentillesse et le suivi tout au long du travail. Je suis vraiment très satisfaite. »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  Yasmine K. <span className={styles.verifiedBadge}>· Achat vérifié</span>
                </p>
                <p className={styles.reviewDate}>12 septembre 2026</p>
              </div>
            </article>

            {/* Avis 2 — Retranscrit du message client */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="Note 5 sur 5">★★★★★</div>
                <p className={styles.quote}>
                  « Elle est magnifique wellah, Lah ybarek ! J’adore, le travail sur l’argent et la monture est sublime. Un immense merci pour votre réactivité et pour cette création sur-mesure. »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  Amira B. <span className={styles.verifiedBadge}>· Achat vérifié</span>
                </p>
                <p className={styles.reviewDate}>8 septembre 2026</p>
              </div>
            </article>

            {/* Avis 3 — Retranscrit du message client */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="Note 5 sur 5">★★★★★</div>
                <p className={styles.quote}>
                  « Bonjour, oui la bague est très belle et j’en suis vraiment autant contente ! De très jolies finitions et une livraison soignée. Merci encore et à la prochaine nchallah. »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  Meriem L. <span className={styles.verifiedBadge}>· Achat vérifié</span>
                </p>
                <p className={styles.reviewDate}>3 septembre 2026</p>
              </div>
            </article>
          </div>

          <div className={styles.reelCtaRow}>
            <a
              href="https://www.instagram.com/reel/DcZH7DxN7uf/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.reelLink}
            >
              <span>On parle de Bijoux Celestia · Voir la vidéo sur Instagram ↗</span>
            </a>
          </div>
        </div>

        {/* ── Version Arabe ── */}
        <div className={styles.contentAr} lang="ar">
          <div className={styles.header}>
            <h2 className={styles.title}>تألق عميلات سيليستيا</h2>
            <p className={styles.ratingMeta}>4.9/5 · تقييمات موثقة من عميلاتنا</p>
          </div>

          <div className={styles.grid}>
            {/* Avis 1 */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="تقييم 5 من 5">★★★★★</div>
                <p className={styles.quote}>
                  « العمل متقن ونظيف جداً وأجمل في الحقيقة! تفاصيل القلادة وأحجارها في غاية الروعة. شكراً جزيلاً على المتابعة والاحترافية. أنا راضية جداً عن القطعة. »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  ياسمين ك. <span className={styles.verifiedBadge}>· طلب مؤكد</span>
                </p>
                <p className={styles.reviewDate}>12 سبتمبر 2026</p>
              </div>
            </article>

            {/* Avis 2 */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="تقييم 5 من 5">★★★★★</div>
                <p className={styles.quote}>
                  « الخاتم في قمة الروعة ما شاء الله! الإتقان في صياغة الفضة وتفاصيل الحجر فاقت توقعاتي. شكراً لكم على هذا الإبداع والاهتمام. »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  أميرة ب. <span className={styles.verifiedBadge}>· طلب مؤكد</span>
                </p>
                <p className={styles.reviewDate}>8 سبتمبر 2026</p>
              </div>
            </article>

            {/* Avis 3 */}
            <article className={styles.card}>
              <div>
                <div className={styles.stars} aria-label="تقييم 5 من 5">★★★★★</div>
                <p className={styles.quote}>
                  « الخاتم في غاية النعومة والجمال وأنا سعيدة جداً به. تشطيب متقن وتوصيل محمي وسريع. شكراً وبالتوفيق إن شاء الله! »
                </p>
              </div>
              <div className={styles.authorMeta}>
                <p className={styles.authorName}>
                  مريم ل. <span className={styles.verifiedBadge}>· طلب مؤكد</span>
                </p>
                <p className={styles.reviewDate}>3 سبتمبر 2026</p>
              </div>
            </article>
          </div>

          <div className={styles.reelCtaRow}>
            <a
              href="https://www.instagram.com/reel/DcZH7DxN7uf/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.reelLink}
            >
              <span>يتحدثون عن مجوهرات سيليستيا · شاهد الفيديو على إنستغرام ↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}


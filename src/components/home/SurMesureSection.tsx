import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/StylePages/surMesure.module.css";

/**
 * Section 4 — Offre Sur-Mesure en Argent 925
 * Server Component : pas de "use client" nécessaire
 * Layout : image atelier gauche | texte éditorial droite
 */
export default function SurMesureSection() {
  return (
    <section aria-label="Notre offre sur-mesure en argent 925" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.inner}>

          {/* ─── Colonne image ─── */}
          <div className={styles.imageCol}>
            <Image
              src="/atelier-artisan-bijoux-argent-925.webp"
              alt="Façonnage et travail artisanal d'un bijou en argent 925 dans l'atelier Celestia"
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
              className={styles.image}
              priority={false}
            />
          </div>

          {/* ─── Colonne texte ─── */}
          <div className={styles.textCol}>
            {/* Version Française */}
            <div className={styles.contentFr}>
              <p className={styles.label}>Sur-Mesure en Argent 925</p>

              <h2 className={styles.title}>
                Un bijou unique,<br />façonné pour vous.
              </h2>

              <div className={styles.body}>
                <p className={styles.bodyText}>
                  Chez Celestia, chaque pièce sur-mesure est entièrement réalisée
                  en <strong>argent 925 certifié</strong> — la norme la plus pure
                  pour une joaillerie qui dure. Du premier croquis aux finitions
                  finales, vous êtes au cœur du processus.
                </p>
                <p className={styles.bodyText}>
                  Choisissez la forme, la pierre, le détail. Nous ciselons,
                  polissons et contrôlons chaque millimètre avant de vous livrer
                  une création qui vous ressemble, et seulement à vous.
                </p>
              </div>

              <Link href="/sur-mesure" className={styles.cta}>
                Créer mon bijou sur-mesure
              </Link>
            </div>

            {/* Version Arabe (activée via [dir="rtl"]) */}
            <div className={styles.contentAr} lang="ar">
              <p className={styles.label}>تفصيل حسب الطلب من الفضة 925</p>

              <h2 className={styles.title}>
                قطعة فريدة،<br />صُنعت خصيصاً لكِ.
              </h2>

              <div className={styles.body}>
                <p className={styles.bodyText}>
                  في سيليستيا، تُصاغ كل قطعة حسب الطلب كلياً من <strong>الفضة الإسترلينية عيار 925 المعتمدة</strong>، المعيار الأنقى لمجوهرات تدوم طويلاً. من الرسم الأولي وحتى اللمسات الأخيرة، أنتِ في قلب التجربة.
                </p>
                <p className={styles.bodyText}>
                  اختاري التصميم، الحجر، وأدق التفاصيل. نقوم بالصياغة، الصقل والتحقق من كل تفصيل لنمنحكِ تصميماً فريداً يعبر عنكِ أنتِ وحدكِ.
                </p>
              </div>

              <Link href="/sur-mesure" className={styles.cta}>
                ابدئي تصميم قطعتكِ الخاصة
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "@/StylePages/miniFaq.module.css";

interface FaqItem {
  id: string;
  questionFr: string;
  answerFr: string;
  questionAr: string;
  answerAr: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "prix-valeur",
    questionFr: "Qu'est-ce qui justifie le prix de vos bijoux ?",
    answerFr:
      "Le prix s'explique par la qualité de nos pierres et notre travail d'atelier. La majorité de nos créations sont serties de véritables pierres fines (améthyste, citrine, grenat...) ou de moissanite d'exception au brillant similaire au diamant. Chaque pièce est montée à la main sur de l'argent 925 certifié, conçue pour durer.",
    questionAr: "ما الذي يحدد ويبرر سعر مجوهراتكم ؟",
    answerAr:
      "السعر يرجع لجودة الأحجار والعمل اليدوي في ورشتنا. أغلب تصاميمنا مرصعة بأحجار كريمة طبيعية أصلية (مثل الأميتيست، السيترين وغيرها) أو أحجار المويسانيت ذات البريق الاستثنائي الشبيه بالألماس، ومصاغة يدويًا على فضة 925 معتمدة لتدوم معكم.",
  },
  {
    id: "argent-925",
    questionFr: "L'argent 925, est-ce qu'il peut noircir avec le temps ?",
    answerFr:
      "C'est tout à fait naturel : une légère patine avec le temps est justement la preuve qu'il s'agit de véritable argent 925 authentique. Pour vous offrir un bijou toujours étincelant, nos créations reçoivent un plaquage au rhodium précieux qui protège et retarde cette oxydation. Et si cela arrive, pas d'inquiétude : un simple essuyage avec un chiffon doux lui redonne instantanément son éclat neuf d'origine.",
    questionAr: "هل الفضة 925 ممكن تكحال مع الوقت ؟",
    answerAr:
      "هذا أمر طبيعي جداً : التأكسد الخفيف مع الوقت هو في الحقيقة دليل على أن الفضة أصلية عيار 925 وليست معدناً مقلداً. مجوهراتنا مطلية بطبقة من الروديوم النفيس لحمايتها والحفاظ على لمعانها لأطول فترة، ومسحة بسيطة بقطعة قماش ناعمة ترجع بريقها الأصلي في ثوانٍ.",
  },
  {
    id: "livraison-paiement",
    questionFr: "Comment se passent la livraison et le paiement ?",
    answerFr:
      "C'est simple et sûr : nous livrons dans les 58 wilayas, à domicile ou en point relais. Vous payez à la main en espèces (DZD) à la réception après avoir reçu votre colis. Votre bijou arrive soigneusement protégé dans un bel écrin.",
    questionAr: "كيف تتم عملية التوصيل والدفع ؟",
    answerAr:
      "الأمر بسيط وآمن : نوفر التوصيل لجميع الـ 58 ولاية حتى باب المنزل أو في مكتب التوصيل. الدفع يكون يداً بيد نقداً (بالدينار) عند استلام طردكم، والذي يصلكم محمياً داخل علبة تقديم أنيقة.",
  },
  {
    id: "sur-mesure",
    questionFr: "Comment fonctionne le sur-mesure chez Celestia ?",
    answerFr:
      "C'est très simple : vous choisissez le modèle qui vous plaît, vous nous indiquez votre taille et vos préférences (choix de la pierre, détails), et nous le réalisons pour vous dans notre atelier. Le délai dépend uniquement du modèle et de la disponibilité des pierres.",
    questionAr: "كيف يعمل التفصيل حسب الطلب (Sur-mesure) ؟",
    answerAr:
      "بكل بساطة : تختارون الموديل الذي يعجبكم، تزودوننا بمقاسكم وتفضيلاتكم (نوع الحجر، التفاصيل)، ونحن نتكفل بصناعته لكم في ورشتنا. مدة الإنجاز تعتمد فقط على طبيعة الموديل وتوفر الأحجار.",
  },
];

export default function MiniFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-label="Questions fréquentes" className={styles.section}>
      <div className={styles.container}>
        {/* ── Version Française ── */}
        <div className={styles.contentFr}>
          <div className={styles.header}>
            <h2 className={styles.title}>Questions fréquentes</h2>
            <p className={styles.subtitle}>
              Des réponses simples et transparentes à vos questions les plus courantes.
            </p>
          </div>

          <div className={styles.list}>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={`fr-${item.id}`} className={styles.item}>
                  <button
                    type="button"
                    className={styles.question}
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.questionFr}</span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>
                      +
                    </span>
                  </button>
                  <div
                    className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}
                    aria-hidden={!isOpen}
                  >
                    <p className={styles.answerText}>{item.answerFr}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.ctaRow}>
            <Link href="/contact#faq" className={styles.ctaLink}>
              Une autre question ? Contactez notre équipe →
            </Link>
          </div>
        </div>

        {/* ── Version Arabe (activée via [dir="rtl"]) ── */}
        <div className={styles.contentAr} lang="ar">
          <div className={styles.header}>
            <h2 className={styles.title}>الأسئلة الشائعة</h2>
            <p className={styles.subtitle}>
              إجابات واضحة وبسيطة على أكثر الأسئلة تكراراً.
            </p>
          </div>

          <div className={styles.list}>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={`ar-${item.id}`} className={styles.item}>
                  <button
                    type="button"
                    className={styles.question}
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.questionAr}</span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>
                      +
                    </span>
                  </button>
                  <div
                    className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}
                    aria-hidden={!isOpen}
                  >
                    <p className={styles.answerText}>{item.answerAr}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.ctaRow}>
            <Link href="/contact#faq" className={styles.ctaLink}>
              لديك سؤال آخر ؟ تواصلوا مع فريقنا ←
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

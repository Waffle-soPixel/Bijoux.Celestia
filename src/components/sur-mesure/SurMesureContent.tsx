"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "@/StylePages/surMesurePage.module.css";
import { useLanguage } from "@/context/LanguageContext";

/* ─── Icône WhatsApp inline ─── */
function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Icône Instagram inline ─── */
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ─── Données des étapes ─── */
const STEPS_FR = [
  {
    num: "01",
    title: "Choisissez votre modèle",
    desc: "Parcourez notre collection et repérez le bijou qui vous inspire — ou décrivez-nous votre idée depuis zéro.",
  },
  {
    num: "02",
    title: "Précisez vos préférences",
    desc: "Indiquez-nous votre taille (consultez notre guide si besoin), le choix de la pierre et tout détail spécifique.",
  },
  {
    num: "03",
    title: "Passez commande",
    desc: "Contactez-nous directement sur WhatsApp ou Instagram DM. Notre équipe confirme votre commande et les délais.",
  },
  {
    num: "04",
    title: "Façonnage en atelier",
    desc: "Notre atelier partenaire forge votre pièce en argent 925 certifié. Délai variable selon le modèle et les pierres.",
  },
  {
    num: "05",
    title: "Livraison à votre porte",
    desc: "Votre bijou arrive dans un écrin Celestia, livré à domicile dans les 58 wilayas. Paiement à la réception.",
  },
];

const STEPS_AR = [
  {
    num: "01",
    title: "اختاري موديلك",
    desc: "تصفحي مجموعتنا واختاري القطعة التي تلهمكم — أو صفي لنا فكرتكم من الصفر.",
  },
  {
    num: "02",
    title: "حددي تفضيلاتكم",
    desc: "أعطينا مقاسكم (راجعي دليل المقاسات إن احتجتم)، نوع الحجر وأي تفصيل خاص.",
  },
  {
    num: "03",
    title: "قدمي الطلب",
    desc: "تواصلي معنا مباشرة عبر واتساب أو انستغرام. فريقنا يؤكد طلبكم والمهل الزمنية.",
  },
  {
    num: "04",
    title: "الصياغة في الورشة",
    desc: "تصوغ ورشتنا الشريكة قطعتكم من الفضة 925 المعتمدة. المدة تختلف حسب الموديل والأحجار.",
  },
  {
    num: "05",
    title: "التوصيل إلى بابكم",
    desc: "يصل مجوهركم في علبة سيليستيا الأنيقة، موصّلاً لباب المنزل في الـ 58 ولاية. الدفع عند الاستلام.",
  },
];

/* ─── FAQ Sur-Mesure ─── */
const FAQ_FR = [
  {
    q: "Quel est le délai de réalisation ?",
    a: "Le délai varie selon le modèle choisi et la disponibilité des pierres. Nous vous communiquons un délai précis dès confirmation de votre commande.",
  },
  {
    q: "Peut-on modifier un bijou existant de la collection ?",
    a: "Oui, absolument. Vous pouvez choisir un modèle de notre collection et demander des modifications : changement de pierre, taille personnalisée, finitions différentes.",
  },
  {
    q: "Le sur-mesure est-il plus cher qu'un bijou en collection ?",
    a: "Le prix dépend du modèle, de la pierre choisie et de la complexité de réalisation. Contactez-nous pour obtenir un devis personnalisé sans engagement.",
  },
  {
    q: "Peut-on annuler ou modifier une commande sur-mesure ?",
    a: "Une modification ou annulation est possible avant le début du façonnage en atelier. Une fois la réalisation lancée, nous confirmerons ensemble les options disponibles.",
  },
];

const FAQ_AR = [
  {
    q: "ما هو وقت الإنجاز ؟",
    a: "المدة تختلف حسب الموديل المختار وتوفر الأحجار. نعطيكم مهلة دقيقة فور تأكيد الطلب.",
  },
  {
    q: "هل يمكن تعديل قطعة موجودة في المجموعة ؟",
    a: "نعم، يمكنكم اختيار موديل من مجموعتنا وطلب تعديلات: تغيير الحجر، مقاس خاص، تشطيبات مختلفة.",
  },
  {
    q: "هل التفصيل أغلى من قطع المجموعة ؟",
    a: "السعر يعتمد على الموديل والحجر المختار وتعقيد التنفيذ. تواصلوا معنا للحصول على عرض سعر شخصي بدون التزام.",
  },
  {
    q: "هل يمكن إلغاء أو تعديل طلب التفصيل ؟",
    a: "التعديل أو الإلغاء ممكن قبل بدء الصياغة في الورشة. بعد الانطلاق، نتشاور معكم حول الخيارات المتاحة.",
  },
];

export default function SurMesureContent() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";
  const steps = isAr ? STEPS_AR : STEPS_FR;
  const faqList = isAr ? FAQ_AR : FAQ_FR;

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className={styles.page} dir={dir}>
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroLabel}>
            {isAr ? "تفصيل حسب الطلب — الفضة 925" : "Sur-Mesure — Argent 925"}
          </p>
          <h1 className={styles.heroTitle}>
            {isAr ? (
              <>مجوهركم،<br />مصمّمة خصيصاً لكم.</>
            ) : (
              <>Votre bijou,<br />pensé pour vous.</>
            )}
          </h1>
          <p className={styles.heroSubtitle}>
            {isAr
              ? "سيليستيا علامة تجارية للتجارة الإلكترونية تعمل مع ورشة مجوهرات شريكة. معاً نصوغ قطعاً فريدة من فضة 925 المعتمدة، حسب الطلب، وفق رغباتكم."
              : "Celestia est une marque e-commerce qui travaille avec un atelier de joaillerie partenaire. Ensemble, nous façonnons des pièces uniques en argent 925 certifié, sur commande, selon vos désirs."}
          </p>
          <div className={styles.heroCtas}>
            <a
              href={
                isAr
                  ? "https://wa.me/213557326658?text=مرحباً%20سيليستيا،%20أريد%20طلب%20مجوهرات%20حسب%20الطلب."
                  : "https://wa.me/213557326658?text=Bonjour%20Celestia%2C%20je%20souhaite%20commander%20un%20bijou%20sur-mesure."
              }
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              <WhatsAppIcon size={17} />
              {isAr ? "الطلب عبر واتساب" : "Commander sur WhatsApp"}
            </a>
            <a
              href="https://ig.me/m/bijoux.celestia"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
            >
              <InstagramIcon size={17} />
              {isAr ? "انستغرام DM" : "Instagram DM"}
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROCESSUS — 5 ÉTAPES
      ══════════════════════════════════════ */}
      <section className={styles.process} aria-label={isAr ? "خطوات الطلب حسب التفصيل" : "Processus de commande sur-mesure"}>
        <div className={styles.sectionContainer}>
          <p className={styles.sectionLabel}>
            {isAr ? "كيف يعمل النظام" : "Comment ça marche"}
          </p>
          <h2 className={styles.sectionTitle}>
            {isAr ? "العملية في 5 خطوات" : "Le processus en 5 étapes"}
          </h2>
          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <span className={styles.stepNum}>{step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          NOTE ATELIER + GARANTIES
      ══════════════════════════════════════ */}
      <section className={styles.atelier}>
        <div className={styles.sectionContainer}>
          <div className={styles.atelierGrid}>
            <div className={styles.atelierText}>
              <p className={styles.sectionLabel}>
                {isAr ? "ورشتنا" : "Notre atelier"}
              </p>
              <h2 className={styles.sectionTitle}>
                {isAr ? "الحرفية في خدمة رؤيتكم" : "L'artisanat au service de votre vision"}
              </h2>
              <p className={styles.bodyText}>
                {isAr
                  ? "تتعاون سيليستيا مع ورشة مجوهرات متخصصة في تشغيل الفضة 925. كل قطعة حسب الطلب تُصاغ يدوياً وتُراقَب وتُعتمد قبل التسليم."
                  : "Celestia collabore avec un atelier de joaillerie spécialisé dans le travail de l'argent 925. Chaque pièce sur-mesure est façonnée à la main, contrôlée et certifiée avant d'être livrée."}
              </p>
              <p className={styles.bodyText}>
                {isAr
                  ? "لا نحتفظ بمخزون للتفصيل: كل قطعة فريدة، تُصنع خصيصاً لكم بعد تأكيد الطلب. هذا ما يجعلها قطعة شخصية حقيقية."
                  : "Nous ne gérons pas de stock sur-mesure : chaque bijou est unique, créé spécialement pour vous après confirmation de votre commande. C'est ce qui en fait une pièce véritablement personnelle."}
              </p>
              <div className={styles.guarantees}>
                {(isAr
                  ? [
                      "فضة 925 معتمدة",
                      "طلاء الروديوم مشمول",
                      "صياغة يدوية حرفية",
                      "توصيل لـ 58 ولاية",
                      "الدفع عند الاستلام",
                    ]
                  : [
                      "Argent 925 certifié",
                      "Plaquage rhodium inclus",
                      "Façonnage artisanal",
                      "Livraison dans les 58 wilayas",
                      "Paiement à la réception",
                    ]
                ).map((g) => (
                  <div key={g} className={styles.guaranteeItem}>
                    <span className={styles.guaranteeDot}>✦</span>
                    <span>{g}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.atelierNote}>
              <div className={styles.noteBox}>
                <p className={styles.noteTitle}>
                  {isAr ? "تحتاجون مساعدة في الاختيار ؟" : "Besoin d'aide pour choisir ?"}
                </p>
                <p className={styles.noteText}>
                  {isAr
                    ? "راجعوا دليل المقاسات للعثور على مقاس خاتمكم المثالي قبل الطلب."
                    : "Consultez notre guide des tailles pour trouver votre taille de bague parfaite avant de passer commande."}
                </p>
                <Link href="/guide-taille" className={styles.noteLink}>
                  {isAr ? "← اطلع على دليل المقاسات" : "Voir le guide des tailles →"}
                </Link>
                <div className={styles.noteDivider} />
                <p className={styles.noteText}>
                  {isAr
                    ? "تصفحوا مجموعتنا الكاملة للإلهام قبل إنشاء قطعتكم الفريدة."
                    : "Découvrez également toute notre collection pour vous inspirer avant de créer votre pièce unique."}
                </p>
                <Link href="/collection" className={styles.noteLink}>
                  {isAr ? "← تصفح المجموعة" : "Parcourir la collection →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <section className={styles.faq} aria-label={isAr ? "أسئلة شائعة عن التفصيل" : "Questions fréquentes sur le sur-mesure"}>
        <div className={styles.sectionContainer}>
          <p className={styles.sectionLabel}>
            {isAr ? "أسئلة شائعة" : "Questions fréquentes"}
          </p>
          <h2 className={styles.sectionTitle}>
            {isAr ? "كل ما تريدون معرفته عن التفصيل" : "Tout savoir sur le sur-mesure"}
          </h2>
          <div className={styles.faqList}>
            {faqList.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className={styles.faqItem}>
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ""}`}>+</span>
                  </button>
                  <div
                    className={`${styles.faqAnswer} ${isOpen ? styles.faqAnswerOpen : ""}`}
                    aria-hidden={!isOpen}
                  >
                    <p className={styles.faqAnswerText}>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA FINAL
      ══════════════════════════════════════ */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.ctaTitle}>
            {isAr ? "مستعدة لإنشاء قطعتكم الفريدة ؟" : "Prête à créer votre pièce unique ?"}
          </h2>
          <p className={styles.ctaSubtitle}>
            {isAr
              ? "تواصلوا معنا الآن. فريقنا يرافقكم من الألف إلى الياء."
              : "Contactez-nous dès maintenant. Notre équipe vous accompagne de A à Z."}
          </p>
          <div className={styles.ctaButtons}>
            <a
              href={
                isAr
                  ? "https://wa.me/213557326658?text=مرحباً%20سيليستيا،%20أريد%20طلب%20مجوهرات%20حسب%20الطلب."
                  : "https://wa.me/213557326658?text=Bonjour%20Celestia%2C%20je%20souhaite%20commander%20un%20bijou%20sur-mesure."
              }
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              <WhatsAppIcon size={17} />
              {isAr ? "واتساب — 0557 32 66 58" : "WhatsApp — 0557 32 66 58"}
            </a>
            <a
              href="https://ig.me/m/bijoux.celestia"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
            >
              <InstagramIcon size={17} />
              {isAr ? "انستغرام DM" : "Instagram DM"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

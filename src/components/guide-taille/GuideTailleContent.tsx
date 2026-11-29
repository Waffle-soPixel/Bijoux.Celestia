"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Ruler, CheckCircle2, MessageCircle, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import styles from "@/StylePages/guideTaille.module.css";
import { useLanguage } from "@/context/LanguageContext";

interface SectionItem {
  id: string;
  num: string;
  title: string;
}

const SECTIONS_FR: SectionItem[] = [
  { id: "astuce-diametre", num: "01", title: "Mesurer une bague (Diamètre)" },
  { id: "astuce-ruban", num: "02", title: "Mesurer son tour de doigt" },
  { id: "astuce-surprise", num: "03", title: "L'astuce cadeau & surprise" },
  { id: "tableau-correspondance", num: "04", title: "Tableau d'Atelier (48 à 62)" },
  { id: "regles-or", num: "05", title: "Les Règles d'Or & Sur-Mesure" },
];

const SECTIONS_AR: SectionItem[] = [
  { id: "astuce-diametre", num: "01", title: "قياس الخاتم (القطر الداخلي)" },
  { id: "astuce-ruban", num: "02", title: "قياس محيط الإصبع بالشريط" },
  { id: "astuce-surprise", num: "03", title: "حيلة الهدية والمفاجأة" },
  { id: "tableau-correspondance", num: "04", title: "جدول المقاسات الرسمي (48 إلى 62)" },
  { id: "regles-or", num: "05", title: "القواعد الذهبية والتفصيل" },
];

const SIZE_TABLE = [
  { taille: "48", diametre: "15,3 mm", diametreAr: "15.3 ملم", circonference: "48,0 mm", circonferenceAr: "48.0 ملم" },
  { taille: "50", diametre: "15,9 mm", diametreAr: "15.9 ملم", circonference: "50,0 mm", circonferenceAr: "50.0 ملم" },
  { taille: "52", diametre: "16,5 mm", diametreAr: "16.5 ملم", circonference: "52,0 mm", circonferenceAr: "52.0 ملم" },
  { taille: "54", diametre: "17,2 mm", diametreAr: "17.2 ملم", circonference: "54,0 mm", circonferenceAr: "54.0 ملم" },
  { taille: "56", diametre: "17,8 mm", diametreAr: "17.8 ملم", circonference: "56,0 mm", circonferenceAr: "56.0 ملم" },
  { taille: "58", diametre: "18,5 mm", diametreAr: "18.5 ملم", circonference: "58,0 mm", circonferenceAr: "58.0 ملم" },
  { taille: "60", diametre: "19,1 mm", diametreAr: "19.1 ملم", circonference: "60,0 mm", circonferenceAr: "60.0 ملم" },
  { taille: "62", diametre: "19,7 mm", diametreAr: "19.7 ملم", circonference: "62,0 mm", circonferenceAr: "62.0 ملم" },
];

export default function GuideTailleContent() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";
  const sections = isAr ? SECTIONS_AR : SECTIONS_FR;

  const [activeSection, setActiveSection] = useState<string>("astuce-diametre");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.pageContainer} dir={dir}>
      {/* ─── Hero Éditorial ─── */}
      <section className={styles.heroSection}>
        <span className={styles.categoryTag}>
          {isAr ? "الورشة ودليل المقاسات الدقيق" : "Atelier & Guide de Précision"}
        </span>
        <h1 className={styles.editorialTitle}>
          {isAr ? "دليل مقاسات الخواتم." : "Guide des Tailles de Bagues."}
        </h1>
        <p className={styles.editorialLead}>
          {isAr
            ? "تُصاغ خواتم سيليستيا بالتعاون مع ورشتنا الشريكة لتلائم مقاس أصابعكم تماماً. اكتشفوا 3 حيل سهلة ومضمونة لقياس حجم إصبعكم في المنزل خلال ثوانٍ ومشاركتها معنا."
            : "Chaque anneau Celestia est réalisé avec notre atelier partenaire pour épouser parfaitement votre morphologie. Découvrez nos 3 astuces infaillibles pour mesurer votre taille chez vous en quelques secondes et nous la transmettre."}
        </p>

        {/* Badges d'Atelier */}
        <div className={styles.badgeRow}>
          <span className={styles.pillBadge}>
            <Ruler size={13} />
            <span>{isAr ? "مقاسات من 48 إلى 62" : "Tailles d'Atelier 48 à 62"}</span>
          </span>
          <span className={styles.pillBadge}>
            <Sparkles size={13} />
            <span>{isAr ? "مقاسات خاصة عند الطلب" : "Demi-tailles & Sur-mesure"}</span>
          </span>
          <span className={styles.pillBadge}>
            <CheckCircle2 size={13} />
            <span>{isAr ? "تحقق ومرافقة مجانية" : "Vérification offerte par nos experts"}</span>
          </span>
        </div>
      </section>

      {/* ─── Grande Image Hero Banner ─── */}
      <div className={styles.heroBannerWrapper}>
        <div className={styles.heroBanner}>
          <Image
            src="/celestia-haute-joaillerie-univers-bijoux.webp"
            alt={isAr ? "دليل مقاسات خواتم مجوهرات سيليستيا" : "Guide des tailles bague joaillerie Celestia"}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1300px"
            className={styles.bannerImg}
          />
        </div>
      </div>

      {/* ─── Grille Principale : Sommaire Sticky à gauche + Contenu à droite ─── */}
      <div className={styles.contentGrid}>
        {/* ─── Colonne : Sommaire Sticky ─── */}
        <aside className={styles.stickySidebar} aria-label={isAr ? "فهرس دليل المقاسات" : "Sommaire du guide des tailles"}>
          <h2 className={styles.summaryHeading}>{isAr ? "الفهرس" : "Sommaire"}</h2>
          <nav>
            <ul className={styles.summaryList}>
              {sections.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`${styles.summaryLink} ${isActive ? styles.summaryLinkActive : ""}`}
                    >
                      <span className={styles.summaryNum}>{sec.num}.</span>
                      <span>{sec.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Encart assistance WhatsApp */}
          <div className={styles.sidebarAtelierCard}>
            <h3 className={styles.atelierCardTitle}>
              {isAr ? "لست متأكداً من مقاسك ؟" : "Un doute sur votre taille ?"}
            </h3>
            <p className={styles.atelierCardText}>
              {isAr
                ? "أرسلوا لنا صورة لخاتمكم موضوعاً على مسطرة. نقوم بالتحقق من مقاسكم وتأكيده مع الورشة قبل الشروع في الصياغة."
                : "Envoyez-nous la photo de votre bague posée sur une règle. Notre équipe valide votre taille avec l'atelier avant fabrication."}
            </p>
            <a
              href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'ai%20besoin%20d'aide%20pour%20vérifier%20ma%20taille%20de%20bague."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.atelierCardLink}
            >
              <MessageCircle size={13} />
              <span>{isAr ? "مساعدة فورية في المقاس" : "Assistance taille en direct"}</span>
            </a>
          </div>
        </aside>

        {/* ─── Colonne : Les 5 Chapitres ─── */}
        <article className={styles.mainArticle}>
          {/* Chapitre 1 */}
          <section id="astuce-diametre" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>01</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "قياس القطر الداخلي لخاتم متوفر لديك" : "Mesurer le diamètre d'une bague existante"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  هذه هي الطريقة الأسرع والأدق إذا كان لديك بالفعل خاتم يناسب إصبعك المطلوب تماماً.
                </p>

                <ol className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>1</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>اختيار الخاتم المناسب</h3>
                      <p className={styles.stepDesc}>
                        اختاري خاتماً يدخل بسلاسة وراحة دون ضغط ولا ينزلق بمفرده.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>2</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>وضع الخاتم على مسطرة مستوية</h3>
                      <p className={styles.stepDesc}>
                        ضعي الخاتم فوق مسطرة مدرجة بالمليمترات، مع محاذاة الصفر عند الحافة <strong>الداخلية</strong> للخاتم.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>3</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>قراءة القطر الداخلي بالمليمتر</h3>
                      <p className={styles.stepDesc}>
                        قيسي المسافة في أوسع نقطة داخل الدائرة (الفراغ الداخلي فقط).
                      </p>
                    </div>
                  </li>
                </ol>

                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « القاعدة الذهبية: لا تقيسوا سمك المعدن الخارجي أبداً. فقط الفراغ والقطر الداخلي هو الذي يحدد مقاس إصبعكم بدقة. »
                  </blockquote>
                </div>

                <p className={styles.sectionBody}>
                  <strong>مثال توضيحي:</strong> إذا أظهرت المسطرة <strong>16.5 ملم</strong> من الداخل إلى الداخل، فمقاسكِ في سيليستيا هو <strong>52</strong>.
                </p>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  C'est la méthode la plus rapide et la plus précise si vous possédez déjà une bague qui vous va parfaitement au doigt souhaité.
                </p>

                <ol className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>1</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Choisir la bonne bague</h3>
                      <p className={styles.stepDesc}>
                        Prenez une bague qui s'enfile confortablement sans forcer et qui ne risque pas de glisser.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>2</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Poser la bague sur une règle plate</h3>
                      <p className={styles.stepDesc}>
                        Placez l'anneau sur une règle millimétrée bien à plat, en alignant le zéro sur le bord <strong>intérieur gauche</strong>.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>3</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Mesurer la largeur intérieure en millimètres</h3>
                      <p className={styles.stepDesc}>
                        Relevez la distance au point le plus large de l'intérieur du cercle.
                      </p>
                    </div>
                  </li>
                </ol>

                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « La règle d'or : ne mesurez jamais l'épaisseur du métal extérieur. Seul le diamètre intérieur vide correspond à votre taille de doigt. »
                  </blockquote>
                </div>

                <p className={styles.sectionBody}>
                  <strong>Exemple concret :</strong> Si la règle indique <strong>16,5 mm</strong> d'intérieur à intérieur, votre taille Celestia est le <strong>52</strong>.
                </p>
              </>
            )}
          </section>

          {/* Chapitre 2 */}
          <section id="astuce-ruban" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "قياس محيط الإصبع بواسطة شريط ورقي" : "Mesurer son tour de doigt avec un ruban"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  إذا لم يكن لديك خاتم للمقارنة، فشريط ورقي بسيط أو شريط قياس مرن يكفي لمعرفة محيط إصبعك.
                </p>

                <ol className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>1</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>قص شريط ورقي رفيع</h3>
                      <p className={styles.stepDesc}>
                        قصي شريطاً من الورق بعرض حوالي 1 سم وطول 10 سم.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>2</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>لف الشريط حول مفصل الإصبع</h3>
                      <p className={styles.stepDesc}>
                        لفي الشريط حول المفصل الأوسط للإصبع، لأن الخاتم يجب أن يمر بسهولة عبر المفصل دون أن يعلق.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>3</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>وضع علامة بقلم عند نقطة الالتقاء</h3>
                      <p className={styles.stepDesc}>
                        اضبطي الشريط براحة (لا مشدوداً جداً ولا واسعاً)، ثم ضعي علامة واضحة بالقلم عند التقاء الطرفين.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>4</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>قياس الطول بالمسطرة</h3>
                      <p className={styles.stepDesc}>
                        افردي الشريط على المسطرة وقيسي المسافة من البداية حتى العلامة بالمليمتر.
                      </p>
                    </div>
                  </li>
                </ol>

                <p className={styles.sectionBody}>
                  <strong>مثال:</strong> إذا كانت المسافة <strong>54 ملم</strong> (5.4 سم)، فمقاسكِ هو <strong>54</strong>.
                </p>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  Si vous n'avez pas de bague de référence sous la main, une simple bandelette de papier ou un ruban souple suffit pour trouver votre circonférence.
                </p>

                <ol className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>1</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Découper une bandelette de papier</h3>
                      <p className={styles.stepDesc}>
                        Découpez une bande d'environ 1 cm de large et 10 cm de long.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>2</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Enrouler autour de l'articulation</h3>
                      <p className={styles.stepDesc}>
                        Enroulez la bandelette autour de la deuxième phalange (l'articulation centrale du doigt). La bague doit impérativement pouvoir la franchir sans bloquer.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>3</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Marquer le croisement d'un trait de stylo</h3>
                      <p className={styles.stepDesc}>
                        Ajustez le papier confortablement (ni trop serré, ni trop lâche), puis tracez un trait net là où les deux extrémités se rejoignent.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>4</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Mesurer la distance à plat</h3>
                      <p className={styles.stepDesc}>
                        Dépliez la bandelette et mesurez la distance entre le départ et le trait en millimètres.
                      </p>
                    </div>
                  </li>
                </ol>

                <p className={styles.sectionBody}>
                  <strong>Exemple :</strong> Si la mesure donne <strong>54 mm</strong> (5,4 cm), votre taille est le <strong>54</strong>.
                </p>
              </>
            )}
          </section>

          {/* Chapitre 3 */}
          <section id="astuce-surprise" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "الحيلة الذكية لاختيار المقاس كهدية أو مفاجأة" : "L'astuce discrète pour un cadeau ou une surprise"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  هل تحضر لخاتم خطوبة، أو سوليتير مويسانيت أو مفاجأة خاصة ولا يمكنك السؤال عن المقاس مباشرة ؟ إليك أفضل طريقتين يعتمدهما صائغونا:
                </p>

                <ul className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>أ</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>الرسم بالقلم على ورقة بيضاء</h3>
                      <p className={styles.stepDesc}>
                        استعر خاتماً ترتديه بانتظام في نفس الإصبع، ضعه مستوياً على ورقة بيضاء وارسم بحذر المحيط <strong>الداخلي</strong> برأس قلم رفيع.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>ب</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>الصورة فوق مسطرة مدرجة (الطريقة المفضلة)</h3>
                      <p className={styles.stepDesc}>
                        ضع الخاتم فوق مسطرة مستوية في مكان جيد الإضاءة والتقط صورة واضحة من الأعلى تماماً. أرسلها لنا عبر واتساب ليقوم فريقنا بحساب القطر ومطابقته مع الورشة.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « لستم وحدكم عند اختيار المقاس. يرافقكم فريق سيليستيا خطوة بخطوة لتكون لحظة فتح العلبة لحظة بهجة وسحر حقيقي. »
                  </blockquote>
                </div>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  Vous préparez une bague de fiançailles, un solitaire Moissanite ou une surprise intime et vous ne pouvez pas demander directement sa taille ?
                  Voici les 2 techniques infaillibles de nos conseillers :
                </p>

                <ul className={styles.stepList}>
                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>A</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>Le tracé au crayon sur feuille blanche</h3>
                      <p className={styles.stepDesc}>
                        Empruntez discrètement une bague qu'elle porte régulièrement au doigt visé. Posez-la à plat sur du papier et tracez délicatement le cercle <strong>intérieur</strong> avec la pointe fine d'un crayon.
                      </p>
                    </div>
                  </li>

                  <li className={styles.stepItem}>
                    <span className={styles.stepBadge}>B</span>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>La photo sur règle millimétrée (Recommandée)</h3>
                      <p className={styles.stepDesc}>
                        Posez la bague sur une règle plate bien éclairée et prenez une photo nette vue du dessus. Envoyez-nous directement la photo sur WhatsApp : notre équipe calcule le diamètre exact et le transmet à l'atelier.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « Vous n'êtes jamais seul(e) face au choix de la taille. Notre équipe vous accompagne pas à pas pour que l'ouverture de l'écrin soit un moment de pur émerveillement. »
                  </blockquote>
                </div>
              </>
            )}
          </section>

          {/* Chapitre 4 */}
          <section id="tableau-correspondance" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "الجدول الرسمي لمطابقة المقاسات في الورشة" : "Tableau officiel de correspondance d'Atelier"}
              </h2>
            </div>
            <p className={styles.sectionBody}>
              {isAr
                ? "إليك المطابقة الدقيقة بين مقاسكم بالمليمتر ومقاسات خواتم سيليستيا:"
                : "Retrouvez la correspondance exacte entre votre mesure en millimètres et votre taille de bague Celestia :"}
            </p>

            <div className={styles.tableContainer}>
              <table className={styles.sizeTable}>
                <thead>
                  <tr>
                    <th>{isAr ? "مقاس سيليستيا" : "Taille Celestia"}</th>
                    <th>{isAr ? "القطر الداخلي" : "Diamètre Intérieur"}</th>
                    <th>{isAr ? "محيط الإصبع" : "Tour de Doigt (Circonférence)"}</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_TABLE.map((row) => (
                    <tr key={row.taille}>
                      <td className={styles.sizeBadgeCell}>
                        {isAr ? `مقاس ${row.taille}` : `Taille ${row.taille}`}
                      </td>
                      <td>{isAr ? row.diametreAr : row.diametre}</td>
                      <td>{isAr ? row.circonferenceAr : row.circonference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className={styles.sectionBody}>
              {isAr ? (
                <>
                  <strong>هل تحتاجون مقاساً نصفياً أو خاصاً ؟</strong> تصوغ الورشة الشريكة المقاسات الفردية والبينية (مثل 49، 51، 53، 55، 57) وكذلك المقاسات الصغرى جداً أو الكبرى (46 أو 64) عند الطلب أثناء تأكيد طلبيتكم معنا.
                </>
              ) : (
                <>
                  <strong>Besoin d'une demi-taille ou taille personnalisée ?</strong> Notre atelier partenaire façonne également les tailles intermédiaires (ex: 49, 51, 53, 55, 57) ainsi que les très petits ou grands gabarits (46 ou 64) sur simple demande lors de votre commande.
                </>
              )}
            </p>
          </section>

          {/* Chapitre 5 */}
          <section id="regles-or" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>05</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "القواعد الذهبية لنصائح الصاغة" : "Les Règles d'Or de l'Atelier"}
              </h2>
            </div>
            <p className={styles.sectionBody}>
              {isAr ? "لضمان راحة مثالية طوال اليوم وفي جميع الفصول:" : "Pour garantir un confort absolu tout au long de la journée et des saisons :"}
            </p>

            <div className={styles.rulesGrid}>
              <div className={styles.ruleCard}>
                <h3 className={styles.ruleCardTitle}>
                  {isAr ? "1. بين مقاسين ؟" : "1. Entre deux tailles ?"}
                </h3>
                <p className={styles.ruleCardDesc}>
                  {isAr
                    ? "اختاري دائماً المقاس الأكبر. الأصابع تميل للانتفاخ قليلاً في الصيف، أثناء المجهود أو في نهاية اليوم."
                    : "Choisissez toujours la taille supérieure. Les doigts ont tendance à gonfler légèrement en été, lors d'efforts ou en fin de journée."}
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h3 className={styles.ruleCardTitle}>
                  {isAr ? "2. اختلاف اليدين" : "2. Deux mains différentes"}
                </h3>
                <p className={styles.ruleCardDesc}>
                  {isAr
                    ? "اليد الأساسية (اليمنى لليمينيين) غالباً ما تكون أكبر بنصف مقاس. احرصي على قياس نفس الإصبع الذي سترتدين فيه الخاتم."
                    : "La main dominante (droite pour les droitiers) est souvent plus forte d'une demi-taille. Mesurez précisément le doigt qui portera la bague."}
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h3 className={styles.ruleCardTitle}>
                  {isAr ? "3. وقت أخذ القياس" : "3. L'heure de la mesure"}
                </h3>
                <p className={styles.ruleCardDesc}>
                  {isAr
                    ? "تجنبي أخذ القياس في الصباح الباكر أو عند برودة اليدين. الوقت المثالي هو في أواخر فترة ما بعد الظهر في درجة حرارة معتدلة."
                    : "Évitez de mesurer tôt le matin ou les mains froides, car les doigts sont plus fins. Le moment idéal se situe en fin d'après-midi à température ambiante."}
                </p>
              </div>
            </div>
          </section>

          {/* ─── Encadré Final : Call to Action ─── */}
          <section className={styles.bottomCtaBox}>
            <h2 className={styles.ctaTitle}>
              {isAr ? "إبداعكم مصمم خصيصاً لمقاس إصبعكم." : "Votre création façonnée à votre doigt."}
            </h2>
            <p className={styles.ctaLead}>
              {isAr
                ? "بعد تحديد مقاسكم، اختاروا موديلكم المفضل من متجرنا أو شاركوا مقاسكم معنا مباشرة للتفصيل الخاص."
                : "Une fois votre taille déterminée, choisissez votre modèle sur notre boutique ou transmettez-la nous directement pour une création sur-mesure."}
            </p>
            <div className={styles.ctaActions}>
              <Link href="/collection" className={styles.btnPrimary}>
                <span>{isAr ? "استكشاف التشكيلة" : "Découvrir la Collection"}</span>
                {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </Link>
              <a
                href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'ai%20mesuré%20ma%20taille%20et%20je%20souhaite%20commander."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                <MessageCircle size={14} />
                <span>{isAr ? "تأكيد المقاس والطلب عبر واتساب" : "Valider ma taille sur WhatsApp"}</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

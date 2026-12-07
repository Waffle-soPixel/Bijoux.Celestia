"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ShieldCheck, Gem, Hammer, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import styles from "@/StylePages/savoirFaire.module.css";
import { useLanguage } from "@/context/LanguageContext";

interface SectionItem {
  id: string;
  num: string;
  title: string;
}

const SECTIONS_FR: SectionItem[] = [
  { id: "argent-rhodie", num: "01", title: "L'Argent 925 & le Rhodium" },
  { id: "moissanite-gemmologie", num: "02", title: "La Moissanite & la Lumière" },
  { id: "sertissage-main", num: "03", title: "Le Sertissage à la Loupe" },
  { id: "atelier-sur-mesure", num: "04", title: "L'Atelier Sur-Mesure" },
  { id: "ecrin-authenticite", num: "05", title: "L'Écrin & l'Expérience" },
];

const SECTIONS_AR: SectionItem[] = [
  { id: "argent-rhodie", num: "01", title: "الفضة 925 والروديوم" },
  { id: "moissanite-gemmologie", num: "02", title: "المويسانيت والضوء" },
  { id: "sertissage-main", num: "03", title: "الترصيع اليدوي الدقيق" },
  { id: "atelier-sur-mesure", num: "04", title: "ورشة التفصيل حسب الطلب" },
  { id: "ecrin-authenticite", num: "05", title: "العلبة وتجربة الاستلام" },
];

export default function SavoirFaireContent() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";
  const sections = isAr ? SECTIONS_AR : SECTIONS_FR;

  const [activeSection, setActiveSection] = useState<string>("argent-rhodie");

  // Scrollspy automatique via IntersectionObserver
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
          {isAr ? "صياغة راقية وحرفية الورشة" : "Haute Joaillerie & Gestes d'Atelier"}
        </span>
        <h1 className={styles.editorialTitle}>
          {isAr ? "فن الحرفة وأصالة المادة." : "L'Art du Geste & de la Matière."}
        </h1>
        <p className={styles.editorialLead}>
          {isAr
            ? "تُصاغ كل قطعة من إبداعات سيليستيا يدوياً عبر ورشة صياغة شريكة من الفضة الإسترلينية 925 المطلية بالروديوم النفيس والمرصعة بالمويسانيت الفاخر. اكتشفوا أسرار الحرفة والصياغة."
            : "Chaque création Celestia est façonnée manuellement en collaboration avec notre atelier partenaire en argent 925 massif rhodié et sertie de moissanite d'exception. Immersion au cœur des secrets d'orfèvrerie."}
        </p>

        {/* Badges d'Atelier */}
        <div className={styles.badgeRow}>
          <span className={styles.pillBadge}>
            <Hammer size={13} />
            <span>{isAr ? "ورشة صياغة شريكة" : "Atelier Partenaire d'Alger"}</span>
          </span>
          <span className={styles.pillBadge}>
            <ShieldCheck size={13} />
            <span>{isAr ? "فضة 925 مطلية بالروديوم" : "Argent 925 Massif Rhodié"}</span>
          </span>
          <span className={styles.pillBadge}>
            <Gem size={13} />
            <span>{isAr ? "مويسانيت VVS1 معتمد" : "Moissanite VVS1 Certifiée"}</span>
          </span>
          <span className={styles.pillBadge}>
            <Sparkles size={13} />
            <span>{isAr ? "تفصيل حسب الطلب" : "Sur-Mesure Intégral"}</span>
          </span>
        </div>
      </section>

      {/* ─── Grande Image Hero Banner ─── */}
      <div className={styles.heroBannerWrapper}>
        <div className={styles.heroBanner}>
          <Image
            src="/atelier-artisan-bijoux-argent-925.webp"
            alt={isAr ? "ورشة سيليستيا للصياغة - العمل اليدوي على الفضة 925" : "Atelier joaillier Celestia - Gestes d'artisan sur argent 925"}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1300px"
            className={styles.bannerImg}
          />
        </div>
      </div>

      {/* ─── Grille Principale : Sommaire Sticky + Chapitres ─── */}
      <div className={styles.contentGrid}>
        {/* ─── Colonne : Sommaire Sticky ─── */}
        <aside className={styles.stickySidebar} aria-label={isAr ? "فهرس الحرفة والمهارة" : "Sommaire du savoir-faire"}>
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

          {/* Carte Atelier direct */}
          <div className={styles.sidebarAtelierCard}>
            <h3 className={styles.atelierCardTitle}>
              {isAr ? "مشروع حسب الطلب ؟" : "Un projet sur-mesure ?"}
            </h3>
            <p className={styles.atelierCardText}>
              {isAr
                ? "خاتم خطوبة، نقش خاص أو حجر مخصص. تواصلوا مباشرة مع مستشارينا لتنسيق طلبكم مع الورشة."
                : "Bague de fiançailles, gravure intime ou pierre personnalisée. Échangez en direct avec nous pour lancer la confection en atelier."}
            </p>
            <a
              href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'aimerais%20des%20renseignements%20sur%20une%20création%20sur-mesure."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.atelierCardLink}
            >
              <MessageCircle size={13} />
              <span>{isAr ? "طلب عبر واتساب" : "Échanger sur WhatsApp"}</span>
            </a>
          </div>
        </aside>

        {/* ─── Colonne : Déroulé des 5 Chapitres ─── */}
        <article className={styles.mainArticle}>
          {/* Chapitre 1 */}
          <section id="argent-rhodie" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>01</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "أصالة الفضة 925 المطلية بالروديوم" : "La Noblesse de l'Argent 925 Rhodié"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  الفضة الخالصة بطبيعتها لينة جداً ولا تتحمل مرور الزمن أو الترصيع بالأحجار الكريمة الفاخرة. لهذا السبب، نعتمد حصرياً الفضة الإسترلينية عيار 925 — وهي سبيكة نبيلة تتكون من 92.5% من الفضة الخالصة، موسومة ومعتمدة بأعلى المعايير.
                </p>
                <p className={styles.sectionBody}>
                  لكن سر متانة وتألق مجوهراتنا يكمن في اللمسة النهائية: <strong>الطلاء بالروديوم الكهربائي</strong>. والروديوم معدن نفيس ونادر من عائلة البلاتين — وهو نفسه المستخدم في كبرى دور المجوهرات العالمية لإعطاء الذهب الأبيض لمعانه الاستثنائي — حيث يغلف كل قطعة بطبقة حماية قوية.
                </p>
                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « يمنح الروديوم إبداعاتنا بريقاً عاكساً نقياً يدوم طويلاً: فهو يحمي الفضة من التأكسد الطبيعي، يقلل من الخدوش اليومية الطفيفة، ويضمن أماناً تاماً حتى للبشرة الأكثر حساسية. »
                  </blockquote>
                </div>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  L'argent pur est naturellement trop malléable pour supporter l'épreuve du temps et le sertissage de gemmes d'exception.
                  C'est pourquoi nous utilisons exclusivement de l'Argent 925 massif — un alliage noble composé de 92,5 % d'argent pur,
                  poinçonné selon les standards joailliers les plus stricts.
                </p>
                <p className={styles.sectionBody}>
                  Mais le véritable secret de notre pérennité réside dans notre traitement de finition : <strong>le bain électrolytique de Rhodium</strong>.
                  Métal rare de la famille du platine — le même utilisé par les grandes maisons de la Place Vendôme pour sublimer l'or blanc —,
                  le rhodium enveloppe chaque monture d'un bouclier protecteur.
                </p>
                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « Le rhodium confère à nos créations cet éclat miroir pur et durable : il protège l'argent contre l'oxydation naturelle,
                    limite les micro-rayures du quotidien et garantit une innocuité totale pour les peaux les plus sensibles. »
                  </blockquote>
                </div>
              </>
            )}
          </section>

          {/* Chapitre 2 */}
          <section id="moissanite-gemmologie" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>02</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "المويسانيت والبريق الألماسي الخالد" : "La Moissanite & l'Éclat Céleste"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  اكتُشف حجر المويسانيت عام 1893 داخل شظايا نيزك قادم من الفضاء في أريزونا على يد الكيميائي الحائز على جائزة نوبل هنري مويسان. واليوم، يُصاغ هذا الحجر في أعلى درجات النقاء، ليكون حجر الخلود العصري بامتياز: بتشتت ضوئي يفوق الألماس وخيار أخلاقي مستدام.
                </p>
                <div className={styles.specsGrid}>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>الصلابة المعدنية</span>
                    <span className={styles.specValue}>9.25 / 10</span>
                    <span className={styles.specSub}>على مقياس موس (الألماس فقط يتفوق عليه)</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>معامل الانكسار الضوئي</span>
                    <span className={styles.specValue}>2.65 – 2.69</span>
                    <span className={styles.specSub}>أعلى من معامل انكسار الألماس الطبيعي (2.42)</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>نقاء الأحجار</span>
                    <span className={styles.specValue}>VVS1</span>
                    <span className={styles.specSub}>شوائب غير مرئية حتى بعدسة تكبير x10</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>شهادة التوثيق</span>
                    <span className={styles.specValue}>شهادة GRA</span>
                    <span className={styles.specSub}>نقش ليزري مجهري برقم تسلسلي موثق</span>
                  </div>
                </div>
                <p className={styles.sectionBody}>
                  كل حجر رئيسي في خواتمنا وقلائدنا من المويسانيت يأتي مرفقاً بشهادة الأصالة GRA، التي توثّق درجة لونه (D إلى F فائق البياض) وقَصّته الاحترافية المتعددة الأوجه التي تعكس أدق شعاع ضوء.
                </p>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  Née des étoiles, la moissanite fut découverte en 1893 dans les fragments d'une météorite en Arizona par le chimiste et prix Nobel Henri Moissan.
                  Aujourd'hui recréée dans des conditions de pureté absolue, elle s'impose comme la pierre d'éternité contemporaine :
                  dotée d'une dispersion optique supérieure à celle du diamant et rigoureusement éthique.
                </p>
                <div className={styles.specsGrid}>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>Dureté Minérale</span>
                    <span className={styles.specValue}>9.25 / 10</span>
                    <span className={styles.specSub}>Sur l'échelle de Mohs (seul le diamant est supérieur)</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>Indice de Réfraction</span>
                    <span className={styles.specValue}>2.65 – 2.69</span>
                    <span className={styles.specSub}>Supérieur aux 2.42 du diamant naturel</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>Pureté des Gemmes</span>
                    <span className={styles.specValue}>VVS1</span>
                    <span className={styles.specSub}>Inclusions invisibles à la loupe x10</span>
                  </div>
                  <div className={styles.specCard}>
                    <span className={styles.specLabel}>Authentification</span>
                    <span className={styles.specValue}>Certificat GRA</span>
                    <span className={styles.specSub}>Gravure laser invisible au rondiste</span>
                  </div>
                </div>
                <p className={styles.sectionBody}>
                  Chaque pierre maîtresse de nos solitaires et colliers en moissanite est accompagnée de son certificat d'authenticité GRA,
                  mentionnant sa couleur (D à F incolore) et sa taille idéale à facettes multiples captant la moindre lumière ambiante.
                </p>
              </>
            )}
          </section>

          {/* Chapitre 3 */}
          <section id="sertissage-main" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>03</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "الترصيع اليدوي تحت المجهر والعدسة المكبرة" : "Le Sertissage à la Loupe Binoculaire"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  في سيليستيا، لا تُجمع المجوهرات بطرق آلية صناعية أو لاصقة. نحن نرفض تماماً استخدام الغراء أو القوالب السريعة. في الورشة الشريكة، كل حجر يتم تثبيته وضبطه بدقة الميكرون على قاعدته الفضية بأيدي صاغة محترفين.
                </p>
                <p className={styles.sectionBody}>
                  باستخدام أدوات نحت دقيقة وتحت التكبير المجهري، يقوم الصائغ بإحكام كل سن فضي يدوياً حول محيط الحجر، ثم صقله وتنعيمه. هذه الحرفة تضمن بقاء الحجر ثابتاً مدى الحياة، مع السماح للضوء باختراقه من الأسفل لإطلاق ناره وبريقه الساحر.
                </p>
                <div className={styles.illustrationWrapper}>
                  <Image
                    src="/celestia-haute-joaillerie-univers-bijoux.webp"
                    alt={isAr ? "ترصيع أحجار المويسانيت يدوياً في ورشة سيليستيا" : "Sertissage de moissanite à l'atelier Celestia"}
                    fill
                    sizes="(max-width: 900px) 100vw, 860px"
                    className={styles.illustrationImg}
                  />
                </div>
                <p className={styles.imageCaption}>
                  دقة الترصيع اليدوي: يتم صقل وتنعيم كل سن على حدة لضمان ملمس ناعم كالحرير لا يعلق بالملابس.
                </p>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  Chez Celestia, aucun bijou n'est assemblé de manière industrielle. Nous refusons l'usage de colles ou d'emboutissages standardisés.
                  Chaque pierre est calée au micron près sur son berceau d'argent par les artisans joailliers de notre atelier partenaire.
                </p>
                <p className={styles.sectionBody}>
                  À l'aide d'échoppes aiguisées et sous grossissement binoculaire, l'artisan rabat individuellement chaque griffe sur le rondiste
                  de la pierre, avant de l'adoucir et de la polir. Ce geste garantit que la pierre ne bougera jamais, tout en laissant la lumière pénétrer
                  par le dessous pour faire vibrer son feu naturel.
                </p>
                <div className={styles.illustrationWrapper}>
                  <Image
                    src="/celestia-haute-joaillerie-univers-bijoux.webp"
                    alt="Sertissage de moissanite à l'atelier Celestia"
                    fill
                    sizes="(max-width: 900px) 100vw, 860px"
                    className={styles.illustrationImg}
                  />
                </div>
                <p className={styles.imageCaption}>
                  Le geste méticuleux du sertissage : chaque griffe est polie individuellement pour un contact soyeux contre les vêtements.
                </p>
              </>
            )}
          </section>

          {/* Chapitre 4 */}
          <section id="atelier-sur-mesure" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>04</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "الصياغة والتفصيل حسب الطلب" : "L'Atelier Partenaire & la Confection Sur-Mesure"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  لأن المجوهرات الشخصية لا تقبل التنازلات، نحن لا نؤمن بالمقاسات الجاهزة الموحدة. تصوغ ورشتنا الشريكة كل خاتم حسب المقاس المطلوب، من 48 إلى 62، بالإضافة إلى كل المقاسات الخاصة عند الطلب.
                </p>
                <p className={styles.sectionBody}>
                  هل تحلمون بنقش مخصص (أحرف أولى، تاريخ مميز)، ترصيع مخصص أو تصميم يلائم حجراً عائلياً خاصاً ؟ نقوم بدراسة مشروعكم مع ورشة الصياغة وتنفيذه في مدة تتراوح بحسب الموديل وتوفر الأحجار.
                </p>
                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « نحن لا نصنع كميات مجهولة الهوية. كل قطعة تغادر طاولة العمل تحمل قصة واسم من سيرتديها. »
                  </blockquote>
                </div>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  Parce qu'un bijou intime ne souffre aucun compromis, nous ne croyons pas aux tailles uniques.
                  Notre atelier partenaire réalise chaque bague sur mesure, du 48 au 62, ainsi que toutes les demi-tailles sur demande.
                </p>
                <p className={styles.sectionBody}>
                  Vous rêvez d'une gravure personnalisée (initiales, date symbolique), d'un pavage spécifique ou d'une monture adaptée
                  à une pierre de famille ? Nous étudions votre projet avec les artisans pour le façonner selon vos désirs.
                </p>
                <div className={styles.pullQuoteWrapper}>
                  <blockquote className={styles.pullQuoteText}>
                    « Nous ne produisons pas des séries anonymes. Chaque pièce qui quitte l'établi porte une histoire et le prénom de celle ou celui qui la portera. »
                  </blockquote>
                </div>
              </>
            )}
          </section>

          {/* Chapitre 5 */}
          <section id="ecrin-authenticite" className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>05</span>
              <h2 className={styles.sectionTitle}>
                {isAr ? "العلبة الفاخرة وتجربة الاستلام" : "L'Écrin & l'Expérience de Réception"}
              </h2>
            </div>
            {isAr ? (
              <>
                <p className={styles.sectionBody}>
                  تبدأ بهجة المجوهرات قبل ارتدائها بكثير. صُممت كل شحنة كتجربة فاخرة تصل مباشرة حتى باب بيتكم:
                </p>
                <p className={styles.sectionBody}>
                  تستقر قطعتكم داخل علبة تقديم صلبة ومميزة ومحفوظة بجراب مخملي أنيق. وتأتي مصحوبة بشهادة الأصالة وبطاقة الضمان، إلى جانب قطعة قماش مايكروفايبر خاصة للصاغة لإعادة البريق والتألق لمجوهراتكم في أي وقت.
                </p>
                <div className={styles.illustrationWrapper}>
                  <Image
                    src="/ecrin-coffret-bijoux-celestia.webp"
                    alt={isAr ? "علبة وصندوق تقديم مجوهرات سيليستيا" : "Écrin et coffret de présentation Bijoux Celestia"}
                    fill
                    sizes="(max-width: 900px) 100vw, 860px"
                    className={styles.illustrationImg}
                  />
                </div>
                <p className={styles.imageCaption}>
                  علبة سيليستيا: توقيع هدية استثنائية، جاهزة لتُهدى وتُخلَّد مدى الحياة.
                </p>
              </>
            ) : (
              <>
                <p className={styles.sectionBody}>
                  L'émotion joaillière commence bien avant de glisser le bijou à son cou ou à son doigt.
                  Chaque envoi est pensé comme une cérémonie privée livrée directement à votre porte :
                </p>
                <p className={styles.sectionBody}>
                  Votre création repose dans un écrin rigide signature texturé, protégée par un pochon de velours protecteur.
                  Elle est accompagnée de son certificat d'authenticité numéroté, de sa carte de garantie et d'une chiffonnette d'orfèvre microfibre
                  spécialement imprégnée pour raviver l'éclat de votre monture à tout moment.
                </p>
                <div className={styles.illustrationWrapper}>
                  <Image
                    src="/ecrin-coffret-bijoux-celestia.webp"
                    alt="Écrin et coffret de présentation Bijoux Celestia"
                    fill
                    sizes="(max-width: 900px) 100vw, 860px"
                    className={styles.illustrationImg}
                  />
                </div>
                <p className={styles.imageCaption}>
                  L'écrin Celestia : la signature d'un présent d'exception, prêt à être offert ou chéri pour la vie.
                </p>
              </>
            )}
          </section>

          {/* ─── Encadré Final : Call to Action ─── */}
          <section className={styles.bottomCtaBox}>
            <h2 className={styles.ctaTitle}>
              {isAr ? "تألقي ببريق الصياغة الراقية." : "Portez l'éclat de notre sélection."}
            </h2>
            <p className={styles.ctaLead}>
              {isAr
                ? "استكشفوا إبداعاتنا المتوفرة أو اطلبوا تفصيل قطعتكم الخاصة مع ورشتنا الشريكة. توصيل مضمون لجميع الـ 58 ولاية في الجزائر والدفع يداً بيد عند الاستلام."
                : "Explorez nos créations disponibles ou confiez-nous la confection de votre bijou sur-mesure avec notre atelier partenaire. Livraison sécurisée dans les 58 wilayas d'Algérie avec paiement à la réception."}
            </p>
            <div className={styles.ctaActions}>
              <Link href="/collection" className={styles.btnPrimary}>
                <span>{isAr ? "استكشاف التشكيلة" : "Découvrir la Collection"}</span>
                {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </Link>
              <a
                href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20je%20souhaite%20commander%20une%20création%20d'atelier."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                <MessageCircle size={14} />
                <span>{isAr ? "الطلب عبر واتساب" : "Commander sur WhatsApp"}</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

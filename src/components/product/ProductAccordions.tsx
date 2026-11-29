"use client";

import React, { useState } from "react";
import styles from "@/StylePages/productDetail.module.css";
import { Article } from "@/services/articles";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ProductAccordionsProps {
  article: Article;
}

export default function ProductAccordions({ article }: ProductAccordionsProps) {
  const { language } = useLanguage();
  const isAr = language === "ar";

  const [openSection, setOpenSection] = useState<string | null>("details");

  const toggleSection = (key: string) => {
    setOpenSection(openSection === key ? null : key);
  };

  const matiereLabel = article.matiere_detail || (isAr ? "فضة 925 أصلية مطلية بالروديوم" : "Argent 925 rhodié massif");
  const pierresText =
    article.pierres_detail ||
    (article.a_des_pierres
      ? (isAr ? "مويسانيت فاخر قصة بريليانت (نقاء VVS1 وبريق يفوق الألماس)" : "Moissanite d'exception taille brillant (Pureté VVS1, éclat supérieur au diamant)")
      : (isAr ? "قطعة مصاغة بدون حجر في ورشتنا" : "Création façonnée sans pierre dans notre atelier"));

  return (
    <div className={styles.accordionsSection}>
      {/* ─── Accordéon 1 : Détails & Composition ─── */}
      <div className={styles.accordionItem}>
        <button
          type="button"
          onClick={() => toggleSection("details")}
          className={styles.accordionHeader}
          aria-expanded={openSection === "details"}
        >
          <span>{isAr ? "التفاصيل والمواد الثمينة" : "Détails & Matières"}</span>
          <span className={styles.accordionIcon}>
            {openSection === "details" ? <Minus size={16} /> : <Plus size={16} />}
          </span>
        </button>
        {openSection === "details" && (
          <div className={styles.accordionBody}>
            <p>• <strong>{isAr ? "المعدن الثمين :" : "Métal précieux :"}</strong> {matiereLabel}</p>
            <p>• <strong>{isAr ? "الترصيع والأحجار :" : "Sertissage :"}</strong> {pierresText}</p>
            {article.poids && (
              <p>• <strong>{isAr ? "الوزن التقديري :" : "Poids indicatif :"}</strong> ~{article.poids} {isAr ? "غ" : "g"}</p>
            )}
            <p>
              • <strong>{isAr ? "الضمان والأصالة :" : "Garantie :"}</strong>{" "}
              {isAr
                ? "ختم فضة 925 الأصلي وشهادة ورشة الصياغة"
                : "Poinçon d'authenticité argent 925 & certificat d'atelier"}
            </p>
          </div>
        )}
      </div>

      {/* ─── Accordéon 2 : Livraison & Modalités ─── */}
      <div className={styles.accordionItem}>
        <button
          type="button"
          onClick={() => toggleSection("livraison")}
          className={styles.accordionHeader}
          aria-expanded={openSection === "livraison"}
        >
          <span>{isAr ? "التوصيل لـ 58 ولاية والآجال" : "Livraison 58 Wilayas & Délais"}</span>
          <span className={styles.accordionIcon}>
            {openSection === "livraison" ? <Minus size={16} /> : <Plus size={16} />}
          </span>
        </button>
        {openSection === "livraison" && (
          <div className={styles.accordionBody}>
            {isAr ? (
              <>
                <p>• <strong>الجزائر وضواحيها :</strong> توصيل آمن وسريع خلال 24 إلى 48 ساعة.</p>
                <p>• <strong>باقي الولايات (58 ولاية) :</strong> شحن سريع خلال 48 إلى 72 ساعة.</p>
                <p>• <strong>الدفع عند الاستلام :</strong> الدفع يداً بيد نقداً عند استلام طردكم.</p>
                <p>• <strong>علبة سيليستيا الأنيقة :</strong> تصل كل قطعة في علبتها الصلبة الفاخرة وجراب مخملي هدية.</p>
              </>
            ) : (
              <>
                <p>• <strong>Alger & périphérie :</strong> Livraison sécurisée sous 24h à 48h.</p>
                <p>• <strong>Autres wilayas (58 wilayas) :</strong> Expédition express sous 48h à 72h.</p>
                <p>• <strong>Paiement à la livraison :</strong> Règlement en espèces à la réception de votre colis.</p>
                <p>• <strong>Écrin signature :</strong> Chaque bijou est livré dans son coffret et sa pochette suédine Celestia.</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* ─── Accordéon 3 : Entretien Joaillerie ─── */}
      <div className={styles.accordionItem}>
        <button
          type="button"
          onClick={() => toggleSection("entretien")}
          className={styles.accordionHeader}
          aria-expanded={openSection === "entretien"}
        >
          <span>{isAr ? "إرشادات العناية بالمجوهرات" : "Conseils d'Entretien"}</span>
          <span className={styles.accordionIcon}>
            {openSection === "entretien" ? <Minus size={16} /> : <Plus size={16} />}
          </span>
        </button>
        {openSection === "entretien" && (
          <div className={styles.accordionBody}>
            {isAr ? (
              <>
                <p>• نظفوا مجوهراتكم برفق بالماء الفاتر وقليل من الصابون، ثم جففوها بقطعة القماش المرفقة.</p>
                <p>• تجنبوا ملامسة العطور المباشرة والكلور والمواد الكيميائية المنزلية.</p>
                <p>• احفظوا القطعة داخل علبتها الأصلية عند عدم ارتدائها لحمايتها من أي خدوش طفيفة.</p>
              </>
            ) : (
              <>
                <p>• Nettoyez délicatement votre bijou à l&apos;eau tiède savonneuse et séchez-le avec la chiffonnette offerte.</p>
                <p>• Évitez le contact prolongé avec parfums, chlore et produits d&apos;entretien corrosifs.</p>
                <p>• Rangez votre création dans son écrin d&apos;origine lorsque vous ne la portez pas pour éviter les micro-rayures.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

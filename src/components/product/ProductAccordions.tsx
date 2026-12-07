"use client";

import React, { useState } from "react";
import styles from "@/StylePages/productDetail.module.css";
import { Article, PierreItem } from "@/services/articles";
import pierresData from "@/data/pierres.json";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ProductAccordionsProps {
  article: Article;
}

const NATURAL_CATEGORY = "Pierres fines & semi-précieuses";

const PIERRES_BY_KEY = new Map<string, { label: string; isNatural: boolean }>();
for (const group of pierresData) {
  const isNatural = group.categorie === NATURAL_CATEGORY;
  for (const stone of group.pierres) {
    PIERRES_BY_KEY.set(stone.id.toLowerCase(), { label: stone.label, isNatural });
    PIERRES_BY_KEY.set(stone.label.toLowerCase(), { label: stone.label, isNatural });
  }
}

const MATIERE_LABELS: Record<string, { fr: string; ar: string }> = {
  argent: { fr: "Argent 925", ar: "فضة 925" },
  or_18k: { fr: "Or 18 carats", ar: "ذهب عيار 18" },
  or_blanc: { fr: "Or blanc", ar: "ذهب أبيض" },
  or_nordique: { fr: "Or nordique", ar: "ذهب نورديك" },
  acier_inoxydable: { fr: "Acier inoxydable", ar: "فولاذ مقاوم للصدأ" },
  autre: { fr: "Alliage joaillier", ar: "معدن صياغة فاخر" },
};

const MCHELEL_LABELS: Record<string, { fr: string; ar: string }> = {
  or_veritable: { fr: "Dorure à l'or véritable", ar: "طلاء بالذهب الحقيقي" },
  or_nordique: { fr: "Finition or nordique", ar: "تشطيب ذهب نورديك" },
  or_rose: { fr: "Dorure or rose", ar: "طلاء بالذهب الوردي" },
  autre: { fr: "Finition spéciale d'atelier", ar: "تشطيب خاص من الورشة" },
};

function formatTypePierres(
  typePierres: Article["type_pierres"],
  isAr: boolean
): { text: string; baseNames: string[] } {
  if (!Array.isArray(typePierres) || typePierres.length === 0) {
    return { text: "", baseNames: [] };
  }

  const baseNames: string[] = [];
  const formatted = typePierres
    .map((p: PierreItem | string) => {
      const rawKey = typeof p === "string" ? p.trim() : p?.id || p?.label || "";
      if (!rawKey) return "";

      const meta =
        PIERRES_BY_KEY.get(rawKey.toLowerCase()) ||
        (typeof p !== "string" && p?.label ? PIERRES_BY_KEY.get(p.label.toLowerCase()) : undefined);

      const baseLabel = (typeof p !== "string" && p?.label) || meta?.label || rawKey;
      baseNames.push(baseLabel.toLowerCase());

      const details: string[] = [];
      if (typeof p !== "string" && p?.carat && !/\bct\b/i.test(baseLabel)) {
        details.push(`${p.carat} ${isAr ? "قيراط" : "ct"}`);
      }
      if (meta?.isNatural && !/naturel/i.test(baseLabel)) {
        details.push(isAr ? "حجر طبيعي" : "gemme naturelle");
      }

      return details.length > 0 ? `${baseLabel} (${details.join(", ")})` : baseLabel;
    })
    .filter(Boolean)
    .join(", ");

  return { text: formatted, baseNames };
}

export default function ProductAccordions({ article }: ProductAccordionsProps) {
  const { language } = useLanguage();
  const isAr = language === "ar";

  const [openSection, setOpenSection] = useState<string | null>("details");

  const toggleSection = (key: string) => {
    setOpenSection(openSection === key ? null : key);
  };

  const matiereBase = article.matiere ? MATIERE_LABELS[article.matiere] : undefined;
  const matiereLabel =
    article.matiere_detail?.trim() ||
    (matiereBase ? (isAr ? matiereBase.ar : matiereBase.fr) : isAr ? "فضة 925 أصلية" : "Argent 925 massif");

  const mchelelBase =
    article.mchelel && article.mchelel !== "aucun" ? MCHELEL_LABELS[article.mchelel] : undefined;
  const mchelelDetail = article.mchelel_detail?.trim();
  const mchelelText = mchelelBase
    ? mchelelDetail
      ? `${isAr ? mchelelBase.ar : mchelelBase.fr} (${mchelelDetail})`
      : isAr
      ? mchelelBase.ar
      : mchelelBase.fr
    : mchelelDetail || "";

  const { text: typePierresText, baseNames: stoneBaseNames } = formatTypePierres(article.type_pierres, isAr);
  const pierresDetail = article.pierres_detail?.trim() || "";
  const detailCoversStones =
    stoneBaseNames.length > 0 &&
    stoneBaseNames.some((name) => pierresDetail.toLowerCase().includes(name));

  const combinedPierres =
    typePierresText && pierresDetail
      ? detailCoversStones
        ? pierresDetail
        : `${typePierresText} — ${pierresDetail}`
      : typePierresText || pierresDetail;

  const hasAnyStone = Boolean(article.a_des_pierres || combinedPierres);
  const pierresText = combinedPierres
    ? combinedPierres
    : hasAnyStone
    ? isAr
      ? "أحجار مرصعة بعناية في الورشة"
      : "Pierres fines serties en atelier"
    : isAr
    ? "قطعة مصاغة بدون حجر، تبرز نقاء المعدن"
    : "Création sans pierre, travaillée sur le métal";

  const isMoissanite = `${typePierresText} ${pierresDetail} ${article.description || ""}`
    .toLowerCase()
    .includes("moissanite");

  const garantieText = isMoissanite
    ? isAr
      ? "ختم فضة 925 الأصلي وشهادة الأصالة GRA"
      : "Poinçon d'authenticité argent 925 & certificat GRA"
    : article.matiere === "argent" || !article.matiere
    ? isAr
      ? "ختم فضة 925 الأصلي وضمان ورشة الصياغة"
      : "Poinçon d'authenticité argent 925 & garantie atelier"
    : isAr
    ? "شهادة الأصالة وضمان ورشة الصياغة"
    : "Garantie d'authenticité de l'atelier";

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
            <p>• <strong>{isAr ? "المعدن الرئيسي :" : "Matière principale :"}</strong> {matiereLabel}</p>
            {mchelelText && (
              <p>• <strong>{isAr ? "الطلاء والتشطيب :" : "Dorure & finition :"}</strong> {mchelelText}</p>
            )}
            <p>• <strong>{isAr ? "الأحجار والترصيع :" : "Pierres & gemmes :"}</strong> {pierresText}</p>
            {article.poids && Number(article.poids) > 0 && (
              <p>• <strong>{isAr ? "الوزن التقديري :" : "Poids indicatif :"}</strong> ~{article.poids} {isAr ? "غ" : "g"}</p>
            )}
            <p>
              • <strong>{isAr ? "المقاس والتفصيل :" : "Taille & confection :"}</strong>{" "}
              {isAr
                ? "مقاس قابل للتعديل ويُصاغ حسب الطلب في ورشتنا"
                : "Ajustable à votre mesure et confectionné en atelier"}
            </p>
            <p>
              • <strong>{isAr ? "الضمان والأصالة :" : "Garantie :"}</strong> {garantieText}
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

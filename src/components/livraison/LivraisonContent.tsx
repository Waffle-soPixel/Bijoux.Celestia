"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Banknote, MapPin, Search, X, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import styles from "@/StylePages/livraison.module.css";
import { ANDERSON_WILAYAS } from "@/data/wilayasLivraison";
import { useLanguage } from "@/context/LanguageContext";

const POPULAR_WILAYAS_FR = ["Alger", "Oran", "Constantine", "Sétif", "Blida", "Tizi Ouzou", "Annaba", "Tlemcen"];
const POPULAR_WILAYAS_AR = ["الجزائر العاصمة", "وهران", "قسنطينة", "سطيف", "البليدة", "تيزي وزو", "عنابة", "تلمسان"];

export default function LivraisonContent() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";
  const popularWilayas = isAr ? POPULAR_WILAYAS_AR : POPULAR_WILAYAS_FR;

  const [search, setSearch] = useState("");

  const filteredWilayas = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ANDERSON_WILAYAS;
    return ANDERSON_WILAYAS.filter(
      (w) =>
        w.nom.toLowerCase().includes(q) ||
        w.nomAr.includes(q) ||
        w.code.toString().includes(q)
    );
  }, [search]);

  return (
    <div className={styles.pageContainer} dir={dir}>
      {/* ─── Hero Éditorial ─── */}
      <section className={styles.heroSection}>
        <span className={styles.categoryTag}>
          {isAr ? "الشحن وضمان سلامة الطرد" : "Expédition & Sécurité d'Atelier"}
        </span>
        <h1 className={styles.editorialTitle}>
          {isAr ? "توصيل لـ 58 ولاية والدفع عند الاستلام." : "Livraison 58 Wilayas & Paiement à la Réception."}
        </h1>
        <p className={styles.editorialLead}>
          {isAr ? (
            <>
              لضمان توصيل آمن وسريع في كل ربوع الجزائر، نعمل حصرياً مع شريكنا اللوجستي المعتمد <strong>أندرسون (Anderson)</strong>. ويكون الدفع يداً بيد نقداً مع عامل التوصيل عند استلام طردكم المغلق.
            </>
          ) : (
            <>
              Pour vous garantir un acheminement fiable et rapide dans toute l'Algérie, nous travaillons
              exclusivement avec notre partenaire logistique <strong>Anderson</strong>. Le règlement s'effectue en main propre
              au livreur lors de la réception de votre colis scellé.
            </>
          )}
        </p>

        {/* Badges de Réassurance */}
        <div className={styles.badgeRow}>
          <span className={styles.pillBadge}>
            <Truck size={13} />
            <span>{isAr ? "الناقل الرسمي: أندرسون لوجيستيك" : "Transporteur Officiel : Anderson Logistique"}</span>
          </span>
          <span className={styles.pillBadge}>
            <Banknote size={13} />
            <span>{isAr ? "الدفع يداً بيد نقداً (Cash on Delivery)" : "Paiement Main à la Main (Cash on Delivery)"}</span>
          </span>
          <span className={styles.pillBadge}>
            <MapPin size={13} />
            <span>{isAr ? "تغطية كاملة لـ 58 ولاية" : "58 Wilayas Couvertes"}</span>
          </span>
          <span className={styles.pillBadge}>
            <ShieldCheck size={13} />
            <span>{isAr ? "طرد مغلق ومؤمن" : "Colis Scellé & Assuré"}</span>
          </span>
        </div>
      </section>

      {/* ─── Conteneur Central ─── */}
      <div className={styles.mainWrapper}>
        {/* ─── 3 Piliers de Réassurance ─── */}
        <section className={styles.cardsGrid}>
          <div className={styles.cardItem}>
            <div className={styles.cardIconCircle}>
              <Banknote size={18} />
            </div>
            <h3 className={styles.cardTitle}>
              {isAr ? "الدفع يداً بيد عند الاستلام" : "Paiement Main à la Main"}
            </h3>
            <p className={styles.cardText}>
              {isAr
                ? "لا يلزم أي دفع إلكتروني مسبق. تدفعون مباشرة لعامل التوصيل نقداً بالدينار لحظة تسلم طردكم يداً بيد."
                : "Aucun paiement en ligne requis. Vous réglez directement le livreur en espèces au moment où il vous remet votre colis en main propre."}
            </p>
          </div>

          <div className={styles.cardItem}>
            <div className={styles.cardIconCircle}>
              <Truck size={18} />
            </div>
            <h3 className={styles.cardTitle}>
              {isAr ? "خياران للتوصيل حسب رغبتكم" : "Deux modes au choix"}
            </h3>
            <p className={styles.cardText}>
              {isAr ? (
                <>
                  استلموا مجوهراتكم براحة <strong>حتى باب منزلكم</strong>، أو اختاروا الاستلام من <strong>مكتب أندرسون (Stop-Desk)</strong> لمرونة أكبر وتكلفة أقل.
                </>
              ) : (
                <>
                  Recevez votre bijou confortablement <strong>à domicile</strong>, ou choisissez la livraison <strong>en bureau Anderson (Stop-Desk)</strong> pour plus de discrétion et un tarif allégé.
                </>
              )}
            </p>
          </div>

          <div className={styles.cardItem}>
            <div className={styles.cardIconCircle}>
              <ShieldCheck size={18} />
            </div>
            <h3 className={styles.cardTitle}>
              {isAr ? "أمان تام وحماية العلبة" : "Sécurité & Écrin Préservé"}
            </h3>
            <p className={styles.cardText}>
              {isAr
                ? "يُنقل إبداعكم داخل غلاف صلب ومحكم الإغلاق، لحماية علبة القطيفة وشهادة الأصالة من أي صدمات."
                : "Votre création voyage dans un emballage rigide et scellé, protégeant l'écrin de velours et son certificat d'authenticité de tout choc."}
            </p>
          </div>
        </section>

        {/* ─── Section Tableau & Recherche ─── */}
        <section className={styles.tableSection}>
          <div className={styles.sectionHeaderRow}>
            <div>
              <h2 className={styles.sectionHeading}>
                {isAr ? "التسعيرة الرسمية لأندرسون حسب كل ولاية" : "Tarifs officiels Anderson par Wilaya"}
              </h2>
              <p className={styles.sectionSub}>
                {isAr
                  ? "ابحثوا عن ولايتكم لمعرفة سعر التوصيل الدقيق والمدة التقديرية للوصول."
                  : "Recherchez votre wilaya pour connaître le tarif exact et le délai estimé d'acheminement."}
              </p>
            </div>

            {/* Barre de recherche */}
            <div className={styles.searchFilterWrapper}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? "ابحث عن ولايتك (مثال: الجزائر، وهران)..." : "Tapez votre wilaya (ex: Alger, Oran)..."}
                className={styles.searchInput}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className={styles.clearBtn}
                  aria-label={isAr ? "مسح البحث" : "Effacer la recherche"}
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Raccourcis Wilayas populaires */}
          <div className={styles.quickWilayasRow}>
            <span className={styles.quickLabel}>{isAr ? "بحث سريع :" : "Recherche rapide :"}</span>
            {popularWilayas.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setSearch(w)}
                className={styles.quickBtn}
              >
                {w}
              </button>
            ))}
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className={styles.quickBtn}
                style={{ fontStyle: "italic" }}
              >
                {isAr ? "إظهار كل الولايات (58)" : "Tout réafficher (58)"}
              </button>
            )}
          </div>

          {/* Tableau */}
          <div className={styles.tableContainer}>
            <table className={styles.wilayaTable}>
              <thead>
                <tr>
                  <th>{isAr ? "الرقم" : "N°"}</th>
                  <th>{isAr ? "الولاية" : "Destination (Wilaya)"}</th>
                  <th>{isAr ? "المدة المقدرة" : "Délai Estimé"}</th>
                  <th>{isAr ? "سعر التوصيل للمنزل" : "Tarif à Domicile"}</th>
                  <th>{isAr ? "سعر التوصيل للمكتب (Stop-Desk)" : "Tarif Bureau (Stop-Desk)"}</th>
                </tr>
              </thead>
              <tbody>
                {filteredWilayas.length > 0 ? (
                  filteredWilayas.map((w) => (
                    <tr key={w.code}>
                      <td style={{ color: "#a89f91", fontVariantNumeric: "tabular-nums" }}>
                        {String(w.code).padStart(2, "0")}
                      </td>
                      <td className={styles.wilayaNameCell}>
                        {isAr ? w.nomAr : w.nom}
                      </td>
                      <td>{isAr ? w.delaiAr : w.delai}</td>
                      <td>
                        <span className={styles.priceTag}>
                          {w.domicile} {isAr ? "د.ج" : "DA"}
                        </span>
                      </td>
                      <td>
                        {w.bureau !== null ? (
                          <span className={styles.priceTag}>
                            {w.bureau} {isAr ? "د.ج" : "DA"}
                          </span>
                        ) : (
                          <span className={styles.notAvailable}>
                            {isAr ? "غير متوفر" : "Non disponible"}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", padding: "30px", color: "#767676" }}>
                      {isAr
                        ? `لا توجد ولاية مطابقة لـ « ${search} ».`
                        : `Aucune wilaya ne correspond à « ${search} ».`}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── Encadré Comment se déroule la réception ─── */}
        <section className={styles.processBox}>
          <h2 className={styles.processTitle}>
            {isAr ? "كيف تسير مرحلة التوصيل والاستلام ؟" : "Comment se passe votre livraison ?"}
          </h2>
          <div className={styles.processSteps}>
            <div className={styles.stepBlock}>
              <span className={styles.stepNum}>01</span>
              <h3 className={styles.stepHeading}>
                {isAr ? "اتصال من موزع أندرسون" : "Appel du livreur Anderson"}
              </h3>
              <p className={styles.stepDesc}>
                {isAr
                  ? "صباح يوم التوصيل، يتصل بكم عون شركة أندرسون هاتفياً لتحديد وقت مناسب وتأكيد العنوان."
                  : "Le matin de la livraison, l'agent Anderson vous contacte par téléphone pour convenir de l'heure et vérifier votre adresse."}
              </p>
            </div>

            <div className={styles.stepBlock}>
              <span className={styles.stepNum}>02</span>
              <h3 className={styles.stepHeading}>
                {isAr ? "التسليم يداً بيد" : "Remise en main propre"}
              </h3>
              <p className={styles.stepDesc}>
                {isAr
                  ? "يصل الموزع إلى باب منزلكم (أو يستقبلكم في فرع المكتب إذا اخترتم التوصيل للمكتب)."
                  : "Le livreur se présente à votre porte (ou vous accueille à l'agence si vous avez choisi l'option Bureau)."}
              </p>
            </div>

            <div className={styles.stepBlock}>
              <span className={styles.stepNum}>03</span>
              <h3 className={styles.stepHeading}>
                {isAr ? "الدفع نقداً واستلام الوصل" : "Règlement en espèces"}
              </h3>
              <p className={styles.stepDesc}>
                {isAr
                  ? "تدفعون المبلغ المحدد لطلبيتكم نقداً بالدينار وتتسلمون وصل الاستلام الرسمي."
                  : "Vous réglez le montant exact de votre commande en espèces et recevez votre reçu officiel de livraison."}
              </p>
            </div>
          </div>
        </section>

        {/* ─── Encadré Final : Call to Action ─── */}
        <section className={styles.bottomCtaBox}>
          <h2 className={styles.ctaTitle}>
            {isAr ? "ترغبون في قطعة من سيليستيا في بيتكم ؟" : "Envie d'une création Celestia chez vous ?"}
          </h2>
          <p className={styles.ctaLead}>
            {isAr
              ? "استكشفوا تشكيلتنا من الفضة 925 والمويسانيت أو تواصلوا معنا مباشرة لطلب تفصيل خاص."
              : "Explorez notre collection en argent 925 et moissanite ou échangez directement avec nous pour une commande personnalisée."}
          </p>
          <div className={styles.ctaActions}>
            <Link href="/collection" className={styles.btnPrimary}>
              <span>{isAr ? "زيارة المتجر" : "Découvrir la Boutique"}</span>
              {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
            </Link>
            <a
              href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'ai%20une%20question%20concernant%20la%20livraison%20dans%20ma%20wilaya."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              <MessageCircle size={14} />
              <span>{isAr ? "استفسار عن التوصيل عبر واتساب" : "Poser une question sur WhatsApp"}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

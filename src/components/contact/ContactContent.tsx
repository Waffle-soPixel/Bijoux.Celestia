"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Send,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import styles from "@/StylePages/contact.module.css";
import MiniFaqSection from "@/components/home/MiniFaqSection";
import { useLanguage } from "@/context/LanguageContext";

function InstagramIcon({ size = 16, className }: { size?: number; className?: string }) {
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
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactContent() {
  const { language, dir } = useLanguage();
  const isAr = language === "ar";

  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    telephone: "",
    sujet: "support",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      isAr
        ? `مرحباً سيليستيا،\nالاسم: ${formData.prenom} ${formData.nom}\nالهاتف: ${formData.telephone}\nالموضوع: ${formData.sujet}\n\nالرسالة: ${formData.message}`
        : `Bonjour Celestia,\n` +
          `Nom: ${formData.prenom} ${formData.nom}\n` +
          `Téléphone: ${formData.telephone}\n` +
          `Motif: ${formData.sujet}\n\n` +
          `Message: ${formData.message}`
    );
    return `https://wa.me/213557326658?text=${text}`;
  };

  return (
    <div className={styles.pageContainer} dir={dir}>
      <div className={styles.container}>
        {/* ══════════════════════════════════════════════════════════════════
            SECTION 1 : En-tête + Formulaire (Top Split)
            ══════════════════════════════════════════════════════════════════ */}
        <section className={styles.topSection}>
          {/* Colonne Gauche */}
          <div className={styles.leftCol}>
            <span className={styles.categoryTag}>
              {isAr ? "متجر إلكتروني وورشة صياغة شريكة" : "Maison E-commerce & Atelier Partenaire"}
            </span>
            <h1 className={styles.mainTitle}>
              {isAr ? "تواصلوا مع دار سيليستيا." : "Contactez notre Maison."}
            </h1>
            <p className={styles.leadText}>
              {isAr ? (
                <>
                  سيليستيا هي دار مجوهرات عبر الإنترنت. نصمم إبداعاتنا ونتعاون عن قرب <strong>مع ورشة صاغة شركاء</strong> لصياغة كل قطعة من الفضة 925 المطلية بالروديوم والمويسانيت. راسلونا لأي استفسار، متابعة طلب أو تفصيل خاص.
                </>
              ) : (
                <>
                  Celestia est une maison de joaillerie en ligne. Nous concevons nos pièces et collaborons
                  étroitement <strong>AVEC notre atelier d'orfèvres partenaires</strong> pour façonner chaque bijou
                  en argent 925 rhodié et moissanite. Écrivez-nous pour toute question, suivi de commande ou création personnalisée.
                </>
              )}
            </p>

            {/* Coordonnées Rapides */}
            <div className={styles.directContactsRow}>
              <a
                href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'aimerais%20des%20renseignements."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLine}
              >
                <MessageCircle size={16} className={styles.contactIcon} />
                <span>
                  {isAr ? "واتساب الرئيسي : " : "WhatsApp Principal : "}
                  <strong>0557 32 66 58</strong>
                </span>
                <span className={styles.badgePrimary}>{isAr ? "مباشر" : "Direct"}</span>
              </a>

              <a
                href="https://wa.me/213541789699?text=Bonjour%20Celestia,%20j'aimerais%20des%20renseignements."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLine}
              >
                <Phone size={16} className={styles.contactIcon} />
                <span>
                  {isAr ? "واتساب خدمة العملاء : " : "WhatsApp Support : "}
                  <strong>0541 78 96 99</strong>
                </span>
                <span className={styles.badgeSecondary}>{isAr ? "الخط 2" : "Ligne 2"}</span>
              </a>

              <a
                href="https://ig.me/m/bijoux.celestia"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLine}
              >
                <InstagramIcon size={16} className={styles.contactIcon} />
                <span>
                  {isAr ? "رسائل انستغرام : " : "Instagram DM : "}
                  <strong>@bijoux.celestia</strong>
                </span>
              </a>
            </div>

            {/* 3 Sous-Colonnes d'information */}
            <div className={styles.subColsGrid}>
              <div className={styles.subColItem}>
                <h3 className={styles.subColTitle}>
                  {isAr ? "خدمة العملاء" : "Customer Support"}
                </h3>
                <p className={styles.subColText}>
                  {isAr
                    ? "سؤال حول المقاس، متابعة شحن أندرسون أو استلام طلبيتكم ؟ فريقنا يرافقكم مباشرة."
                    : "Une question sur votre taille, le suivi d'expédition Anderson ou votre livraison ? Notre équipe vous accompagne en direct."}
                </p>
              </div>

              <div className={styles.subColItem}>
                <h3 className={styles.subColTitle}>
                  {isAr ? "الآراء والاقتراحات" : "Feedback & Suggestions"}
                </h3>
                <p className={styles.subColText}>
                  {isAr
                    ? "رأيكم يهمنا جداً. شاركونا انطباعاتكم والتصاميم التي تودون رؤيتها في تشكيلاتنا القادمة."
                    : "Votre avis est essentiel. Partagez-nous vos impressions et les créations que vous aimeriez voir dans nos prochaines collections."}
                </p>
              </div>

              <div className={styles.subColItem}>
                <h3 className={styles.subColTitle}>
                  {isAr ? "مشاريع حسب الطلب" : "Projets Sur-Mesure"}
                </h3>
                <p className={styles.subColText}>
                  {isAr
                    ? "خواتم خطوبة، نقوش شخصية أو تصميمات مخصصة تُصاغ مع ورشتنا الشريكة في مهلة متفق عليها."
                    : "Bagues de fiançailles, gravures intimes ou montures personnalisées forgées avec notre atelier partenaire en 10 à 14 jours."}
                </p>
              </div>
            </div>
          </div>

          {/* Colonne Droite : Formulaire */}
          <div className={styles.formCard}>
            <div>
              <h2 className={styles.formCardTitle}>
                {isAr ? "راسلوا الورشة والفريق" : "Écrivez à l'Atelier"}
              </h2>
              <p className={styles.formCardSub}>
                {isAr
                  ? "املؤوا هذا النموذج للتواصل المباشر مع مستشارينا."
                  : "Remplissez ce formulaire pour un contact direct avec nos conseillers."}
              </p>
            </div>

            {submitted ? (
              <div className={styles.successAlert}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <CheckCircle2 size={18} />
                  <strong>{isAr ? "تم تجهيز رسالتكم بنجاح !" : "Message préparé avec succès !"}</strong>
                </div>
                <p style={{ margin: 0 }}>
                  {isAr
                    ? "للحصول على رد فوري من فريقنا، يمكنكم إرسال طلبكم مباشرة عبر واتساب الرسمي:"
                    : "Pour obtenir une réponse immédiate de notre équipe, vous pouvez transmettre directement votre demande sur notre WhatsApp officiel :"}
                </p>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappForwardBtn}
                >
                  <MessageCircle size={14} />
                  <span>{isAr ? "إرسال عبر واتساب (0557 32 66 58)" : "Envoyer sur WhatsApp (0557 32 66 58)"}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.nameRow}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="prenom" className={styles.fieldLabel}>
                      {isAr ? "الاسم" : "Prénom"}
                    </label>
                    <input
                      id="prenom"
                      type="text"
                      required
                      placeholder={isAr ? "اسمكم الشخصي" : "Votre prénom"}
                      value={formData.prenom}
                      onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                      className={styles.inputField}
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="nom" className={styles.fieldLabel}>
                      {isAr ? "اللقب" : "Nom"}
                    </label>
                    <input
                      id="nom"
                      type="text"
                      required
                      placeholder={isAr ? "اللقب العائلي" : "Votre nom"}
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className={styles.inputField}
                    />
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="telephone" className={styles.fieldLabel}>
                    {isAr ? "رقم الهاتف (+213)" : "Numéro de Téléphone (+213)"}
                  </label>
                  <input
                    id="telephone"
                    type="tel"
                    required
                    placeholder="05 / 06 / 07 ..."
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className={styles.inputField}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="sujet" className={styles.fieldLabel}>
                    {isAr ? "موضوع الرسالة" : "Motif de votre message"}
                  </label>
                  <select
                    id="sujet"
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    className={styles.selectField}
                  >
                    <option value="support">
                      {isAr ? "خدمة العملاء ومتابعة الطلبات" : "Service client & Suivi de commande"}
                    </option>
                    <option value="taille">
                      {isAr ? "مساعدة في اختيار مقاس الخاتم" : "Aide au choix de la taille de bague"}
                    </option>
                    <option value="sur-mesure">
                      {isAr ? "مشروع تفصيل حسب الطلب أو تخصيص" : "Projet sur-mesure ou personnalisation"}
                    </option>
                    <option value="feedback">
                      {isAr ? "اقتراحات وانطباعات" : "Feedback & Suggestion"}
                    </option>
                    <option value="autre">
                      {isAr ? "طلب آخر" : "Autre demande"}
                    </option>
                  </select>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="message" className={styles.fieldLabel}>
                    {isAr ? "رسالتكم" : "Votre message"}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder={isAr ? "صفوا طلبكم أو استفساركم بالتفصيل..." : "Détaillez votre demande ou votre projet..."}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={styles.textareaField}
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <Send size={14} />
                  <span>{isAr ? "إرسال طلبي" : "Transmettre ma demande"}</span>
                </button>

                <p className={styles.formDisclaimer}>
                  {isAr
                    ? "معلوماتكم سرية تماماً وتُستخدم فقط للإجابة على استفساركم."
                    : "Vos informations sont strictement confidentielles et utilisées uniquement pour répondre à votre demande."}
                </p>
              </form>
            )}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 2 : Localisation & Présence Institutionnelle
            ══════════════════════════════════════════════════════════════════ */}
        <section className={styles.locationSection}>
          {/* Carte Google Maps */}
          <div className={styles.mapWrapper}>
            <iframe
              title="Localisation Celestia Bijoux Alger Centre"
              src="https://maps.google.com/maps?q=Alger+Centre,+Alger&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className={styles.mapIframe}
              loading="lazy"
              allowFullScreen
            />
            <div className={styles.mapFloatingCard}>
              <div className={styles.mapCardInfo}>
                <h4 className={styles.mapBrandName}>Celestia Bijoux</h4>
                <p className={styles.mapAddressShort}>Q382+HW Alger Centre, Algérie</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Q382%2BHW+Alger"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.openMapsLink}
              >
                <span>{isAr ? "فتح في الخرائط" : "Ouvrir dans Maps"}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Explications Présence & Marque */}
          <div className={styles.locationDetails}>
            <span className={styles.categoryTag}>
              {isAr ? "حضور علامتنا" : "Notre Présence"}
            </span>
            <h2 className={styles.locationTitle}>
              {isAr ? "المقر في الجزائر الوسطى." : "Situé à Alger Centre."}
            </h2>

            <div className={styles.locationNoticeBox}>
              <p className={styles.noticeText}>
                {isAr ? (
                  <>
                    <strong>تنبيه هام :</strong> سيليستيا هي <strong>دار مجوهرات وتجارة إلكترونية</strong>. هذا العنوان يمثل المقر والحضور الإداري لعلامتنا التجارية، <strong>وليس محلاً تجارياً لاستقبال الزوار</strong>. مجوهراتنا تُصاغ بالتعاون المباشر مع ورشة صاغة شركاء وتُشحن مباشرة إلى باب منزلكم في الـ 58 ولاية.
                  </>
                ) : (
                  <>
                    <strong>Important :</strong> Celestia est une <strong>maison joaillière e-commerce</strong>. Cette adresse
                    correspond au siège et à l'ancrage institutionnel de notre marque, <strong>et non à un magasin physique recevant du public</strong>.
                    Nos bijoux sont forgés en collaboration directe avec notre atelier d'orfèvres et expédiés directement chez vous dans les 58 wilayas.
                  </>
                )}
              </p>
            </div>

            <div className={styles.locationMetaList}>
              <div className={styles.locationMetaItem}>
                <MapPin size={18} className={styles.metaIcon} />
                <div className={styles.metaContent}>
                  <h4 className={styles.metaTitle}>
                    {isAr ? "الرمز الجغرافي (Plus Code)" : "Repère géographique (Plus Code)"}
                  </h4>
                  <p className={styles.metaDesc}>Q382+HW Alger Centre, Alger, Algérie</p>
                </div>
              </div>

              <div className={styles.locationMetaItem}>
                <Clock size={18} className={styles.metaIcon} />
                <div className={styles.metaContent}>
                  <h4 className={styles.metaTitle}>
                    {isAr ? "مواعيد عمل خدمة العملاء" : "Disponibilité du Support Client"}
                  </h4>
                  <p className={styles.metaDesc}>
                    {isAr
                      ? "السبت إلى الخميس : 09:00 صباحاً – 07:00 مساءً (واتساب وانستغرام)"
                      : "Samedi au Jeudi : 09h00 – 19h00 (WhatsApp & Instagram DM)"}
                  </p>
                </div>
              </div>

              <div className={styles.locationMetaItem}>
                <ShieldCheck size={18} className={styles.metaIcon} />
                <div className={styles.metaContent}>
                  <h4 className={styles.metaTitle}>
                    {isAr ? "الشحن لـ 58 ولاية" : "Expédition 58 Wilayas"}
                  </h4>
                  <p className={styles.metaDesc}>
                    {isAr
                      ? "توصيل للمنزل أو المكتب مع أندرسون لوجيستيك والدفع يداً بيد."
                      : "Livraison à domicile ou bureau avec Anderson Logistique & paiement main à main."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 3 : Questions Fréquentes (Identique Home)
            ══════════════════════════════════════════════════════════════════ */}
        <div className={styles.faqSectionWrapper}>
          <MiniFaqSection />
        </div>
      </div>
    </div>
  );
}

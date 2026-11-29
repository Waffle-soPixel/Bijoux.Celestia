"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "@/StylePages/productDetail.module.css";
import { Article } from "@/services/articles";
import { MessageCircle, Check } from "lucide-react";

interface ProductActionsProps {
  article: Article;
}

export default function ProductActions({ article }: ProductActionsProps) {
  // Liste complète de toutes les tailles réalisables sur-mesure en atelier
  const ringSizes = [
    "48", "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60", "62", "Sur-mesure"
  ];
  const necklaceSizes = ["38 cm", "40 cm", "42 cm", "45 cm", "50 cm", "55 cm", "60 cm", "Sur-mesure"];
  const braceletSizes = ["15 cm", "16 cm", "17 cm", "18 cm", "19 cm", "20 cm", "Sur-mesure"];

  const catKey = (article.categorie || "bague").toLowerCase();
  const availableSizes =
    catKey === "bague"
      ? ringSizes
      : catKey === "collier"
      ? necklaceSizes
      : catKey === "bracelet"
      ? braceletSizes
      : ["Taille unique", "Sur-mesure"];

  const [selectedSize, setSelectedSize] = useState<string>(
    catKey === "bague" ? "52" : availableSizes[0]
  );
  const [customSize, setCustomSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const displayPrice =
    article.en_promo && article.prix_promo ? article.prix_promo : article.prix_vente;

  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat("fr-DZ").format(price)} DA`;

  const finalSize =
    selectedSize === "Sur-mesure" && customSize.trim() ? customSize.trim() : selectedSize;

  // Texte complet de la commande pour l'atelier
  const orderText = `Bonjour Celestia, je souhaite commander la création :\n• ${article.nom} (${formatPrice(displayPrice)})\n• Taille : ${finalSize}\n• Quantité : ${quantity}\n\nMerci de me confirmer la disponibilité et les modalités de livraison dans ma wilaya.`;

  // Lien Instagram officiel vers @bijoux.celestia
  const instagramProfileUrl = "https://ig.me/m/bijoux.celestia";

  // Lien WhatsApp avec message pré-rempli
  const whatsappNumber = "213557326658";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText)}`;

  // Copie robuste synchrone + asynchrone puis ouverture directe
  const copyOrderText = () => {
    // 1. Tenter l'API Clipboard moderne
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(orderText).catch(() => {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 5000);
  };

  const fallbackCopy = () => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = orderText;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    } catch {
      // Ignorer si bloqué
    }
  };

  const handleInstagramClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    copyOrderText();
    // Ouvrir le profil Instagram officiel dans un nouvel onglet
    window.open(instagramProfileUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.actionBlock}>
      {/* ─── Sélecteur de Taille (Toutes les tailles atelier) ─── */}
      <div className={styles.sizeSection}>
        <div className={styles.sizeHeader}>
          <span className={styles.sizeLabel}>
            Taille : <strong>{finalSize}</strong>
          </span>
          <Link href="/guide-taille" className={styles.guideTailleLink}>
            Guide des tailles
          </Link>
        </div>

        {/* Menu déroulant pour toutes les tailles */}
        <div className={styles.sizeSelectWrapper}>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className={styles.sizeSelect}
            aria-label="Sélectionner votre taille"
          >
            {availableSizes.map((size) => (
              <option key={size} value={size}>
                {size === "Sur-mesure" ? "Taille sur-mesure (préciser)" : `Taille ${size}`}
              </option>
            ))}
          </select>
          <span className={styles.sizeSelectArrow} aria-hidden="true">▾</span>
        </div>

        {/* Champ texte si sur-mesure est sélectionné */}
        {selectedSize === "Sur-mesure" && (
          <input
            type="text"
            placeholder="Ex: 53.5 ou tour de doigt en mm"
            value={customSize}
            onChange={(e) => setCustomSize(e.target.value)}
            className={styles.customSizeInput}
          />
        )}
      </div>

      {/* ─── Quantité + Commander sur Instagram ─── */}
      <div className={styles.quantityRow}>
        <div className={styles.quantityControl}>
          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Diminuer quantité"
          >
            −
          </button>
          <span className={styles.qtyValue}>{quantity}</span>
          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            aria-label="Augmenter quantité"
          >
            +
          </button>
        </div>

        {/* Bouton Principal : Commander sur Instagram */}
        <a
          href={instagramProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleInstagramClick}
          className={styles.instagramBtn}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          Commander sur Instagram
        </a>
      </div>

      {/* Notification de copie du message pour Instagram */}
      {copiedNotice && (
        <div className={styles.copyNotice}>
          <Check size={13} strokeWidth={2.5} /> Message copié ! Collez-le dans votre message à @bijoux.celestia.
        </div>
      )}

      {/* Bouton Secondaire : Commander via WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappBtn}
      >
        <MessageCircle size={15} />
        Commander via WhatsApp (Message prêt)
      </a>
    </div>
  );
}

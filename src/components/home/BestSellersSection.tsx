"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Article, CollectionItem } from "@/services/articles";
import { getPublicStorageUrl } from "@/lib/supabase";
import styles from "@/StylePages/bestSellers.module.css";

interface BestSellersSectionProps {
  articles: Article[];
  collections?: CollectionItem[];
}

export default function BestSellersSection({ articles, collections = [] }: BestSellersSectionProps) {
  const { t, language } = useLanguage();

  // Collections affichées (depuis Supabase ou fallback local)
  const displayedCollections = collections.length > 0 ? collections : [
    { id: 1, nom: language === "ar" ? "تشكيلة الخواتم" : "Collection Bagues", slug: "bagues", image: "/rieen.jfif" },
    { id: 2, nom: language === "ar" ? "تشكيلة القلائد" : "Collection Colliers", slug: "colliers", image: "/rieen.jfif" },
    { id: 3, nom: language === "ar" ? "تفصيل حسب الطلب" : "Sur-Mesure Céleste", slug: "sur-mesure", image: "/rieen.jfif" },
  ];

  // Formatage prix en Dinars Algériens
  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat("fr-DZ").format(price)} ${t.common.currency}`;

  const getImageSrc = (article: Article) => {
    if (article.images && article.images.length > 0 && article.images[0]) {
      return getPublicStorageUrl(article.images[0]);
    }
    if (article.image) return getPublicStorageUrl(article.image);
    return "/bague-argent-925-moissanite-celestia.jfif";
  };

  const getCollectionImageSrc = (col: CollectionItem) =>
    col.image ? getPublicStorageUrl(col.image) : "/bague-argent-925-moissanite-celestia.jfif";

  const getCollectionHref = (col: CollectionItem) => {
    if (col.slug === "sur-mesure") return "/sur-mesure";
    if (col.slug) return `/collection?collection=${col.slug}`;
    return `/collection?collection_id=${col.id}`;
  };

  return (
    <section aria-label="Sélections et Best-Sellers Celestia" className={styles.section}>
      <div className={styles.container}>

        {/* ─── BLOC 1 : Grille des Collections ─── */}
        <div className={styles.collectionsHeader}>
          <h2 className={styles.collectionsTitle}>{t.bestsellers.collectionsTitle}</h2>
          <Link href="/collection" className={styles.exploreAllLink}>
            {t.bestsellers.exploreAll}
          </Link>
        </div>

        <div className={styles.collectionsGrid}>
          {displayedCollections.slice(0, 3).map((col) => (
            <Link key={col.id} href={getCollectionHref(col)} className={styles.collectionCard}>
              <Image
                src={getCollectionImageSrc(col)}
                alt={col.nom}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={styles.collectionImage}
              />
              <span className={styles.collectionTitleOverlay}>{col.nom}</span>
            </Link>
          ))}
        </div>

        {/* ─── BLOC 2 : Best-Sellers — Grille 4 cartes ─── */}
        <div className={styles.bestsellersSection}>
          {/* Titre éditorial */}
          <h3 className={styles.bestsellersHeadTitle}>{t.bestsellers.sectionTitle}</h3>

          {/* Grille 4 cartes */}
          <div className={styles.bestsellersGrid}>
            {articles.slice(0, 4).map((article) => {
              const isPromo = article.en_promo && article.prix_promo;
              const displayPrice = isPromo ? article.prix_promo! : article.prix_vente;
              const materialLabel = article.matiere_detail || article.matiere || "";

              return (
                <article key={article.id} className={styles.bsCard}>
                  {/* Zone image portrait */}
                  <div className={styles.bsImageWrapper}>
                    <Image
                      src={getImageSrc(article)}
                      alt={article.nom}
                      fill
                      sizes="(max-width: 540px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={styles.bsImage}
                    />
                    {/* Badge promo — haut gauche */}
                    {isPromo && (
                      <span className={styles.bsPromoBadge}>Promo</span>
                    )}
                  </div>

                  {/* Infos produit */}
                  <div className={styles.bsInfo}>
                    <p className={styles.bsName}>{article.nom}</p>
                    {materialLabel && (
                      <p className={styles.bsMaterial}>{materialLabel}</p>
                    )}
                    <div className={styles.bsPriceRow}>
                      <span className={styles.bsPrice}>{formatPrice(displayPrice)}</span>
                      {isPromo && (
                        <span className={styles.bsOldPrice}>{formatPrice(article.prix_vente)}</span>
                      )}
                    </div>

                    {/* Bouton "Voir le bijou" — outline pleine largeur */}
                    <Link
                      href={`/collection/${article.id}`}
                      className={styles.bsBtn}
                    >
                      {t.bestsellers.viewJewel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CTA bas de section */}
          <div className={styles.bottomCta}>
            <Link href="/collection" className={styles.bottomCtaBtn}>
              {t.bestsellers.viewAll}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

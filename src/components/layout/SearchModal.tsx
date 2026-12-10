"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import styles from "@/StylePages/searchModal.module.css";
import { Article, getArticleImageAlt, getArticleSlug } from "@/services/articles";
import { getCache, setCache } from "@/lib/cache";
import { getPublicStorageUrl } from "@/lib/supabase";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CACHE_KEY = "celestia_articles_catalog";

const POPULAR_SEARCHES = [
  "Bague Solitaire",
  "Moissanite certifiée",
  "Collier Céleste",
  "Argent 925",
  "Sur-mesure",
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState<Article[]>([]);
  const contentGridRef = useRef<HTMLDivElement>(null);

  // 1. Récupération des articles depuis le cache client (ou endpoint API)
  useEffect(() => {
    if (!isOpen) return;

    const cached = getCache<Article[]>(CACHE_KEY);
    if (cached && Array.isArray(cached) && cached.length > 0) {
      setCatalog(cached);
      return;
    }

    let isMounted = true;
    fetch("/api/articles")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Article[]) => {
        if (!isMounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setCatalog(data);
          setCache(CACHE_KEY, data);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  // Gestion de la touche Échap et du verrouillage absolu du scroll de fond
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;

      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      setQuery("");
    }
  }, [isOpen, onClose]);

  // Priorité absolue de scroll pour la modale lors de l'utilisation de la molette
  const handleModalWheel = (e: React.WheelEvent) => {
    e.stopPropagation();

    const grid = contentGridRef.current;
    if (!grid) return;

    const target = e.target as HTMLElement | null;
    const isDirectlyInGrid = target ? grid.contains(target) : false;

    // Si le curseur est sur le fond sombre (backdrop), la barre du haut ou un élément hors de la grille scrollable,
    // on applique directement le delta molette au conteneur scrollable de la modale
    if (!isDirectlyInGrid) {
      e.preventDefault();
      grid.scrollBy({ top: e.deltaY, behavior: "auto" });
    }
  };

  // 2. Recherche dynamique : Nom, Pierre, Catégorie (limité à 6 résultats)
  const searchResults = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) {
      // Si la recherche est vide, afficher les 6 premiers articles en guise d'Inspirations
      return catalog.slice(0, 6);
    }

    return catalog
      .filter((article) => {
        if (article.nom && article.nom.toLowerCase().includes(cleanQuery)) {
          return true;
        }

        if (Array.isArray(article.type_pierres)) {
          const matchPierre = article.type_pierres.some((p) => {
            if (typeof p === "string") return p.toLowerCase().includes(cleanQuery);
            if (p && typeof p === "object") {
              return (
                (p.label && p.label.toLowerCase().includes(cleanQuery)) ||
                (p.id && p.id.toLowerCase().includes(cleanQuery))
              );
            }
            return false;
          });
          if (matchPierre) return true;
        }

        if (article.pierres_detail && article.pierres_detail.toLowerCase().includes(cleanQuery)) {
          return true;
        }

        if (article.categorie && article.categorie.toLowerCase().includes(cleanQuery)) {
          return true;
        }

        if (article.matiere_detail && article.matiere_detail.toLowerCase().includes(cleanQuery)) {
          return true;
        }

        return false;
      })
      .slice(0, 6); // 4 à 6 résultats
  }, [query, catalog]);

  if (!isOpen) return null;

  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat("fr-DZ").format(price)} DA`;

  const getImageSrc = (article: Article) => {
    if (article.images && article.images.length > 0 && article.images[0]) {
      return getPublicStorageUrl(article.images[0]);
    }
    if (article.image) return getPublicStorageUrl(article.image);
    return "/bague-argent-925-moissanite-celestia.webp";
  };

  const handleSelectProduct = (article: Article) => {
    onClose();
    router.push(`/collection/${getArticleSlug(article)}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push(`/collection?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const hasTyped = query.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-modal="true"
      data-scroll-container
      className={styles.backdrop}
      onClick={onClose}
      onWheel={handleModalWheel}
    >
      {/* Panneau latéral qui glisse de droite à gauche */}
      <div
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
        data-modal="true"
        data-scroll-container
      >
        {/* Barre du haut : Bouton Fermer */}
        <div className={styles.topBar}>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Fermer la recherche"
          >
            <X size={15} />
            <span>Fermer</span>
          </button>
        </div>

        {/* Corps du Drawer : 2 colonnes */}
        <div
          ref={contentGridRef}
          className={styles.contentGrid}
          data-scroll-container
        >
          {/* ─── Colonne Gauche : Barre de recherche & Recherches populaires ─── */}
          <div className={styles.leftCol}>
            <form onSubmit={handleSubmit} className={styles.searchForm}>
              <div className={styles.pillInputWrapper}>
                <Search size={14} className={styles.searchIcon} />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une création..."
                  className={styles.pillInput}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className={styles.clearInputBtn}
                    aria-label="Effacer le texte"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </form>

            <div className={styles.popularSection}>
              <h3 className={styles.sectionHeading}>Recherches populaires</h3>
              <div className={styles.popularList}>
                {POPULAR_SEARCHES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className={styles.popularItemBtn}
                  >
                    <Search size={12} className={styles.popularIcon} />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Colonne Droite : Grille 2 colonnes de 4 à 6 Produits ─── */}
          <div className={styles.rightCol}>
            <h3 className={styles.sectionHeading}>
              {hasTyped ? `Résultats (${searchResults.length})` : "Inspirations d'Atelier"}
            </h3>

            {searchResults.length > 0 ? (
              <>
                <div className={styles.resultsGrid}>
                  {searchResults.map((article) => {
                    const isPromo = article.en_promo && article.prix_promo;
                    const displayPrice = isPromo ? article.prix_promo! : article.prix_vente;
                    const pierreTag =
                      article.pierres_detail || article.matiere_detail || "Argent 925";

                    return (
                      <div
                        key={article.id}
                        onClick={() => handleSelectProduct(article)}
                        className={styles.productCard}
                      >
                        <div className={styles.thumbWrapper}>
                          <Image
                            src={getImageSrc(article)}
                            alt={getArticleImageAlt(article, 0)}
                            fill
                            sizes="(max-width: 768px) 45vw, 220px"
                            className={styles.thumbImg}
                          />
                        </div>
                        <div className={styles.cardInfo}>
                          <span className={styles.cardTag}>{pierreTag}</span>
                          <h4 className={styles.cardTitle}>{article.nom}</h4>
                          <span className={styles.cardPrice}>{formatPrice(displayPrice)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {hasTyped && (
                  <div className={styles.seeAllRow}>
                    <Link
                      href={`/collection?q=${encodeURIComponent(query.trim())}`}
                      onClick={onClose}
                      className={styles.seeAllLink}
                    >
                      Voir tous les résultats pour « {query} » →
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <p className={styles.emptyNotice}>
                Aucune création ne correspond à votre recherche « {query} ».
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

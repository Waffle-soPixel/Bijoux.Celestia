import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/StylePages/collection.module.css";
import { getArticlesCatalog, getCollections, Article, CollectionItem } from "@/services/articles";
import { getPublicStorageUrl } from "@/lib/supabase";
import CollectionFilters from "@/components/collection/CollectionFilters";

interface CollectionPageProps {
  searchParams: Promise<{
    collection?: string;
    categorie?: string;
    pierre?: string;
    matiere?: string;
    promo?: string;
    tri?: string;
    q?: string;
  }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bijouxcelestia.com";

export async function generateMetadata({
  searchParams,
}: CollectionPageProps): Promise<Metadata> {
  const { collection: slug, categorie } = await searchParams;

  if (slug) {
    const { getCollections } = await import("@/services/articles");
    const collections = await getCollections(0);
    const col = collections.find(
      (c) => c.slug?.toLowerCase() === slug.toLowerCase()
    );
    const title = col
      ? `${col.nom} — Bijoux Argent 925 | Celestia`
      : `Collection ${slug} | Celestia Bijoux`;
    const description =
      col?.description ??
      `Découvrez la ${slug} Celestia : bijoux artisanaux en argent 925 et moissanite. Livraison 58 wilayas.`;
    return {
      title,
      description,
      alternates: { canonical: `/collection?collection=${slug}` },
      openGraph: {
        title,
        description,
        url: `${siteUrl}/collection?collection=${slug}`,
        type: "website",
        ...(col?.image ? { images: [{ url: col.image }] } : {}),
      },
      twitter: { card: "summary_large_image", title, description },
    };
  }

  if (categorie) {
    const label = categorie.replace(/_/g, " ");
    const title = `Nos ${label}s en Argent 925 | Celestia Bijoux`;
    const description = `Collection de ${label}s artisanaux en argent 925 et moissanite. Haute joaillerie Celestia — livraison 58 wilayas d'Algérie.`;
    return {
      title,
      description,
      alternates: { canonical: `/collection?categorie=${categorie}` },
      openGraph: { title, description, url: `${siteUrl}/collection?categorie=${categorie}`, type: "website" },
      twitter: { card: "summary_large_image", title, description },
    };
  }

  return {
    title: "Toutes nos Créations — Bijoux Argent 925 & Moissanite | Celestia",
    description:
      "Explorez l'intégralité des bijoux Celestia : bagues, colliers, bracelets et pendentifs en argent 925 sertis de moissanite et pierres fines. Livraison 58 wilayas.",
    alternates: { canonical: "/collection" },
    openGraph: {
      title: "Toutes nos Créations | Celestia Bijoux Algérie",
      description:
        "Bagues, colliers, bracelets en argent 925 et moissanite. Livraison 58 wilayas.",
      url: `${siteUrl}/collection`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Toutes nos Créations | Celestia",
      description: "Bijoux en argent 925 et moissanite — Livraison 58 wilayas.",
    },
  };
}

export default async function CollectionPage({ searchParams }: CollectionPageProps) {
  const {
    collection: activeCollectionSlug,
    categorie: activeCategorie,
    pierre: activePierre,
    promo: activePromo,
    tri: activeTri = "bestsellers",
    q: searchQuery,
  } = await searchParams;

  // Récupérer toutes les collections pour les filtres
  const collections: CollectionItem[] = await getCollections(10);

  // Trouver l'ID de la collection active si un slug est passé
  const activeCollection = collections.find(
    (c) => c.slug?.toLowerCase() === activeCollectionSlug?.toLowerCase()
  );

  // Récupérer le catalogue de base pour la collection (toutes les catégories de cette collection)
  const [collectionCatalog, filteredCatalog] = await Promise.all([
    getArticlesCatalog({
      collection_id: activeCollection?.id,
    }),
    getArticlesCatalog({
      collection_id: activeCollection?.id,
      categorie: activeCategorie,
      en_promo: activePromo === "true",
    }),
  ]);

  const rawArticles = filteredCatalog.articles;
  const categories = collectionCatalog.categories;

  // Filtrage avancé (Pierres & Matière)
  let filteredArticles = [...rawArticles];

  if (activePierre) {
    if (activePierre === "sans_pierre") {
      filteredArticles = filteredArticles.filter((a) => !a.a_des_pierres);
    } else {
      const target = activePierre.toLowerCase();
      filteredArticles = filteredArticles.filter((a) => {
        // 1. Vérifier le tableau d'objets type_pierres (ex: [{ id: "moissanite", label: "Moissanite" }])
        if (Array.isArray(a.type_pierres)) {
          const match = a.type_pierres.some((p) => {
            if (typeof p === "string") {
              return p.toLowerCase() === target;
            }
            if (p && typeof p === "object") {
              return (
                p.id?.toLowerCase() === target ||
                p.label?.toLowerCase() === target
              );
            }
            return false;
          });
          if (match) return true;
        }

        // 2. Recherche de secours dans pierres_detail ou nom du bijou
        const text = `${a.pierres_detail || ""} ${a.nom || ""}`.toLowerCase();
        return text.includes(target.replace(/_/g, " "));
      });
    }
  }

  // Filtrage par terme de recherche textuelle (Recherche générale / Search Modal)
  if (searchQuery && searchQuery.trim()) {
    const term = searchQuery.trim().toLowerCase();
    filteredArticles = filteredArticles.filter((a) => {
      const matchNom = a.nom && a.nom.toLowerCase().includes(term);
      const matchPierreDetail = a.pierres_detail && a.pierres_detail.toLowerCase().includes(term);
      const matchCat = a.categorie && a.categorie.toLowerCase().includes(term);
      const matchMatiere = a.matiere_detail && a.matiere_detail.toLowerCase().includes(term);

      let matchTypePierres = false;
      if (Array.isArray(a.type_pierres)) {
        matchTypePierres = a.type_pierres.some((p) => {
          if (typeof p === "string") return p.toLowerCase().includes(term);
          if (p && typeof p === "object") {
            return (
              (p.label && p.label.toLowerCase().includes(term)) ||
              (p.id && p.id.toLowerCase().includes(term))
            );
          }
          return false;
        });
      }

      return matchNom || matchPierreDetail || matchCat || matchMatiere || matchTypePierres;
    });
  }

  // Tri (Sort)
  filteredArticles.sort((a, b) => {
    const priceA = a.en_promo && a.prix_promo ? a.prix_promo : a.prix_vente;
    const priceB = b.en_promo && b.prix_promo ? b.prix_promo : b.prix_vente;

    if (activeTri === "prix_asc") return priceA - priceB;
    if (activeTri === "prix_desc") return priceB - priceA;
    if (activeTri === "nouveautes") {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : a.id;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : b.id;
      return dateB - dateA;
    }
    // Par défaut : Best-sellers (ventes_total)
    return (b.ventes_total || 0) - (a.ventes_total || 0);
  });

  // Titre et description dynamiques
  const title = activeCollection
    ? activeCollection.nom
    : activeCategorie
    ? `Nos ${activeCategorie.replace("_", " ")}s`
    : "Toutes les créations";

  const description = activeCollection?.description
    ? activeCollection.description
    : "Découvrez notre haute joaillerie en argent 925, sertie de moissanite d'exception et de pierres fines naturelles.";

  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat("fr-DZ").format(price)} DA`;

  const getImageSrc = (article: Article) => {
    if (article.images && article.images.length > 0 && article.images[0]) {
      return getPublicStorageUrl(article.images[0]);
    }
    if (article.image) return getPublicStorageUrl(article.image);
    return "/bague-argent-925-moissanite-celestia.jfif";
  };

  // Image de bannière 100% largeur en fonction de la collection ou catégorie active
  const bannerSrc = activeCollection?.image
    ? getPublicStorageUrl(activeCollection.image)
    : activeCategorie === "collier"
    ? "/inspiration-collection-citrine-lumineuse.webp"
    : activeCategorie === "bague"
    ? "/inspiration-collection-pierres-fines.webp"
    : "/celestia-haute-joaillerie-univers-bijoux.webp";

  return (
    <main className={styles.page}>
      {/* ─── Bannière Collection 100% pleine largeur ─── */}
      <header className={styles.banner}>
        <Image
          src={bannerSrc}
          alt={title}
          fill
          priority
          sizes="100vw"
          className={styles.bannerImage}
        />
        <div className={styles.bannerOverlay} />

        <div className={styles.bannerContent}>
          <div className={styles.bannerSpacer} aria-hidden="true" />
          <h1 className={styles.bannerTitle}>{title}</h1>
          <p className={styles.bannerDescription}>{description}</p>
        </div>
      </header>

      <div className={styles.container}>
        {/* ─── Barre de filtres joaillerie (sans bordures haut/bas) ─── */}
        <CollectionFilters
          collections={collections}
          availableCategories={categories}
          totalCount={filteredArticles.length}
        />

        {/* ─── Grille des bijoux (4 colonnes style Louis Vuitton) ─── */}
        {filteredArticles.length > 0 ? (
          <div className={styles.grid}>
            {filteredArticles.map((article, index) => {
              const isPromo = article.en_promo && article.prix_promo;
              const displayPrice = isPromo ? article.prix_promo! : article.prix_vente;
              const tagText = isPromo
                ? "Offre"
                : article.matiere_detail || "Argent 925";

              return (
                <Link
                  key={article.id}
                  href={`/collection/${article.id}`}
                  className={styles.card}
                >
                  {/* Photo pleine surface avec infos par-dessus en bas (Style Louis Vuitton) */}
                  <div className={styles.imageWrapper}>
                    <Image
                      src={getImageSrc(article)}
                      alt={article.nom}
                      fill
                      sizes="(max-width: 480px) 50vw, (max-width: 820px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className={styles.image}
                      priority={index < 2}
                    />

                    {/* Icône favoris épurée en haut à droite (Style Louis Vuitton) */}
                    <span className={styles.wishlistIcon} aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </span>

                    {/* Dégradé ultra-léger et naturel en bas */}
                    <div className={styles.cardOverlay} />

                    {/* Infos bijou par-dessus en bas de la largeur */}
                    <div className={styles.info}>
                      <span className={styles.categoryTag}>{tagText}</span>
                      <h2 className={styles.name}>{article.nom}</h2>
                      <div className={styles.priceRow}>
                        <span className={styles.price}>{formatPrice(displayPrice)}</span>
                        {isPromo && (
                          <span className={styles.oldPrice}>
                            {formatPrice(article.prix_vente)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>Aucune création ne correspond à vos critères</p>
            <p className={styles.emptyText}>
              Essayez de modifier ou de réinitialiser vos filtres pour découvrir nos autres créations.
            </p>
            <Link href="/collection" className={styles.resetBtn}>
              Voir toutes les collections
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

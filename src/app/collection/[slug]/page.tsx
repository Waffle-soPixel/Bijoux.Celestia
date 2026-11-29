import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "@/StylePages/productDetail.module.css";
import collectionStyles from "@/StylePages/collection.module.css";
import { getArticleById, getBestSellers } from "@/services/articles";
import { getPublicStorageUrl } from "@/lib/supabase";
import ProductGallery from "@/components/product/ProductGallery";
import ProductActions from "@/components/product/ProductActions";
import ProductAccordions from "@/components/product/ProductAccordions";
import { ShieldCheck, Truck, Sparkles } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bijouxcelestia.com";

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const articleId = parseInt(slug, 10) || 1;
  const article = await getArticleById(articleId);

  if (!article) {
    return {
      title: "Création Haute Joaillerie | Celestia Bijoux Algérie",
      description: "Bijou artisanal en argent 925 et moissanite d'exception.",
    };
  }

  const title = `${article.nom} — Bijoux Argent 925 | Celestia`;
  const description =
    article.description ||
    `Découvrez ${article.nom} façonné à la main en argent 925 et moissanite d'exception. Livraison sécurisée dans les 58 wilayas d'Algérie.`;

  const imageUrl =
    article.images && article.images.length > 0
      ? getPublicStorageUrl(article.images[0])
      : article.image
      ? getPublicStorageUrl(article.image)
      : `${siteUrl}/bague-argent-925-moissanite-celestia.jfif`;

  return {
    title,
    description,
    alternates: { canonical: `/collection/${slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/collection/${slug}`,
      type: "website",
      images: [{ url: imageUrl, alt: article.nom }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const articleId = parseInt(slug, 10) || 1;

  const [article, bestSellers] = await Promise.all([
    getArticleById(articleId),
    getBestSellers(4),
  ]);

  if (!article) {
    notFound();
  }

  // Préparer la liste complète des images
  const rawImages: string[] = [];
  if (Array.isArray(article.images) && article.images.length > 0) {
    article.images.forEach((img) => {
      if (img) rawImages.push(getPublicStorageUrl(img));
    });
  } else if (article.image) {
    rawImages.push(getPublicStorageUrl(article.image));
  }

  if (rawImages.length === 0) {
    rawImages.push("/bague-argent-925-moissanite-celestia.jfif");
  }

  const isPromo = article.en_promo && article.prix_promo;
  const displayPrice = isPromo ? article.prix_promo! : article.prix_vente;
  const formatPrice = (price: number) =>
    `${new Intl.NumberFormat("fr-DZ").format(price)} DA`;

  // Catégorie lisible
  const categoryLabel = article.categorie
    ? article.categorie.charAt(0).toUpperCase() + article.categorie.slice(1).replace("_", " ")
    : "Création";

  // Micro-données JSON-LD Product pour Google Shopping & SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: article.nom,
    image: rawImages,
    description: article.description || `${article.nom} en argent 925 rhodié et pierres fines.`,
    brand: {
      "@type": "Brand",
      name: "Celestia Bijoux",
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/collection/${slug}`,
      priceCurrency: "DZD",
      price: displayPrice,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        article.stock && article.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/InStock", // Joaillerie sur-mesure toujours commandable
    },
  };

  return (
    <main className={styles.page}>
      {/* ─── Schema.org Rich Snippet ─── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.container}>
        {/* ─── Fil d'Ariane ─── */}
        <nav aria-label="Fil d'ariane" className={styles.breadcrumb}>
          <Link href="/">Accueil</Link>
          <span className={styles.breadcrumbSep}>/</span>
          <Link href="/collection">Collections</Link>
          <span className={styles.breadcrumbSep}>/</span>
          {article.categorie && (
            <>
              <Link href={`/collection?categorie=${article.categorie}`}>
                {categoryLabel}
              </Link>
              <span className={styles.breadcrumbSep}>/</span>
            </>
          )}
          <span>{article.nom}</span>
        </nav>

        {/* ─── Grille Principale Fiche Produit ─── */}
        <div className={styles.mainGrid}>
          {/* COLONNE GAUCHE : Galerie Interactive Multi-Photos */}
          <ProductGallery images={rawImages} productName={article.nom} />

          {/* COLONNE DROITE : Informations, Variantes & Actions */}
          <div className={styles.infoColumn}>
            <span className={styles.categoryTag}>
              {article.matiere_detail || "Argent 925 Rhodié"} · {categoryLabel}
            </span>

            <div className={styles.headerRow}>
              <h1 className={styles.title}>{article.nom}</h1>
            </div>

            {/* Prix & Promo */}
            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(displayPrice)}</span>
              {isPromo && (
                <>
                  <span className={styles.oldPrice}>
                    {formatPrice(article.prix_vente)}
                  </span>
                  <span className={styles.promoBadge}>Offre Spéciale</span>
                </>
              )}
            </div>

            {/* Description Émotionnelle & Propriétés */}
            <p className={styles.description}>
              {article.description ||
                `${article.nom}, façonné avec précision dans notre atelier en argent 925 massif. Sertie avec délicatesse, cette création allie pureté céleste et éclat intemporel pour sublimer chaque instant.`}
            </p>

            {/* Sélecteur de Taille, Quantité & Boutons d'Achat */}
            <ProductActions article={article} />

            {/* Bandeau de Réassurance Atelier */}
            <div className={styles.reassuranceRow}>
              <div className={styles.reassuranceItem}>
                <Truck size={17} strokeWidth={1.4} color="#000000" />
                <span className={styles.reassuranceTitle}>Livraison 58 Wilayas</span>
                <span className={styles.reassuranceSub}>Paiement à la réception</span>
              </div>
              <div className={styles.reassuranceItem}>
                <ShieldCheck size={17} strokeWidth={1.4} color="#000000" />
                <span className={styles.reassuranceTitle}>Argent 925 Certifié</span>
                <span className={styles.reassuranceSub}>Poinçon d&apos;authenticité</span>
              </div>
              <div className={styles.reassuranceItem}>
                <Sparkles size={17} strokeWidth={1.4} color="#000000" />
                <span className={styles.reassuranceTitle}>Écrin Offert</span>
                <span className={styles.reassuranceSub}>Prêt à offrir</span>
              </div>
            </div>

            {/* Accordéons Rétractables (Détails, Livraison, Entretien) */}
            <ProductAccordions article={article} />
          </div>
        </div>

        {/* ─── SECTION BASSE : "DÉCOUVREZ AUSSI" (BEST-SELLERS) ─── */}
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>Découvrez aussi</h2>

          <div className={collectionStyles.grid}>
            {bestSellers
              .filter((b) => b.id !== article.id)
              .slice(0, 4)
              .map((item) => {
                const itemPromo = item.en_promo && item.prix_promo;
                const itemPrice = itemPromo ? item.prix_promo! : item.prix_vente;
                const itemImage =
                  item.images && item.images.length > 0
                    ? getPublicStorageUrl(item.images[0])
                    : item.image
                    ? getPublicStorageUrl(item.image)
                    : "/bague-argent-925-moissanite-celestia.jfif";

                return (
                  <Link
                    key={item.id}
                    href={`/collection/${item.id}`}
                    className={collectionStyles.card}
                  >
                    <div className={collectionStyles.imageWrapper}>
                      <Image
                        src={itemImage}
                        alt={item.nom}
                        fill
                        sizes="(max-width: 480px) 50vw, (max-width: 820px) 50vw, 25vw"
                        className={collectionStyles.image}
                      />

                      {/* Icône favoris épurée */}
                      <span className={collectionStyles.wishlistIcon} aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </span>

                      {/* Dégradé léger */}
                      <div className={collectionStyles.cardOverlay} />

                      {/* Infos bijou par-dessus en bas */}
                      <div className={collectionStyles.info}>
                        <span className={collectionStyles.categoryTag}>
                          {item.matiere_detail || "Argent 925"}
                        </span>
                        <h3 className={collectionStyles.name}>{item.nom}</h3>
                        <div className={collectionStyles.priceRow}>
                          <span className={collectionStyles.price}>
                            {formatPrice(itemPrice)}
                          </span>
                          {itemPromo && (
                            <span className={collectionStyles.oldPrice}>
                              {formatPrice(item.prix_vente)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </section>
      </div>
    </main>
  );
}

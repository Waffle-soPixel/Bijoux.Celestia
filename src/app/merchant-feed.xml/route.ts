import { NextResponse } from "next/server";
import { getArticles, getArticleSlug, Article } from "@/services/articles";
import { getPublicStorageUrl } from "@/lib/supabase";
import { CACHE_DURATIONS } from "@/config/cache";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bijouxcelestia.com";

export const revalidate = 10800; // 3 heures (aligné avec CACHE_DURATIONS.ISR_REVALIDATE_SECONDS)

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteUrl}${normalized}`;
}

function getGoogleCategoryId(categorie?: Article["categorie"]): string {
  switch (categorie) {
    case "bague":
      return "200"; // Rings
    case "collier":
    case "pendentif":
      return "196"; // Necklaces
    case "bracelet":
    case "chevillere":
      return "191"; // Bracelets
    case "boucles_oreilles":
      return "194"; // Earrings
    default:
      return "188"; // Jewelry
  }
}

function getProductTypeLabel(categorie?: Article["categorie"]): string {
  switch (categorie) {
    case "bague":
      return "Joaillerie > Bagues";
    case "collier":
      return "Joaillerie > Colliers";
    case "pendentif":
      return "Joaillerie > Pendentifs";
    case "bracelet":
      return "Joaillerie > Bracelets";
    case "chevillere":
      return "Joaillerie > Chevillères";
    case "boucles_oreilles":
      return "Joaillerie > Boucles d'oreilles";
    default:
      return "Joaillerie > Créations";
  }
}

function getArticleImages(article: Article): string[] {
  const urls: string[] = [];
  if (Array.isArray(article.images) && article.images.length > 0) {
    for (const img of article.images) {
      if (img) urls.push(toAbsoluteUrl(getPublicStorageUrl(img)));
    }
  } else if (article.image) {
    urls.push(toAbsoluteUrl(getPublicStorageUrl(article.image)));
  }
  if (urls.length === 0) {
    urls.push(`${siteUrl}/bague-argent-925-moissanite-celestia.webp`);
  }
  return urls;
}

export async function GET() {
  const articles = await getArticles();

  const itemsXml = articles
    .filter((article) => article && article.id && article.nom && Number(article.prix_vente) > 0)
    .map((article) => {
      const slug = getArticleSlug(article);
      const link = `${siteUrl}/collection/${slug}`;
      const images = getArticleImages(article);
      const primaryImage = images[0];
      const additionalImages = images.slice(1, 10);

      const title = article.nom.slice(0, 150);
      const description =
        article.description?.trim() ||
        `${article.nom} façonné à la main en argent 925 rhodié. Livraison sécurisée dans les 58 wilayas d'Algérie.`;

      const isPromo = Boolean(article.en_promo && article.prix_promo && article.prix_promo < article.prix_vente);
      const googleCatId = getGoogleCategoryId(article.categorie);
      const productType = getProductTypeLabel(article.categorie);

      const additionalImagesXml = additionalImages
        .map((img) => `      <g:additional_image_link>${escapeXml(img)}</g:additional_image_link>`)
        .join("\n");

      const salePriceXml = isPromo
        ? `\n      <g:sale_price>${Number(article.prix_promo).toFixed(2)} DZD</g:sale_price>`
        : "";

      return `    <item>
      <g:id>${escapeXml(String(article.id))}</g:id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(description)}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(primaryImage)}</g:image_link>${additionalImagesXml ? `\n${additionalImagesXml}` : ""}
      <g:availability>in_stock</g:availability>
      <g:price>${Number(article.prix_vente).toFixed(2)} DZD</g:price>${salePriceXml}
      <g:condition>new</g:condition>
      <g:brand>Bijoux Celestia</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${googleCatId}</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Bijoux Celestia</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Catalogue Bijoux Celestia — Haute Joaillerie Argent 925 &amp; Moissanite en Algérie</description>
${itemsXml}
  </channel>
</rss>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": `public, s-maxage=${CACHE_DURATIONS.ISR_REVALIDATE_SECONDS}, stale-while-revalidate=3600`,
    },
  });
}

import type { MetadataRoute } from "next";
import { getArticles, getArticleSlug, getCollections } from "@/services/articles";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bijouxcelestia.com";

const staticRoutes = [
  { path: "", priority: 1.0, freq: "daily" as const },
  { path: "/collection", priority: 0.9, freq: "daily" as const },
  { path: "/sur-mesure", priority: 0.8, freq: "weekly" as const },
  { path: "/savoir-faire", priority: 0.7, freq: "monthly" as const },
  { path: "/guide-taille", priority: 0.6, freq: "monthly" as const },
  { path: "/livraison", priority: 0.6, freq: "monthly" as const },
  { path: "/contact", priority: 0.6, freq: "monthly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Routes statiques
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(({ path, priority, freq }) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));

  // Routes dynamiques — une URL par collection active
  let collectionEntries: MetadataRoute.Sitemap = [];
  try {
    const collections = await getCollections(0); // 0 = pas de limite
    collectionEntries = collections
      .filter((c) => c.slug && c.is_active !== false)
      .map((c) => ({
        url: `${siteUrl}/collection?collection=${c.slug}`,
        lastModified: c.updated_at ? new Date(c.updated_at) : now,
        changeFrequency: "daily" as const,
        priority: 0.85,
      }));
  } catch {
    // Si l'API est down au build, on continue sans les collections dynamiques
  }

  // Routes dynamiques — une URL par bijou
  let articleEntries: MetadataRoute.Sitemap = [];
  try {
    const articles = await getArticles();
    articleEntries = articles.map((a) => ({
      url: `${siteUrl}/collection/${getArticleSlug(a)}`,
      lastModified: a.updated_at ? new Date(a.updated_at) : now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch {
    // Si l'API est down au build, on continue sans les articles dynamiques
  }

  return [...staticEntries, ...collectionEntries, ...articleEntries];
}

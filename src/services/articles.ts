import { CACHE_DURATIONS } from "@/config/cache";

export interface PierreItem {
  id: string;
  label: string;
  categorie?: string;
  carat?: number;
  couleur?: string;
}

export interface Article {
  id: number;
  nom: string;
  description?: string | null;
  images?: string[] | null;
  image?: string | null;
  categorie?: "bague" | "collier" | "bracelet" | "boucles_oreilles" | "pendentif" | "chevillere" | "autre";
  collection_id?: number | null;
  matiere?: "argent" | "or_18k" | "or_blanc" | "or_nordique" | "acier_inoxydable" | "autre";
  matiere_detail?: string | null;
  mchelel?: "aucun" | "or_veritable" | "or_nordique" | "or_rose" | "autre";
  mchelel_detail?: string | null;
  a_des_pierres?: boolean;
  type_pierres?: PierreItem[] | string[] | null;
  pierres_detail?: string | null;
  poids?: number | null;
  prix_achat?: number | null;
  prix_vente: number;
  en_promo?: boolean;
  prix_promo?: number | null;
  stock?: number;
  ventes_total: number;
  created_at?: string;
  updated_at?: string;
}

export interface CollectionItem {
  id: number;
  nom: string;
  slug?: string | null;
  description?: string | null;
  image?: string | null;
  is_active?: boolean;
  ordre?: number;
  created_at?: string;
  updated_at?: string;
}

// Fallback collections atelier
const FALLBACK_COLLECTIONS: CollectionItem[] = [
  {
    id: 1,
    nom: "Collection Bagues",
    slug: "bagues",
    description: "Bagues artisanales en argent 925 et moissanite",
    image: "/bague-argent-925-moissanite-celestia.webp",
    is_active: true,
    ordre: 1,
  },
  {
    id: 2,
    nom: "Collection Colliers",
    slug: "colliers",
    description: "Colliers célestes et pendentifs d'exception",
    image: "/bague-argent-925-moissanite-celestia.webp",
    is_active: true,
    ordre: 2,
  },
  {
    id: 3,
    nom: "Sur-Mesure Céleste",
    slug: "sur-mesure",
    description: "Créations uniques façonnées dans notre atelier",
    image: "/bague-argent-925-moissanite-celestia.webp",
    is_active: true,
    ordre: 3,
  },
];

// Données de secours de haute joaillerie si Supabase n'est pas accessible au build
const FALLBACK_BESTSELLERS: Article[] = [
  {
    id: 1,
    nom: "Bague Céleste Moissanite",
    categorie: "bague",
    matiere: "argent",
    matiere_detail: "Argent 925 rhodié",
    prix_vente: 18500,
    en_promo: false,
    stock: 5,
    ventes_total: 42,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
  {
    id: 2,
    nom: "Collier Étoile d'Alger",
    categorie: "collier",
    matiere: "argent",
    matiere_detail: "Argent 925",
    prix_vente: 22000,
    en_promo: true,
    prix_promo: 19800,
    stock: 3,
    ventes_total: 38,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
  {
    id: 3,
    nom: "Bague Solitaire Épure",
    categorie: "bague",
    matiere: "argent",
    matiere_detail: "Argent 925 rhodié",
    prix_vente: 16000,
    en_promo: false,
    stock: 7,
    ventes_total: 31,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
  {
    id: 4,
    nom: "Pendentif Goutte de Rosée",
    categorie: "pendentif",
    matiere: "argent",
    matiere_detail: "Argent 925 & Topaze",
    prix_vente: 14500,
    en_promo: false,
    stock: 4,
    ventes_total: 27,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
  {
    id: 5,
    nom: "Bracelet Jonc Ciselé",
    categorie: "bracelet",
    matiere: "argent",
    matiere_detail: "Argent 925 massif",
    prix_vente: 26000,
    en_promo: false,
    stock: 2,
    ventes_total: 24,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
  {
    id: 6,
    nom: "Boucles Célestes Moissanite",
    categorie: "boucles_oreilles",
    matiere: "argent",
    matiere_detail: "Argent 925",
    prix_vente: 19000,
    en_promo: false,
    stock: 6,
    ventes_total: 21,
    images: ["/bague-argent-925-moissanite-celestia.webp"],
  },
];

// URL de l'API Backend — strictement récupérée depuis les variables d'environnement
// Ne jamais écrire l'URL en dur dans le code source
const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "";

export interface GetArticlesOptions {
  categorie?: string;
  collection_id?: number | string;
  en_promo?: boolean;
  limit?: number;
}

export interface ArticlesCatalogResponse {
  articles: Article[];
  categories: string[];
}

/**
 * Récupère le catalogue complet des articles depuis l'API Backend Railway
 * avec cache géré côté serveur (Next.js Data Cache)
 */
export async function getArticlesCatalog(
  options?: GetArticlesOptions
): Promise<ArticlesCatalogResponse> {
  if (!API_URL) {
    return { articles: FALLBACK_BESTSELLERS, categories: ["bague", "collier"] };
  }
  try {
    const params = new URLSearchParams();
    if (options?.collection_id) params.append("collection_id", String(options.collection_id));
    if (options?.categorie) params.append("categorie", options.categorie);
    if (options?.en_promo) params.append("en_promo", "true");

    const queryString = params.toString() ? `?${params.toString()}` : "";
    const res = await fetch(`${API_URL}/articles${queryString}`, {
      next: { revalidate: CACHE_DURATIONS.ISR_REVALIDATE_SECONDS, tags: ["articles"] },
    });

    if (!res.ok) {
      throw new Error(`Erreur API articles: ${res.status}`);
    }

    const data = await res.json();

    if (data && Array.isArray(data.articles)) {
      return {
        articles: data.articles,
        categories: Array.isArray(data.categories) ? data.categories : [],
      };
    }

    if (Array.isArray(data)) {
      const cats: string[] = [];
      for (const a of data) {
        if (a.categorie && !cats.includes(a.categorie)) {
          cats.push(a.categorie);
        }
      }
      return {
        articles: data,
        categories: cats,
      };
    }

    return { articles: FALLBACK_BESTSELLERS, categories: ["bague", "collier"] };
  } catch {
    return { articles: FALLBACK_BESTSELLERS, categories: ["bague", "collier"] };
  }
}

const CATEGORY_ALT_LABELS: Record<string, string> = {
  bague: "Bague",
  collier: "Collier",
  bracelet: "Bracelet",
  boucles_oreilles: "Boucles d'oreilles",
  pendentif: "Pendentif",
  chevillere: "Chevillère",
};

const MATIERE_ALT_LABELS: Record<string, string> = {
  argent: "Argent 925",
  or_18k: "Or 18k",
  or_blanc: "Or blanc",
  or_nordique: "Or nordique",
  acier_inoxydable: "Acier inoxydable",
};

/**
 * Génère un attribut alt SEO structuré pour les images produit :
 * "{Catégorie} {Nom} — {Matière} & {Pierre} [(Vue N)] | Bijoux Celestia"
 */
export function getArticleImageAlt(
  article: Pick<Article, "nom" | "categorie" | "matiere" | "matiere_detail" | "type_pierres" | "pierres_detail">,
  viewIndex?: number
): string {
  const cleanName = (article.nom || "Création").trim();
  const catLabel = article.categorie ? CATEGORY_ALT_LABELS[article.categorie] : "";

  const normalizedName = cleanName.toLowerCase();
  const hasCatPrefix =
    Boolean(catLabel) &&
    (normalizedName.startsWith(catLabel.toLowerCase()) ||
      (article.categorie === "boucles_oreilles" && normalizedName.startsWith("boucle")));

  const titlePart = catLabel && !hasCatPrefix ? `${catLabel} ${cleanName}` : cleanName;

  const matierePart =
    article.matiere_detail?.trim() ||
    (article.matiere ? MATIERE_ALT_LABELS[article.matiere] : "") ||
    "Argent 925";

  let stonePart = "";
  if (Array.isArray(article.type_pierres) && article.type_pierres.length > 0) {
    stonePart = article.type_pierres
      .map((p) => (typeof p === "string" ? p.trim() : p?.label?.trim() || ""))
      .filter(Boolean)
      .join(", ");
  } else if (article.pierres_detail?.trim()) {
    stonePart = article.pierres_detail.trim();
  }

  const specsPart = stonePart ? `${matierePart} & ${stonePart}` : matierePart;
  const viewSuffix = typeof viewIndex === "number" && viewIndex > 0 ? ` (Vue ${viewIndex + 1})` : "";

  return `${titlePart} — ${specsPart}${viewSuffix} | Bijoux Celestia`;
}

/**
 * Génère un slug lisible SEO pour une fiche produit : "{id}-{nom-slugifie}" (ex: "22-aurelia").
 */
export function getArticleSlug(article: { id: number; nom?: string | null }): string {
  const base = (article.nom || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `${article.id}-${base}` : String(article.id);
}

/**
 * Récupère tous les articles avec filtres optionnels (extrait le tableau d'articles)
 */
export async function getArticles(options?: GetArticlesOptions): Promise<Article[]> {
  const catalog = await getArticlesCatalog(options);
  if (options?.limit && options.limit > 0) {
    return catalog.articles.slice(0, options.limit);
  }
  return catalog.articles;
}

/**
 * Récupère les Best-Sellers (triés par ventes_total décroissant) via l'API Railway
 */
export async function getBestSellers(limit: number = 8): Promise<Article[]> {
  if (!API_URL) return FALLBACK_BESTSELLERS.slice(0, limit);
  try {
    const res = await fetch(`${API_URL}/articles/bestsellers?limit=${limit}`, {
      next: { revalidate: CACHE_DURATIONS.ISR_REVALIDATE_SECONDS, tags: ["articles", "bestsellers"] },
    });

    if (!res.ok) {
      throw new Error(`Erreur API bestsellers: ${res.status}`);
    }

    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return data as Article[];
    }
    return FALLBACK_BESTSELLERS.slice(0, limit);
  } catch {
    return FALLBACK_BESTSELLERS.slice(0, limit);
  }
}

/**
 * Récupère un article par son ID via l'API Railway
 */
export async function getArticleById(id: number): Promise<Article | null> {
  if (!API_URL) {
    return FALLBACK_BESTSELLERS.find((a) => a.id === id) || FALLBACK_BESTSELLERS[0] || null;
  }
  try {
    const res = await fetch(`${API_URL}/articles/${id}`, {
      next: { revalidate: CACHE_DURATIONS.ISR_REVALIDATE_SECONDS, tags: ["articles"] },
    });

    if (!res.ok) {
      return FALLBACK_BESTSELLERS.find((a) => a.id === id) || null;
    }
    const data = await res.json();
    return data as Article;
  } catch {
    return FALLBACK_BESTSELLERS.find((a) => a.id === id) || null;
  }
}

/**
 * Récupère les Collections actives via l'API Backend Railway
 */
export async function getCollections(limit: number = 3): Promise<CollectionItem[]> {
  if (!API_URL) return FALLBACK_COLLECTIONS.slice(0, limit);
  try {
    const res = await fetch(`${API_URL}/collections?active_only=true`, {
      next: { revalidate: CACHE_DURATIONS.ISR_REVALIDATE_SECONDS, tags: ["collections"] },
    });

    if (!res.ok) {
      throw new Error(`Erreur API collections: ${res.status}`);
    }

    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      const activeCols = data as CollectionItem[];
      return limit > 0 ? activeCols.slice(0, limit) : activeCols;
    }
    return FALLBACK_COLLECTIONS.slice(0, limit);
  } catch {
    return FALLBACK_COLLECTIONS.slice(0, limit);
  }
}


/**
 * Durées de cache centralisées pour l'application.
 * Modifier ces constantes met à jour automatiquement l'ISR, les images,
 * le cache navigateur et les en-têtes statiques.
 */
export const CACHE_DURATIONS = {
  /** ISR Next.js pour les données catalogue/collections (API Railway) : 3 heures */
  ISR_REVALIDATE_SECONDS: 3 * 60 * 60,

  /** Cache minimum des images optimisées (Supabase Storage, etc.) via /_next/image : 4 heures */
  IMAGE_MINIMUM_TTL_SECONDS: 4 * 60 * 60,

  /** Cache navigateur (sessionStorage + fallback mémoire) : 6 heures */
  SESSION_TTL_MS: 6 * 60 * 60 * 1000,

  /** Cache HTTP pour les fichiers statiques locaux (dossier public/) : 1 an */
  STATIC_ASSET_MAX_AGE_SECONDS: 365 * 24 * 60 * 60,
} as const;

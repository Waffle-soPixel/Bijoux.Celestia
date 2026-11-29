import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const BUCKET_ARTICLES = "articles";

export function getPublicStorageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("/") || path.startsWith("http://") || path.startsWith("https://")) return path;
  const { data } = supabase.storage.from(BUCKET_ARTICLES).getPublicUrl(path);
  return data.publicUrl;
}


import type { Locale } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";
import type { CareerPost } from "@/types/database.types";

/**
 * Job posts are written in one language in the admin panel, and have no language field.
 * The Arabic version shows only posts with an Arabic title, and the English versions only the others, so the languages never mix.
 */
const belongsIn = (locale: Locale, post: CareerPost) => /[\u0600-\u06FF]/.test(post.title) === (locale === "ar");

/** Null when the list can't be read, so the page can say so. */
export const openRoles = async (locale: Locale): Promise<CareerPost[] | null> => {
  try {
    const { data, error } = await createClient().from("careers_posts").select("*").eq("is_active", true).order("is_featured", { ascending: false }).order("created_at", { ascending: false });
    if (error) throw error;
    return ((data || []) as CareerPost[]).filter((post) => belongsIn(locale, post));
  } catch (error) {
    console.error("Careers: could not read open roles:", error instanceof Error ? error.message : error);
    return null;
  }
};

/** One open role, if it belongs in this version. */
export const openRole = async (locale: Locale, slug: string): Promise<CareerPost | null> => {
  const { data } = await createClient().from("careers_posts").select("*").eq("slug", slug).eq("is_active", true).single();
  return data && belongsIn(locale, data) ? data : null;
};

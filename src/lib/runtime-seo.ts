import { createClient } from "@/lib/supabase/client";

export interface RuntimeSeoData {
  id: string;
  page_path: string;
  title: string;
  description: string;
  keywords: string[];
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  og_type: string | null;
  twitter_card: string | null;
  twitter_title: string | null;
  twitter_description: string | null;
  twitter_image: string | null;
  canonical_url: string | null;
  robots: string | null;
  schema_markup: Record<string, unknown> | null;
}

/** Reads a page's row from the admin SEO panel. Pages refresh every few minutes, so edits show soon after saving. */
export async function getRuntimeSeoData(pagePath: string): Promise<RuntimeSeoData | null> {
  try {
    const { data, error } = await createClient().from("seo_pages").select("*").eq("page_path", pagePath).maybeSingle();
    if (error) throw error;
    const row = data as RuntimeSeoData | null;
    // A row without a title would blank the page title, so fall back to the default.
    return row?.title ? row : null;
  } catch (error) {
    console.error(`SEO panel: could not read the row for ${pagePath}:`, error instanceof Error ? error.message : error);
    return null;
  }
}

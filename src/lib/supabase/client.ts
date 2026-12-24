import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

/**
 * Supabase in the browser, for the admin area. The session is kept in cookies so the
 * server can check it before an admin page opens (see guard.ts). One client is shared.
 * Code that runs on the server uses ./server instead.
 */
export const createClient = (): SupabaseClient<Database> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Missing Supabase environment variables");
  return createBrowserClient<Database>(url, key) as unknown as SupabaseClient<Database>;
};

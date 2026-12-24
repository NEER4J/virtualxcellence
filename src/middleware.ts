import type { NextRequest } from "next/server";
import { guardAdmin } from "@/lib/supabase/guard";

/** Runs before every admin page. Next.js only loads this file from src/, because the app lives there. */
export const middleware = (request: NextRequest) => guardAdmin(request);

// Admin addresses only: public pages are cached and must not wait for a sign-in check.
export const config = { matcher: ["/admin", "/admin/:path*"] };

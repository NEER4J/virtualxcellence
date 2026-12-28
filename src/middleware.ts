import { NextResponse, type NextRequest } from "next/server";
import { CHOICE, isLocale, versionFor, versions } from "@/i18n/config";
import { guardAdmin } from "@/lib/supabase/guard";

/**
 * Admin addresses: checks the sign-in.
 * The home page: sends visitors from India and the Arab countries to their version, unless they chose one themselves.
 * Other pages are never redirected, so a link always opens the page it names.
 */
export const middleware = (request: NextRequest) => {
  if (request.nextUrl.pathname !== "/") return guardAdmin(request);
  const chosen = request.cookies.get(CHOICE)?.value;
  const version = isLocale(chosen) ? chosen : versionFor(request.headers.get("x-vercel-ip-country"));
  if (version === "en") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = versions[version].prefix;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
};

// Only these addresses: every other page is cached and must not wait for a check.
export const config = { matcher: ["/", "/admin", "/admin/:path*"] };

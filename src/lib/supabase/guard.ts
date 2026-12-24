import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const LOGIN = "/admin/login";

/**
 * Lets a request reach an admin page only when the visitor is signed in and listed in admin_users.
 * Everyone else goes to the login page. If the check itself fails, the page stays closed.
 *
 * This protects the pages. The data is protected by the database rules in supabase/secure-admin.sql.
 */
export async function guardAdmin(request: NextRequest) {
  let response = NextResponse.next({ request });
  const path = request.nextUrl.pathname;
  if (path === LOGIN) return response;

  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (all) => {
        all.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        all.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const toLogin = (reason?: "admin") => {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN;
    url.search = "";
    url.searchParams.set("next", path + request.nextUrl.search);
    if (reason) url.searchParams.set("reason", reason);
    const redirect = NextResponse.redirect(url);
    // Keep any refreshed or cleared session cookies.
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    redirect.headers.set("Cache-Control", "no-store");
    return redirect;
  };

  try {
    // getUser asks Supabase to confirm the session. getSession would trust the cookie.
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) return toLogin();
    const { data: admin } = await supabase.from("admin_users").select("email").eq("email", user.email).maybeSingle();
    if (!admin) return toLogin("admin");
  } catch (error) {
    console.error("Admin check failed:", error instanceof Error ? error.message : error);
    return toLogin();
  }

  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

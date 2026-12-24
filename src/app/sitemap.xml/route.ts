import { company } from "@/content/company";
import { allPages } from "@/content/pages";
import { REDESIGNED } from "@/lib/runtime-seo";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 300;

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type Entry = { path: string; changed?: string };

/** Pages added in the admin SEO panel and open jobs. The sitemap still works if the database doesn't. */
async function fromDatabase(): Promise<Entry[]> {
  const db = createClient();
  const [pages, jobs] = await Promise.allSettled([
    db.from("seo_pages").select("page_path").eq("sitemap_included", true).gte("updated_at", REDESIGNED),
    db.from("careers_posts").select("slug, updated_at").eq("is_active", true),
  ]);
  const rows = <T>(r: PromiseSettledResult<{ data: T[] | null; error: unknown }>) => (r.status === "fulfilled" && !r.value.error ? r.value.data || [] : []);
  return [
    ...rows<{ page_path: string }>(pages as never).map((p) => ({ path: String(p.page_path) })),
    ...rows<{ slug: string; updated_at: string }>(jobs as never).map((j) => ({ path: `/careers/${j.slug}`, changed: j.updated_at?.slice(0, 10) })),
  ];
}

/** Old addresses that now redirect must not be listed. */
const retired = /^\/(services|home|blog|portfolio|case-studies|admin.*|api.*|(ai|creative|design|digital|marketing)-agency(\/.*)?)$/;

/** Pages that exist in English and Arabic. */
const pairs = [{ en: "/saudi-arabia-gcc", ar: "/ar/saudi-arabia-gcc" }];

export async function GET() {
  const url = (path: string) => escapeXml(company.url + (path === "/" ? "" : path));
  const all: Entry[] = [{ path: "/" }, ...allPages(), ...(await fromDatabase()).filter((p) => p.path.startsWith("/") && !retired.test(p.path))];
  const seen = new Set<string>();
  const rows = all.filter((p) => !seen.has(p.path) && seen.add(p.path)).map((p) => {
    const pair = pairs.find((x) => x.en === p.path || x.ar === p.path);
    const languages = pair ? Object.entries({ ...pair, "x-default": pair.en }).map(([l, to]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(to)}"/>`).join("") : "";
    return `  <url><loc>${url(p.path)}</loc>${p.changed ? `<lastmod>${p.changed}</lastmod>` : ""}${languages}</url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.join("\n")}
</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}

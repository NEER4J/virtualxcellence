import { bundles, topicByKey } from "@/content";
import { publishedArticles } from "@/content/articles";
import { company } from "@/content/company";
import { fill } from "@/i18n/text";
import { isLocale, localePath, versions } from "@/i18n/config";

export const revalidate = 300;

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });
  const c = bundles[locale], url = (path: string) => company.url + localePath(locale, path);
  const items = publishedArticles(locale).map((a) => `    <item>
      <title>${x(a.title)}</title>
      <link>${url(`/insights/${a.slug}`)}</link>
      <guid isPermaLink="true">${url(`/insights/${a.slug}`)}</guid>
      <description>${x(a.description)}</description>
      <category>${x(topicByKey(c, a.topic).title)}</category>
      <pubDate>${new Date(`${a.published}T09:00:00Z`).toUTCString()}</pubDate>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${x(fill(c.pages.insights.feed, { company: company.name }))}</title>
    <link>${url("/insights")}</link>
    <atom:link href="${url("/insights/feed.xml")}" rel="self" type="application/rss+xml" />
    <description>${x(c.seo["/insights"].description)}</description>
    <language>${versions[locale].lang.toLowerCase()}</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

import { topicByKey } from "@/content/article-topics";
import { publishedArticles } from "@/content/articles";
import { company } from "@/content/company";
import { seo } from "@/content/seo";

export const revalidate = 300;

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = publishedArticles().map((a) => `    <item>
      <title>${x(a.title)}</title>
      <link>${company.url}/insights/${a.slug}</link>
      <guid isPermaLink="true">${company.url}/insights/${a.slug}</guid>
      <description>${x(a.description)}</description>
      <category>${x(topicByKey(a.topic).title)}</category>
      <pubDate>${new Date(`${a.published}T09:00:00Z`).toUTCString()}</pubDate>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${x(company.name)} Insights</title>
    <link>${company.url}/insights</link>
    <atom:link href="${company.url}/insights/feed.xml" rel="self" type="application/rss+xml" />
    <description>${x(seo["/insights"].description)}</description>
    <language>en-ca</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

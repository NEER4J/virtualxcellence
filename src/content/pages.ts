import { locales, type Locale } from "@/i18n/config";
import { bundles } from ".";
import { articlesInTopic, getArticle, publishedArticles } from "./articles";

export interface PageEntry {
  path: string;
  title: string;
  /** ISO date of the last change, where one is known. */
  changed?: string;
}

/** Every public page of a version. Feeds the sitemap page and /sitemap.xml. A function, so articles dated for later join on their day. */
export const pageGroups = (locale: Locale): { group: string; pages: PageEntry[] }[] => {
  const c = bundles[locale], t = c.pages.sitemap.names;
  const topics = c.articleTopics.filter((x) => articlesInTopic(locale, x.key).length);
  return [
    { group: t.solutions, pages: [{ path: "/solutions", title: t.allSolutions }, ...c.solutions.map((s) => ({ path: `/solutions/${s.slug}`, title: s.title }))] },
    { group: t.services, pages: c.services.map((s) => ({ path: `/services/${s.slug}`, title: s.title })) },
    { group: t.industries, pages: [{ path: "/industries", title: t.allIndustries }, ...c.industries.map((i) => ({ path: `/industries/${i.slug}`, title: i.title }))] },
    { group: t.work, pages: [{ path: "/work", title: t.work }, ...c.engagements.filter((e) => e.caseStudy).map((e) => ({ path: `/work/${e.slug}`, title: `${e.sector}: ${e.title}` })), { path: "/lab", title: t.lab }] },
    { group: t.company, pages: [["/about", t.about], ["/about/leadership", t.leadership], ["/about/credentials", t.credentials], ["/about/locations", t.locations], ["/careers", t.careers], ["/contact", t.contact], ...(locale === "ar" ? [["/saudi-arabia-gcc", t.region]] : [])].map(([path, title]) => ({ path, title })) },
    { group: t.insights, pages: [{ path: "/insights", title: t.allInsights, changed: publishedArticles(locale)[0]?.published }, ...topics.map((x) => ({ path: `/insights/topics/${x.slug}`, title: x.title, changed: articlesInTopic(locale, x.key)[0].published }))] },
    ...topics.map((x) => ({ group: `${t.guides}: ${x.title}`, pages: articlesInTopic(locale, x.key).map((a) => ({ path: `/insights/${a.slug}`, title: a.title, changed: a.updated || a.published })) })),
    { group: t.legal, pages: [["/privacy-policy", c.ui.footer.legal.privacy], ["/terms-conditions", c.ui.footer.legal.terms], ["/terms-of-sale", c.ui.footer.legal.sale], ["/refund-policy", c.ui.footer.legal.refund]].map(([path, title]) => ({ path, title })) },
  ];
};

export const allPages = (locale: Locale): PageEntry[] => [{ path: "/", title: bundles[locale].ui.home }, ...pageGroups(locale).flatMap((g) => g.pages)];

/** The versions in which a page exists as a page of its own. Search engines are told about exactly these. */
export const versionsOf = (path: string): Locale[] => {
  const [, first, slug, topic] = path.split("/");
  if (path === "/saudi-arabia-gcc") return ["ar"];
  if (first === "careers" && slug) return ["en"];
  if (first === "insights" && slug === "topics") return locales.filter((l) => { const t = bundles[l].articleTopics.find((x) => x.slug === topic); return t && l !== "in" && articlesInTopic(l, t.key).length > 0; });
  // India shows the English articles, so the main site keeps the search listing.
  if (first === "insights" && slug) return (["en", "ar"] as Locale[]).filter((l) => getArticle(l, slug));
  return [...locales];
};

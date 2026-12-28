import { localePath, type Locale } from "@/i18n/config";
import { loadArticles } from "@/lib/articles/load";
import type { Article } from "@/lib/articles/parse";
import { articleTopics } from "./en/article-topics";
import { media, type Photo } from "./media";

export type { Article };

/** Shown first on the Insights page. */
export const featured = ["invoice-processing-automation-cost", "windows-server-2016-end-of-support", "who-owns-outsourced-source-code-canada", "how-to-set-rto-and-rpo", "fractional-cto-vs-it-director", "before-you-start-an-ai-pilot"];

/** Where the subject of a photo sits, so cards and headers crop around it. Photos not listed are centred. */
export const imageFocus: Record<string, string> = {
  advisor: "22% 26%", briefing: "42% 34%", "boardroom-poster": "50% 40%", "bridge-wide": "10% 50%", "callcentre-r": "30% 30%", coffee: "56% 24%", columns: "70% 60%", datacentre: "70% 50%", dawn: "50% 70%", developer: "62% 30%", education: "20% 34%", factory: "40% 34%", finance: "40% 46%", "gulf-lead": "60% 22%", healthcare: "64% 34%", hero: "62% 30%", "hero-team": "72% 60%", logistics: "34% 28%", meeting: "82% 34%", "overlook-r": "30% 34%", pair: "58% 40%", paperwork: "64% 34%", payment: "40% 55%", planning: "80% 40%", retail: "50% 20%", riyadh: "50% 40%", "robots-poster": "40% 40%", server: "76% 26%", soc: "66% 22%", summit: "52% 46%", support: "46% 28%", thinker: "42% 18%", toronto: "60% 60%", "warehouse-poster": "54% 26%", workshop: "78% 44%",
};

/**
 * Articles of a version, newest first. The Arabic site has its own files. India reads the English ones,
 * without those written only for Canada. A future date keeps an article hidden until that day, and a
 * `hold` line keeps it hidden on the live site until the line is removed.
 */
export const publishedArticles = (locale: Locale): Article[] => {
  const today = new Date().toISOString().slice(0, 10);
  const live = process.env.NODE_ENV === "production";
  const rank = (a: Article) => { const i = featured.indexOf(a.slug); return i < 0 ? featured.length : i; };
  return loadArticles(locale === "ar" ? "ar" : "en")
    .filter((a) => a.published <= today && !(live && a.hold) && !(a.only && a.only !== locale))
    .sort((a, b) => b.published.localeCompare(a.published) || rank(a) - rank(b) || a.title.localeCompare(b.title));
};

/** One article. Links to articles that aren't shown in this version become plain text, so nothing leads to a missing page. */
export const getArticle = (locale: Locale, slug: string): Article | undefined => {
  const shown = publishedArticles(locale), a = shown.find((x) => x.slug === slug);
  if (!a) return undefined;
  const clean = (html: string) => html
    .replace(/<a href="\/insights\/([\w-]+)[^"]*">([\s\S]*?)<\/a>/g, (link, to, text) => (to === "topics" || shown.some((x) => x.slug === to) ? link : text))
    .replace(/<a href="(\/[^"]*)"/g, (_, href) => `<a href="${localePath(locale, href)}"`);
  return { ...a, html: clean(a.html), faq: a.faq.map((f) => ({ ...f, html: clean(f.html) })) };
};
export const articlesInTopic = (locale: Locale, topic: string) => publishedArticles(locale).filter((a) => a.topic === topic);

const topicForPage = (path: string) => articleTopics.find((t) => t.pages.some((p) => p.href === path))?.key;

/** Reading that supports a page: articles written for it first, then others on the same subject. */
export const articlesForPage = (locale: Locale, path: string, count = 3) => {
  const all = publishedArticles(locale), topic = topicForPage(path);
  const own = all.filter((a) => a.page === path);
  const near = own.concat(all.filter((a) => a.page !== path && a.topic === topic));
  if (!near.length) return near;
  // Fills the row with the articles shown first, where a subject has only one or two.
  return near.concat(all.filter((a) => !near.includes(a))).slice(0, count);
};

export const relatedArticles = (locale: Locale, a: Article, count = 3) => {
  const all = publishedArticles(locale).filter((x) => x.slug !== a.slug);
  const picked = a.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is Article => Boolean(x));
  return picked.concat(all.filter((x) => x.topic === a.topic && !picked.includes(x))).slice(0, count);
};

export const articlePhoto = (a: Pick<Article, "image" | "topic">): Photo => {
  const topic = articleTopics.find((t) => t.key === a.topic);
  return a.image ? { src: `/assets/imgs/site/${a.image}.webp`, focus: imageFocus[a.image] } : topic ? topic.photo : { src: media.briefing.src };
};

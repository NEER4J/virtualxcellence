import { loadArticles } from "@/lib/articles/load";
import type { Article } from "@/lib/articles/parse";
import { articleTopics, featured, imageFocus, topicForPage } from "./article-topics";
import { media, type Photo } from "./media";

export type { Article };

/** Articles whose date has come, newest first. A future date keeps an article hidden until that day. */
export const publishedArticles = (): Article[] => {
  const today = new Date().toISOString().slice(0, 10);
  const rank = (a: Article) => { const i = featured.indexOf(a.slug); return i < 0 ? featured.length : i; };
  return loadArticles().filter((a) => a.published <= today).sort((a, b) => b.published.localeCompare(a.published) || rank(a) - rank(b) || a.title.localeCompare(b.title));
};

export const getArticle = (slug: string) => publishedArticles().find((a) => a.slug === slug);
export const articlesInTopic = (topic: string) => publishedArticles().filter((a) => a.topic === topic);

/** Reading that supports a page: articles written for it first, then others on the same subject. */
export const articlesForPage = (path: string, count = 3) => {
  const all = publishedArticles(), topic = topicForPage(path);
  const own = all.filter((a) => a.page === path);
  return own.concat(all.filter((a) => a.page !== path && a.topic === topic)).slice(0, count);
};

export const relatedArticles = (a: Article, count = 3) => {
  const all = publishedArticles().filter((x) => x.slug !== a.slug);
  const picked = a.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is Article => Boolean(x));
  return picked.concat(all.filter((x) => x.topic === a.topic && !picked.includes(x))).slice(0, count);
};

export const articlePhoto = (a: Pick<Article, "image" | "topic">): Photo => {
  const topic = articleTopics.find((t) => t.key === a.topic);
  return a.image ? { src: `/assets/imgs/site/${a.image}.webp`, focus: imageFocus[a.image] } : topic ? topic.photo : { src: media.briefing.src };
};

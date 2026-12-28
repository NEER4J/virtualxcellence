import { topicByKey } from "@/content";
import { articlePhoto, articlesForPage, publishedArticles } from "@/content/articles";
import { Band } from "@/components/landing/sections";
import { content, getLocale } from "@/i18n/server";
import { count, fill } from "@/i18n/text";
import { PhotoLinks } from "./blocks";
import { Button } from "./ui";

/** Three articles that help someone deciding on this page's subject. The home page shows the featured ones. */
const RelatedReading = ({ path, title }: { path: string; title?: string }) => {
  const locale = getLocale(), c = content(), t = c.ui.reading, home = path === "/";
  const items = home ? publishedArticles(locale).slice(0, 3) : articlesForPage(locale, path);
  if (!items.length) return null;
  const topic = topicByKey(c, items[0].topic);
  return (
    <Band title={title || t.title} intro={t.intro} action={home ? <Button href="/insights" variant="soft">{t.all}</Button> : <Button href={`/insights/topics/${topic.slug}`} variant="soft">{fill(t.more, { topic: topic.title.replace(/^(?!AI)./, (x) => x.toLowerCase()) })}</Button>}>
      <PhotoLinks items={items.map((a) => ({ title: a.title, text: a.description, tag: count(locale, c.ui.minutes, a.minutes), href: `/insights/${a.slug}`, photo: articlePhoto(a) }))} />
    </Band>
  );
};

export default RelatedReading;

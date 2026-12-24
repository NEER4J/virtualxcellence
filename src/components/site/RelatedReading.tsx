import { topicByKey } from "@/content/article-topics";
import { articlePhoto, articlesForPage, publishedArticles } from "@/content/articles";
import { Band } from "@/components/landing/sections";
import { PhotoLinks } from "./blocks";
import { Button } from "./ui";

/** Three articles that help someone deciding on this page's subject. The home page shows the featured ones. */
const RelatedReading = ({ path, title = "Before you decide" }: { path: string; title?: string }) => {
  const home = path === "/";
  const items = home ? publishedArticles().slice(0, 3) : articlesForPage(path);
  if (!items.length) return null;
  const topic = topicByKey(items[0].topic);
  return (
    <Band title={title} intro="Practical guides with worked examples and linked sources." action={home ? <Button href="/insights" variant="soft">See every guide</Button> : <Button href={`/insights/topics/${topic.slug}`} variant="soft">{`More on ${topic.title.replace(/^(?!AI)./, (c) => c.toLowerCase())}`}</Button>}>
      <PhotoLinks items={items.map((a) => ({ title: a.title, text: a.description, tag: `${a.minutes} min read`, href: `/insights/${a.slug}`, photo: articlePhoto(a) }))} />
    </Band>
  );
};

export default RelatedReading;

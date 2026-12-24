import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import JsonLd from "@/components/SEO/JsonLd";
import { Band, Enquire } from "@/components/landing/sections";
import SlimHero from "@/components/landing/SlimHero";
import { PhotoLinks } from "@/components/site/blocks";
import { Button } from "@/components/site/ui";
import { articleTopics, topicBySlug } from "@/content/article-topics";
import { articlePhoto, articlesInTopic } from "@/content/articles";
import { pageMeta } from "@/lib/page-meta";
import { itemList, webPage } from "@/lib/schema";

export const revalidate = 300;
export const generateStaticParams = () => articleTopics.map((t) => ({ topic: t.slug }));

interface Props { params: Promise<{ topic: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = topicBySlug((await params).topic);
  return t ? pageMeta(`/insights/topics/${t.slug}`, { title: `${t.title}: Practical Guides`, description: t.description }) : {};
}

export default async function TopicPage({ params }: Props) {
  const t = topicBySlug((await params).topic);
  const items = t ? articlesInTopic(t.key) : [];
  if (!t || !items.length) notFound();
  const path = `/insights/topics/${t.slug}`;
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={t.photo} title={t.heading} lead={t.intro} meta={`${items.length} ${items.length === 1 ? "guide" : "guides"}`} trail={[{ label: "Insights", href: "/insights" }, { label: t.title, href: path }]} />
        <Band title={items.length === 1 ? "One guide so far" : `All ${items.length} guides`}>
          <PhotoLinks items={items.map((a) => ({ title: a.title, text: a.description, tag: `${a.minutes} min read`, href: `/insights/${a.slug}`, photo: articlePhoto(a) }))} />
        </Band>
        <Band tone="soft" title="Work with us on this">
          <div className="vx-actions tpc-links">{t.pages.map((p) => <Button key={p.href} href={p.href} variant="inverse">{p.title}</Button>)}</div>
        </Band>
        <Band title="Other subjects">
          <ul className="tpc-other">{articleTopics.filter((x) => x !== t && articlesInTopic(x.key).length).map((x) => <li key={x.key}><a href={`/insights/topics/${x.slug}`}>{x.title}</a></li>)}</ul>
        </Band>
        <Enquire title="Didn't find your question?" text="Ask it here. We'll reply by email." topic="project" back={t.photo} />
      </main>
      <JsonLd data={[webPage(path, t.title, t.description, "CollectionPage"), itemList(t.title, items.map((a) => ({ title: a.title, href: `/insights/${a.slug}` })))]} />
      <FooterSection cta={false} />
    </div>
  );
}

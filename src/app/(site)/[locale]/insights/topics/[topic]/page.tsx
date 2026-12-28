import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import JsonLd from "@/components/SEO/JsonLd";
import { Band, Enquire } from "@/components/landing/sections";
import SlimHero from "@/components/landing/SlimHero";
import { PhotoLinks } from "@/components/site/blocks";
import { Button } from "@/components/site/ui";
import { bundles, type Content } from "@/content";
import { articlePhoto, articlesInTopic } from "@/content/articles";
import Link from "@/i18n/Link";
import { localePath, locales, versions } from "@/i18n/config";
import { openPage } from "@/i18n/server";
import { count, fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import { itemList, webPage } from "@/lib/schema";

export const revalidate = 300;
export const generateStaticParams = () => locales.flatMap((locale) => bundles[locale].articleTopics.map((t) => ({ locale, topic: t.slug })));

interface Props { params: Promise<{ locale: string; topic: string }> }

const find = (c: Content, slug: string) => c.articleTopics.find((t) => t.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, topic } = await openPage(params), t = find(c, topic);
  return t ? pageMeta(`/insights/topics/${t.slug}`, { title: fill(c.pages.insights.topic.title, { topic: t.title }), description: t.description }) : {};
}

export default async function TopicPage({ params }: Props) {
  const { c, locale, topic } = await openPage(params), t = find(c, topic), w = c.pages.insights;
  const items = t ? articlesInTopic(locale, t.key) : [];
  if (!t || !items.length) notFound();
  const path = `/insights/topics/${t.slug}`;
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={t.photo} title={t.heading} lead={t.intro} meta={count(locale, w.guides, items.length)} trail={[{ label: w.crumb, href: "/insights" }, { label: t.title, href: path }]} />
        <Band title={items.length === 1 ? w.topic.one : fill(w.topic.all, { n: items.length })}>
          <PhotoLinks items={items.map((a) => ({ title: a.title, text: a.description, tag: count(locale, c.ui.minutes, a.minutes), href: `/insights/${a.slug}`, photo: articlePhoto(a) }))} />
        </Band>
        <Band tone="soft" title={w.topic.work}>
          <div className="vx-actions tpc-links">{t.pages.map((p) => <Button key={p.href} href={p.href} variant="inverse">{p.title}</Button>)}</div>
        </Band>
        <Band title={w.topic.other}>
          <ul className="tpc-other">{c.articleTopics.filter((x) => x !== t && articlesInTopic(locale, x.key).length).map((x) => <li key={x.key}><Link href={`/insights/topics/${x.slug}`}>{x.title}</Link></li>)}</ul>
        </Band>
        <Enquire title={w.topic.enquire.title} text={w.topic.enquire.text} topic="project" back={t.photo} />
      </main>
      <JsonLd data={[webPage(localePath(locale, path), t.title, t.description, "CollectionPage", versions[locale].lang), itemList(t.title, items.map((a) => ({ title: a.title, href: `/insights/${a.slug}` })))]} />
      <FooterSection cta={false} />
    </div>
  );
}

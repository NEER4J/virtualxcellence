import Link from "@/i18n/Link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import JsonLd from "@/components/SEO/JsonLd";
import PageSchema from "@/components/SEO/PageSchema";
import Backdrop from "@/components/landing/Backdrop";
import { Band, Enquire } from "@/components/landing/sections";
import { Collage } from "@/components/landing/showcase";
import ArticleIndex from "@/components/site/ArticleIndex";
import Photo from "@/components/site/Photo";
import { Button, Trail } from "@/components/site/ui";
import { topicByKey } from "@/content";
import { articlePhoto, articlesInTopic, publishedArticles } from "@/content/articles";
import { media } from "@/content/media";
import { openPage } from "@/i18n/server";
import { count, fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import { itemList } from "@/lib/schema";

/** Rebuilt at most every five minutes, so articles dated for today appear by themselves. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/insights"); };

const InsightsPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params);
  const t = c.pages.insights, articles = publishedArticles(locale), topics = c.articleTopics.filter((x) => articlesInTopic(locale, x.key).length);
  const [first, ...rest] = articles;
  return (
    <div className="body-wrapper">
      <main>
        <section className="vx ld-hero ld-hero--cover ld-hero--reads">
          <Backdrop back={{ src: media.briefing.src, focus: "42% 40%" }} eager />
          <div className="ld-hero__text">
            <Trail items={[{ label: t.crumb, href: "/insights" }]} />
            <h1>{t.title}</h1>
            <p>{fill(t.lead, { n: articles.length })}</p>
            <div className="vx-actions"><Button href="#all">{t.find}</Button></div>
          </div>
          <ul className="ld-reads">
            {[first, ...rest.slice(0, 2)].map((x) => (
              <li key={x.slug}><Link href={`/insights/${x.slug}`}><Photo src={articlePhoto(x).src} focus={articlePhoto(x).focus} sizes="160px" /><span><small>{topicByKey(c, x.topic).title} · {count(locale, t.minutes, x.minutes)}</small><b>{x.title}</b></span></Link></li>
            ))}
          </ul>
        </section>
        <Band title={t.start}>
          <ul className="tpc">
            {topics.map((x) => (
              <li key={x.key}>
                <Photo src={x.photo.src} focus={x.photo.focus} sizes="(max-width: 767px) 100vw, 50vw" />
                <h3><Link href={`/insights/topics/${x.slug}`}>{x.title}</Link></h3>
                <p>{x.intro}</p>
                <span>{count(locale, t.guides, articlesInTopic(locale, x.key).length)}</span>
              </li>
            ))}
          </ul>
        </Band>
        <Band id="all" tone="soft" title={t.every}>
          <ArticleIndex
            t={t.index}
            topics={topics.map(({ key, title }) => ({ key, title }))}
            items={articles.map((a) => ({ slug: a.slug, title: a.title, description: a.description, topic: a.topic, label: topicByKey(c, a.topic).title, time: count(locale, t.minutes, a.minutes) }))}
          />
        </Band>
        <Collage flip photos={[{ src: media.support.src, focus: "46% 36%" }, { src: media.developer.src, focus: "62% 30%" }, { src: media.pair.src, focus: "58% 46%" }]} note={t.demos.note}>
          <h2>{t.demos.title}</h2>
          <p>{t.demos.text}</p>
          <Button href="/lab" variant="soft">{t.demos.button}</Button>
        </Collage>
        <Enquire title={t.enquire.title} text={t.enquire.text} topic="project" back={{ src: media.dawn.src, focus: "50% 70%" }} />
      </main>
      <PageSchema path="/insights" type="CollectionPage" />
      <JsonLd data={itemList(t.crumb, articles.map((a) => ({ title: a.title, href: `/insights/${a.slug}` })))} />
      <FooterSection cta={false} />
    </div>
  );
};

export default InsightsPage;

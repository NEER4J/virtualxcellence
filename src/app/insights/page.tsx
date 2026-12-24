import Link from "next/link";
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
import { articleTopics, topicByKey } from "@/content/article-topics";
import { articlePhoto, articlesInTopic, publishedArticles } from "@/content/articles";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import { itemList } from "@/lib/schema";

/** Rebuilt at most every five minutes, so articles dated for today appear by themselves. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/insights");

const InsightsPage = () => {
  const articles = publishedArticles();
  const [first, ...rest] = articles;
  return (
    <div className="body-wrapper">
      <main>
        <section className="vx ld-hero ld-hero--cover ld-hero--reads">
          <Backdrop back={{ src: media.briefing.src, focus: "42% 40%" }} eager />
          <div className="ld-hero__text">
            <Trail items={[{ label: "Insights", href: "/insights" }]} />
            <h1>Straight answers before you spend</h1>
            <p>What it costs, how long it takes, what can go wrong and what to ask. {articles.length} practical guides with worked examples and linked sources.</p>
            <div className="vx-actions"><Button href="#all">Find a guide</Button></div>
          </div>
          <ul className="ld-reads">
            {[first, ...rest.slice(0, 2)].map((x) => (
              <li key={x.slug}><Link href={`/insights/${x.slug}`}><Photo src={articlePhoto(x).src} focus={articlePhoto(x).focus} sizes="160px" /><span><small>{topicByKey(x.topic).title}, {x.minutes} min</small><b>{x.title}</b></span></Link></li>
            ))}
          </ul>
        </section>
        <Band title="Start with your question">
          <ul className="tpc">
            {articleTopics.map((t) => {
              const inside = articlesInTopic(t.key);
              return inside.length > 0 && (
                <li key={t.key}>
                  <Photo src={t.photo.src} focus={t.photo.focus} sizes="(max-width: 767px) 100vw, 50vw" />
                  <h3><Link href={`/insights/topics/${t.slug}`}>{t.title}</Link></h3>
                  <p>{t.intro}</p>
                  <span>{inside.length} {inside.length === 1 ? "guide" : "guides"}</span>
                </li>
              );
            })}
          </ul>
        </Band>
        <Band id="all" tone="soft" title="Every guide">
          <ArticleIndex
            topics={articleTopics.filter((t) => articlesInTopic(t.key).length).map(({ key, title }) => ({ key, title }))}
            items={articles.map((a) => ({ slug: a.slug, title: a.title, description: a.description, topic: a.topic, label: topicByKey(a.topic).title, minutes: a.minutes }))}
          />
        </Band>
        <Collage flip photos={[{ src: media.support.src, focus: "46% 36%" }, { src: media.developer.src, focus: "62% 30%" }, { src: media.pair.src, focus: "58% 46%" }]} note="Three demos that run in your browser.">
          <h2>Rather see it than read it?</h2>
          <p>The Innovation Lab has a knowledge search, an invoice agent and a before-and-after calculator you can use now.</p>
          <Button href="/lab" variant="soft">Open the Innovation Lab</Button>
        </Collage>
        <Enquire title="Have a question we should answer?" text="Tell us what you're trying to decide." topic="project" back={{ src: media.dawn.src, focus: "50% 70%" }} />
      </main>
      <PageSchema path="/insights" type="CollectionPage" />
      <JsonLd data={itemList("Insights", articles.map((a) => ({ title: a.title, href: `/insights/${a.slug}` })))} />
      <FooterSection cta={false} />
    </div>
  );
};

export default InsightsPage;

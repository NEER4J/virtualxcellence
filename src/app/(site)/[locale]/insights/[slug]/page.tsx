import type { Metadata } from "next";
import Link from "@/i18n/Link";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import JsonLd from "@/components/SEO/JsonLd";
import SlimHero from "@/components/landing/SlimHero";
import { Faq, PhotoLinks } from "@/components/site/blocks";
import Toc from "@/components/site/Toc";
import { Button, Section } from "@/components/site/ui";
import { topicByKey } from "@/content";
import { articlePhoto, getArticle, publishedArticles, relatedArticles } from "@/content/articles";
import { company } from "@/content/company";
import { locales } from "@/i18n/config";
import { openPage } from "@/i18n/server";
import { count, fill, formatDate } from "@/i18n/text";
import { ogImage, pageMeta } from "@/lib/page-meta";
import { article } from "@/lib/schema";

export const revalidate = 300;
export const generateStaticParams = () => locales.flatMap((locale) => publishedArticles(locale).map((a) => ({ locale, slug: a.slug })));

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, locale, slug } = await openPage(params), a = getArticle(locale, slug);
  return a ? pageMeta(`/insights/${a.slug}`, { title: a.title, description: a.description, type: "article", published: a.published, updated: a.updated, author: a.author, section: topicByKey(c, a.topic).title }) : {};
}

export default async function InsightPage({ params }: Props) {
  const { c, locale, slug } = await openPage(params), a = getArticle(locale, slug), t = c.pages.insights, x = t.article;
  if (!a) notFound();
  const path = `/insights/${a.slug}`, topic = topicByKey(c, a.topic), photo = articlePhoto(a);
  const help = c.articleTopics.flatMap((t) => t.pages).find((p) => p.href === a.page);
  const contents = [...a.headings, ...(a.faq.length ? [{ id: "common-questions", label: x.questions }] : []), ...(a.sources.length ? [{ id: "sources", label: x.sources }] : [])];
  const dates = a.updated ? fill(x.updated, { date: formatDate(locale, a.updated) }) : formatDate(locale, a.published);
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={photo} title={a.title} lead={a.description} meta={`${a.author || company.name} · ${dates} · ${count(locale, c.ui.minutes, a.minutes)}`} trail={[{ label: t.crumb, href: "/insights" }, { label: topic.title, href: `/insights/topics/${topic.slug}` }, { label: a.title, href: path }]} />
        <div className="vx">
          <div className="container vx-article">
            <Toc items={contents} />
            <article className="vx-prose art">
              {a.takeaways.length > 0 && <aside className="art__short" aria-label={x.short}><strong>{x.short}</strong><ul>{a.takeaways.map((k) => <li key={k}>{k}</li>)}</ul></aside>}
              <div dangerouslySetInnerHTML={{ __html: a.html }} />
              {a.faq.length > 0 && <><h2 id="common-questions">{x.questions}</h2><Faq items={a.faq} /></>}
              {a.sources.length > 0 && <><h2 id="sources">{x.sources}</h2><ol className="art__sources">{a.sources.map((s) => <li key={s.url + s.name}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ol></>}
              {a.advice && <p className="art__note">{x.advice[a.advice]}</p>}
              {help && (
                <aside className="art__help">
                  <div><strong>{x.help.title}</strong><p>{x.help.text}</p></div>
                  <div className="vx-actions"><Button href="/contact">{c.ui.discuss}</Button><Link className="vx-link" href={help.href}>{help.title}</Link></div>
                </aside>
              )}
            </article>
          </div>
        </div>
        <Section flush title={x.next}>
          <PhotoLinks items={relatedArticles(locale, a).map((o) => ({ title: o.title, text: o.description, tag: `${topicByKey(c, o.topic).title} · ${count(locale, t.minutes, o.minutes)}`, href: `/insights/${o.slug}`, photo: articlePhoto(o) }))} />
        </Section>
      </main>
      <JsonLd data={article({ path, title: a.title, description: a.description, image: /og\.png$|ar-home/.test(ogImage(locale, path)) ? photo.src : ogImage(locale, path), published: a.published, updated: a.updated, author: a.author, words: a.words, section: topic.title, sources: a.sources.map((s) => s.url) })} />
      <FooterSection cta={false} />
    </div>
  );
}

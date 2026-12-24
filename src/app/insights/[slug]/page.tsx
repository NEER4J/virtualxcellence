import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import JsonLd from "@/components/SEO/JsonLd";
import SlimHero from "@/components/landing/SlimHero";
import { Faq, PhotoLinks } from "@/components/site/blocks";
import Toc from "@/components/site/Toc";
import { Button, Section } from "@/components/site/ui";
import { articleTopics, topicByKey } from "@/content/article-topics";
import { articlePhoto, getArticle, publishedArticles, relatedArticles } from "@/content/articles";
import { company } from "@/content/company";
import { formatDate } from "@/lib/dates";
import { ogImage, pageMeta } from "@/lib/page-meta";
import { article } from "@/lib/schema";

export const revalidate = 300;
export const generateStaticParams = () => publishedArticles().map((a) => ({ slug: a.slug }));

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMeta(`/insights/${a.slug}`, { title: a.title, description: a.description, type: "article", published: a.published, updated: a.updated, author: a.author, section: topicByKey(a.topic).title }) : {};
}

const adviceNote = { legal: "legal advice", tax: "tax advice", financial: "financial advice" };

export default async function InsightPage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/insights/${a.slug}`, topic = topicByKey(a.topic), photo = articlePhoto(a);
  const help = articleTopics.flatMap((t) => t.pages).find((p) => p.href === a.page);
  const contents = [...a.headings, ...(a.faq.length ? [{ id: "common-questions", label: "Common questions" }] : []), ...(a.sources.length ? [{ id: "sources", label: "Sources" }] : [])];
  const dates = a.updated ? `Updated ${formatDate(a.updated)}` : formatDate(a.published);
  return (
    <div className="body-wrapper">
      <main>
        <SlimHero back={photo} title={a.title} lead={a.description} meta={`${a.author || company.name} · ${dates} · ${a.minutes} min read`} trail={[{ label: "Insights", href: "/insights" }, { label: topic.title, href: `/insights/topics/${topic.slug}` }, { label: a.title, href: path }]} />
        <div className="vx">
          <div className="container vx-article">
            <Toc items={contents} />
            <article className="vx-prose art">
              {a.takeaways.length > 0 && <aside className="art__short" aria-label="In short"><strong>In short</strong><ul>{a.takeaways.map((t) => <li key={t}>{t}</li>)}</ul></aside>}
              <div dangerouslySetInnerHTML={{ __html: a.html }} />
              {a.faq.length > 0 && <><h2 id="common-questions">Common questions</h2><Faq items={a.faq} /></>}
              {a.sources.length > 0 && <><h2 id="sources">Sources</h2><ol className="art__sources">{a.sources.map((s) => <li key={s.url + s.name}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ol></>}
              {a.advice && <p className="art__note">This article is general information, not {adviceNote[a.advice]}. Rules change and every case is different, so check with a qualified adviser before you act on it.</p>}
              {help && (
                <aside className="art__help">
                  <div><strong>Working on this now?</strong><p>Tell us where you are and we&apos;ll say whether we can help. If not, we&apos;ll say that too.</p></div>
                  <div className="vx-actions"><Button href="/contact">Discuss your project</Button><Link className="vx-link" href={help.href}>{help.title}</Link></div>
                </aside>
              )}
            </article>
          </div>
        </div>
        <Section flush title="Read next">
          <PhotoLinks items={relatedArticles(a).map((o) => ({ title: o.title, text: o.description, tag: `${topicByKey(o.topic).title} · ${o.minutes} min`, href: `/insights/${o.slug}`, photo: articlePhoto(o) }))} />
        </Section>
      </main>
      <JsonLd data={article({ path, title: a.title, description: a.description, image: ogImage(path) === "/og.png" ? photo.src : ogImage(path), published: a.published, updated: a.updated, author: a.author, words: a.words, section: topic.title, sources: a.sources.map((s) => s.url) })} />
      <FooterSection cta={false} />
    </div>
  );
}

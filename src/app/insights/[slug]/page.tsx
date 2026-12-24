import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import Toc from "@/components/site/Toc";
import { PhotoLinks } from "@/components/site/blocks";
import { CheckList, DataTable, PageHero, Section, TextLink } from "@/components/site/ui";
import { company } from "@/content/company";
import { formatDate, getInsight, insights, kindLabels } from "@/content/insights";
import { defaultInsightPhoto, insightPhotos } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = getInsight((await params).slug);
  return x ? pageMeta(`/insights/${x.slug}`, x.title, x.summary) : {};
}

const photoOf = (slug: string) => insightPhotos[slug] || defaultInsightPhoto;
const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function InsightPage({ params }: Props) {
  const x = getInsight((await params).slug);
  if (!x) notFound();
  const contents = x.body.flatMap((b) => (b.type === "h" ? [{ id: anchor(b.text), label: b.text }] : []));
  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={photoOf(x.slug).src} focus={photoOf(x.slug).focus} title={x.title} lead={x.summary} trail={[{ label: "Insights", href: "/insights" }]} />
        <div className="vx">
          <div className="container vx-article">
            <Toc items={contents} />
            <article className="vx-prose">
              <p className="meta">{x.author || company.name} · {formatDate(x.published)} · {x.minutes} min read</p>
              {x.body.map((b, i) => {
                if (b.type === "h") return <h2 key={i} id={anchor(b.text)}>{b.text}</h2>;
                if (b.type === "ul") return <CheckList key={i} items={b.items} />;
                if (b.type === "table") return <DataTable key={i} head={b.head} rows={b.rows} />;
                return <p key={i}>{b.text}</p>;
              })}
              {x.slug === "how-retrieval-augmented-generation-fails" && <p><TextLink href="/lab#knowledge-search">Open the knowledge search demo</TextLink></p>}
            </article>
          </div>
        </div>
        <Section flush title="Read next">
          <PhotoLinks columns={2} items={insights.filter((o) => o !== x).slice(0, 2).map((o) => ({ title: o.title, text: o.summary, tag: `${kindLabels[o.kind]} · ${o.minutes} min`, href: `/insights/${o.slug}`, photo: photoOf(o.slug) }))} />
        </Section>
      </main>
      <FooterSection />
    </div>
  );
}

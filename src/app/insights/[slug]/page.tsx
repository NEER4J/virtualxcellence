import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { CheckList, DataTable, PageHero, Section, TextLink } from "@/components/site/ui";
import { company } from "@/content/company";
import { formatDate, getInsight } from "@/content/insights";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = getInsight((await params).slug);
  return x ? pageMeta(`/insights/${x.slug}`, x.title, x.summary) : {};
}

export default async function InsightPage({ params }: Props) {
  const x = getInsight((await params).slug);
  if (!x) notFound();
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title={x.title} lead={x.summary} trail={[{ label: "Insights", href: "/insights" }]} />
        <Section>
          <article className="vx-prose">
            <p className="vx-note" style={{ marginTop: 0, marginBottom: 32 }}>{x.author || company.name} · {formatDate(x.published)} · {x.minutes} min read</p>
            {x.body.map((b, i) => {
              if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "ul") return <CheckList key={i} items={b.items} />;
              if (b.type === "table") return <DataTable key={i} head={b.head} rows={b.rows} />;
              return <p key={i}>{b.text}</p>;
            })}
            {x.slug === "how-retrieval-augmented-generation-fails" && <p><TextLink href="/lab#knowledge-search">Open the knowledge search demo</TextLink></p>}
          </article>
        </Section>
      </main>
      <FooterSection />
    </div>
  );
}

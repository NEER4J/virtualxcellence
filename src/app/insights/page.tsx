import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PageHero, Section } from "@/components/site/ui";
import { formatDate, insights, kindLabels, type InsightKind } from "@/content/insights";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/insights", "Insights", "Practical notes on enterprise AI, delivery and data rules from Virtual Xcellence.");

const empty: Record<InsightKind, string> = {
  research: "Nothing published yet.",
  article: "Nothing published yet.",
  event: "We have no public events scheduled.",
};

const InsightsPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Insights" lead="Practical notes for people who have to choose, fund or run technology." />
      {(["article", "research", "event"] as InsightKind[]).map((kind, i) => {
        const items = insights.filter((x) => x.kind === kind);
        return (
          <Section key={kind} id={kind} title={kindLabels[kind]} tone={i % 2 ? "tint" : "plain"}>
            {items.length ? (
              <ul className="vx-posts">
                {items.map((x) => (
                  <li key={x.slug}>
                    <p className="meta">{formatDate(x.published)} · {x.minutes} min read</p>
                    <h3><Link href={`/insights/${x.slug}`}>{x.title}</Link></h3>
                    <p>{x.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{empty[kind]}</p>
            )}
          </Section>
        );
      })}
    </main>
    <FooterSection />
  </div>
);

export default InsightsPage;

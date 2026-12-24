import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { Button, PageHero, Section } from "@/components/site/ui";
import { formatDate, insights, kindLabels, type Insight } from "@/content/insights";
import { defaultInsightPhoto, insightPhotos } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/insights", "Insights", "Practical notes on enterprise AI, delivery and data rules from Virtual Xcellence.");

const photoOf = (x: Insight) => insightPhotos[x.slug] || defaultInsightPhoto;

const InsightsPage = () => {
  const [first, ...rest] = insights;
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title="Notes for people who choose, fund or run technology" lead="Short, practical notes on enterprise AI, delivery and data rules." />
        <article className="vx vx-lead-post">
          <Link href={`/insights/${first.slug}`} tabIndex={-1} aria-hidden="true"><img src={photoOf(first).src} alt="" style={{ objectPosition: photoOf(first).focus }} /></Link>
          <div>
            <p className="meta">{kindLabels[first.kind]} · {formatDate(first.published)} · {first.minutes} min read</p>
            <h2><Link href={`/insights/${first.slug}`}>{first.title}</Link></h2>
            <p>{first.summary}</p>
            <Button href={`/insights/${first.slug}`} variant="inverse">Read the article</Button>
          </div>
        </article>
        <Section title="More to read">
          <PhotoLinks columns={2} items={rest.map((x) => ({ title: x.title, text: x.summary, tag: `${kindLabels[x.kind]} · ${x.minutes} min`, href: `/insights/${x.slug}`, photo: photoOf(x) }))} />
        </Section>
      </main>
      <FooterSection />
    </div>
  );
};

export default InsightsPage;

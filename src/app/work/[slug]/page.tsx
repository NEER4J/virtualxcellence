import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Button, CheckList, DataTable, PageHero, Section } from "@/components/site/ui";
import { getCaseStudy } from "@/content/work";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getCaseStudy((await params).slug);
  return e ? pageMeta(`/work/${e.slug}`, `${e.title}: ${e.client}`, e.summary) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const e = getCaseStudy((await params).slug);
  if (!e?.caseStudy) notFound();
  const c = e.caseStudy;
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title={e.title} lead={e.summary} trail={[{ label: "Our work", href: "/work" }]} />
        <Section>
          <DataTable head={["Project", "Detail"]} rows={[["Client", e.client], ["Sector", e.sector], ["Dates", c.dates], ["Scope", c.scope], ["Reference", c.reference]]} />
        </Section>
        <Section tone="tint">
          <div className="vx-split">
            <div><h2>Business challenge</h2><p>{c.challenge}</p></div>
            <div><h2>Solution delivered</h2><p>{c.solution}</p></div>
          </div>
        </Section>
        <Section title="Technical architecture"><CheckList items={c.architecture} /></Section>
        <Section tone="tint" title="Measured outcomes">
          <DataTable head={["Measure", "Before", "After", "How it was measured"]} rows={c.outcomes.map((o) => [o.measure, o.before, o.after, o.method])} />
          {c.quote && <blockquote className="vx-lead"><p>“{c.quote.text}”</p><footer>{c.quote.name}, {c.quote.title}</footer></blockquote>}
          <div className="vx-actions"><Button href={`${contactHref("references")}&ref=${e.slug}`}>Ask about this project</Button></div>
        </Section>
      </main>
      <FooterSection />
    </div>
  );
}

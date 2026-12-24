import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, Points } from "@/components/site/blocks";
import { Button, DataTable, DefinitionGrid, PageHero, Section } from "@/components/site/ui";
import { workPhotos } from "@/content/media";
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
        <PageHero image={workPhotos[e.slug]} title={e.title} lead={e.summary} trail={[{ label: "Our work", href: "/work" }]} />
        <Section>
          <DefinitionGrid columns={4} items={[{ title: "Client", text: e.client }, { title: "Dates", text: c.dates }, { title: "Scope", text: c.scope }, { title: "Reference", text: c.reference }]} />
        </Section>
        <Section flush><Aside title="Business challenge"><p className="vx-lead">{c.challenge}</p></Aside></Section>
        <Section flush><Aside title="Solution delivered"><p className="vx-lead">{c.solution}</p></Aside></Section>
        <Section tone="tint"><Aside title="Technical architecture"><Points items={c.architecture} /></Aside></Section>
        <Section title="Measured outcomes">
          <DataTable head={["Measure", "Before", "After", "How it was measured"]} rows={c.outcomes.map((o) => [o.measure, o.before, o.after, o.method])} />
          {c.quote && <blockquote className="vx-statement" style={{ margin: "72px 0 0" }}><p>“{c.quote.text}”</p><footer className="vx-note">{c.quote.name}, {c.quote.title}</footer></blockquote>}
          <div className="vx-actions"><Button href={`${contactHref("references")}&ref=${e.slug}`}>Ask about this project</Button></div>
        </Section>
      </main>
      <FooterSection />
    </div>
  );
}

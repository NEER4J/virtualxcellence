import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Big, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { Aside, Points } from "@/components/site/blocks";
import { DataTable, DefinitionGrid } from "@/components/site/ui";
import type { HeroCard } from "@/content/landing/types";
import { workPhotos } from "@/content/media";
import { getCaseStudy } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getCaseStudy((await params).slug);
  return e ? pageMeta(`/work/${e.slug}`, { title: `${e.title}: ${e.client}`, description: e.summary }) : {};
}

const tones: HeroCard["tone"][] = ["white", "dark", "glass", "soft"];

export default async function CaseStudyPage({ params }: Props) {
  const e = getCaseStudy((await params).slug);
  if (!e?.caseStudy) notFound();
  const c = e.caseStudy;
  const back = { src: workPhotos[e.slug], focus: "50% 26%" };
  const cards = c.outcomes.slice(0, 4).map((o, n) => ({ tone: tones[n], label: o.measure, big: o.after, say: `Before: ${o.before}` }));
  const facts = [
    { title: "Client", text: e.client },
    { title: "Dates", text: c.dates },
    { title: "Scope", text: c.scope },
    { title: "Reference", text: c.reference },
  ];
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={{ look: "cover", back, title: e.title, lead: e.summary, cards }} trail={[{ label: "Our work", href: "/work" }, { label: e.title, href: `/work/${e.slug}` }]}>
          <EnquireButton>Ask about this project</EnquireButton>
        </LandingHero>
        <Band><DefinitionGrid columns={4} items={facts} /></Band>
        <Big label="The challenge" text={c.challenge} />
        <Band><Aside title="What we delivered" intro={c.solution}><Points items={c.architecture} /></Aside></Band>
        <Band title="Measured outcomes">
          <DataTable head={["Measure", "Before", "After", "How it was measured"]} rows={c.outcomes.map((o) => [o.measure, o.before, o.after, o.method])} />
        </Band>
        {c.quote && <Big label={`${c.quote.name}, ${c.quote.title}`} text={`“${c.quote.text}”`} />}
        <Enquire title="Want something similar?" topic="references" back={back} />
      </main>
      <FooterSection cta={false} />
    </div>
  );
}

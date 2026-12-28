import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Big, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { Aside, Points } from "@/components/site/blocks";
import { DataTable, DefinitionGrid } from "@/components/site/ui";
import type { Content } from "@/content";
import type { HeroCard } from "@/content/landing/types";
import { workPhotos } from "@/content/media";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string; slug: string }> }

const findCase = (c: Content, slug: string) => c.engagements.find((e) => e.slug === slug && e.caseStudy);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, slug } = await openPage(params), e = findCase(c, slug);
  return e ? pageMeta(`/work/${e.slug}`, { title: `${e.title}: ${e.client}`, description: e.summary }) : {};
}

const tones: HeroCard["tone"][] = ["white", "dark", "glass", "soft"];

export default async function CaseStudyPage({ params }: Props) {
  const { c, slug } = await openPage(params), e = findCase(c, slug), t = c.pages.caseStudy;
  if (!e?.caseStudy) notFound();
  const s = e.caseStudy;
  const back = { src: workPhotos[e.slug], focus: "50% 26%" };
  const cards = s.outcomes.slice(0, 4).map((o, n) => ({ tone: tones[n], label: o.measure, big: o.after, say: fill(t.before, { value: o.before }) }));
  const facts = [
    { title: t.facts.client, text: e.client },
    { title: t.facts.dates, text: s.dates },
    { title: t.facts.scope, text: s.scope },
    { title: t.facts.reference, text: s.reference },
  ];
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={{ look: "cover", back, title: e.title, lead: e.summary, cards }} trail={[{ label: t.crumb, href: "/work" }, { label: e.title, href: `/work/${e.slug}` }]}>
          <EnquireButton>{c.ui.askProject}</EnquireButton>
        </LandingHero>
        <Band><DefinitionGrid columns={4} items={facts} /></Band>
        <Big label={t.challenge} text={s.challenge} />
        <Band><Aside title={t.delivered} intro={s.solution}><Points items={s.architecture} /></Aside></Band>
        <Band title={t.outcomes.title}>
          <DataTable head={t.outcomes.head} rows={s.outcomes.map((o) => [o.measure, o.before, o.after, o.method])} />
        </Band>
        {s.quote && <Big label={fill(t.quote.by, { name: s.quote.name, title: s.quote.title })} text={fill(t.quote.text, { text: s.quote.text })} />}
        <Enquire title={t.enquire} topic="references" back={back} />
      </main>
      <FooterSection cta={false} />
    </div>
  );
}

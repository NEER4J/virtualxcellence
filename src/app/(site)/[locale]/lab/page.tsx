import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import DemoTiles from "@/components/site/lab/DemoTiles";
import KnowledgeSearch from "@/components/site/lab/KnowledgeSearch";
import InvoiceAgent from "@/components/site/lab/InvoiceAgent";
import ImpactCalculator from "@/components/site/lab/ImpactCalculator";
import AskDemo from "@/components/landing/AskDemo";
import { Scene } from "@/components/mock/Shots";
import { Enquire, EnquireButton } from "@/components/landing/sections";
import { Button, DataTable, Flow, Section, Trail } from "@/components/site/ui";
import { media } from "@/content/media";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/lab"); };

const LabPage = async ({ params }: Props) => {
  const { c } = await openPage(params);
  const t = c.pages.lab;
  return (
  <div className="body-wrapper">
    <main>
      <section className="vx lp ld-hero ld-hero--stage ld-live">
        <Scene bg="city" />
        <div className="ld-hero__text">
          <Trail items={[{ label: t.crumbs.work, href: "/work" }, { label: t.crumbs.lab, href: "/lab" }]} />
          <h1>{t.hero.title}</h1>
          <p>{t.hero.text}</p>
          <div className="vx-actions">
            <EnquireButton>{t.hero.book}</EnquireButton>
            <Button href="#architectures" variant="glass">{t.hero.architectures}</Button>
          </div>
        </div>
        <div><AskDemo /><p>{t.hero.note}</p></div>
      </section>
      <div className="vx"><div className="container"><DemoTiles /></div></div>

      <Section id="knowledge-search" title={t.search.title} intro={t.search.intro}>
        <KnowledgeSearch library={t.library} />
      </Section>

      <Section id="invoice-agent" tone="tint" title={t.agent.title} intro={t.agent.intro}>
        <InvoiceAgent demo={t.agent.demo} currency={t.currency} />
      </Section>

      <Section id="impact" title={t.impact.title} intro={t.impact.intro}>
        <ImpactCalculator start={t.impact.start} currency={t.currency} />
      </Section>

      <Section id="architectures" tone="tint" title={t.architectures.title} intro={t.architectures.intro}>
        {t.architectures.items.map(({ title, text, steps, ...flow }) => (
          <div key={title} className="vx-block">
            <div className="vx-block__head"><h3>{title}</h3><p>{text}</p></div>
            <Flow {...flow} />
            {steps && <ol className="vx-walk">{steps.map((x) => <li key={x}>{x}</li>)}</ol>}
          </div>
        ))}
      </Section>

      <Section title={t.check.title} intro={t.check.intro}>
        <DataTable head={t.check.head} rows={t.check.rows.map((row) => row.map((x) => <Rich key={x} text={x} link="vx-link" />))} />
      </Section>
      <RelatedReading path="/lab" title={t.reading} />
      <Enquire title={t.enquire.title} text={t.enquire.text} topic="demo" back={{ src: media.hero.src, focus: "50% 60%" }} />
    </main>
    <PageSchema path="/lab" />
    <FooterSection cta={false} />
  </div>
  );
};

export default LabPage;

import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import WorkCards from "@/components/site/WorkCards";
import { Button, CheckList, ContentNeeded, LogoGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { CASE_STUDY_EVIDENCE, engagements } from "@/content/work";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/work", "Our Work", "Selected engagements, client references and working demos from Virtual Xcellence.");

const WorkPage = () => {
  const incomplete = engagements.filter((e) => !e.caseStudy);
  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={media.logisticsHeader.src} title="Our work" lead="Selected engagements, the organizations we've worked with, and demos you can try yourself." />
        <Section id="case-studies" title="Selected engagements" intro="Results marked company-reported come from our own project records and haven't been independently checked.">
          <WorkCards />
        </Section>
        {incomplete.length > 0 && (
          <ContentNeeded title={`${incomplete.length} full case studies (aim for five)`} items={incomplete.map((e) => `${e.title}: ${CASE_STUDY_EVIDENCE.join(", ").toLowerCase()}`)} />
        )}
        <Section tone="tint" title="What a full case study has to show" intro="We publish a detailed case study only when the client agrees and all of this is on record.">
          <CheckList items={CASE_STUDY_EVIDENCE} />
        </Section>
        <Section id="references" title="Organizations we've worked with">
          <LogoGrid />
          <p className="vx-note">
            A logo here means we&apos;ve worked with that organization, directly or through a partner. It isn&apos;t an endorsement. <TextLink href="/about/credentials">How we describe relationships</TextLink>
          </p>
          <div className="vx-actions"><Button href={contactHref("references")} variant="secondary">Request client references</Button></div>
        </Section>
        <Section tone="dark" title="Demos" intro="Try a permission-aware knowledge search, an invoice approval agent and a before-and-after calculator.">
          <Button href="/lab" variant="inverse">Open the Innovation Lab</Button>
        </Section>
      </main>
      <FooterSection />
    </div>
  );
};

export default WorkPage;

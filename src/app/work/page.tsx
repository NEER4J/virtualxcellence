import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import WorkCards from "@/components/site/WorkCards";
import DemoTiles from "@/components/site/lab/DemoTiles";
import { Aside, Points } from "@/components/site/blocks";
import { Button, ContentNeeded, LogoGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { CASE_STUDY_EVIDENCE, engagements } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/work", "Our Work", "Selected engagements, client references and working demos from Virtual Xcellence.");

const WorkPage = () => {
  const incomplete = engagements.filter((e) => !e.caseStudy);
  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={media.pair.src} focus="50% 46%" title="Work you can ask us about" lead="Selected engagements, the organizations we've worked with, and demos you can try yourself.">
          <Button href={contactHref("references")}>Request client references</Button>
        </PageHero>
        <Section id="case-studies" title="Selected engagements" intro="Results marked company-reported come from our own project records and haven't been independently checked.">
          <WorkCards />
        </Section>
        {incomplete.length > 0 && (
          <ContentNeeded title={`${incomplete.length} full case studies (aim for five)`} items={incomplete.map((e) => `${e.title}: ${CASE_STUDY_EVIDENCE.join(", ").toLowerCase()}`)} />
        )}
        <Section tone="dark">
          <Aside title="What a full case study has to show" intro="We publish a detailed case study only when the client agrees and all of this is on record.">
            <Points items={CASE_STUDY_EVIDENCE} />
          </Aside>
        </Section>
        <Section id="references" title="Organizations we've worked with" intro={<>A logo means we&apos;ve worked with that organization, directly or through a partner. It isn&apos;t an endorsement. <TextLink href="/about/credentials">How we describe relationships</TextLink></>}>
          <LogoGrid />
        </Section>
        <Section flush title="Try it yourself" action={<Button href="/lab" variant="soft">Open the Innovation Lab</Button>}>
          <div className="vx-demos--flush"><DemoTiles base="/lab" /></div>
        </Section>
      </main>
      <FooterSection />
    </div>
  );
};

export default WorkPage;

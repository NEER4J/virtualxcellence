import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Anatomy } from "@/components/landing/Play";
import { Band, Chapters, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import DemoTiles from "@/components/site/lab/DemoTiles";
import { Button, ContentNeeded, LogoGrid, TextLink } from "@/components/site/ui";
import type { HeroSpec, Visual } from "@/content/landing/types";
import { clips, workPhotos } from "@/content/media";
import { contactHref } from "@/content/topics";
import { CASE_STUDY_EVIDENCE, engagements } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/work");

const [retail, logistics, finance] = engagements;

const hero: HeroSpec = {
  look: "cover", back: { ...clips.warehouse, focus: "50% 24%" },
  title: "Work you can ask us about",
  lead: "Selected engagements, the organizations we've worked with, and demos you can try yourself.",
  cards: [
    { tone: "white", label: `${retail.title}: ${retail.reported?.label}`, big: retail.reported?.value, href: "#case-studies" },
    { tone: "dark", label: `Conversational AI: ${logistics.reported?.label}`, big: logistics.reported?.value, href: "#case-studies" },
    { tone: "glass", label: finance.title, say: "One view of the customer,| on every channel.", href: "#case-studies" },
    { tone: "soft", label: "Client references", say: "Speak to someone| who has worked with us.", href: "#enquire" },
  ],
};

const visuals: Visual[] = [
  { k: "cols", t: "Example: units per week", r: [["W1", 48], ["W2", 62], ["W3", 54], ["W4", 76], ["W5", 88], ["W6", 80]], hi: 4, from: 5 },
  { k: "chat", m: ["?Where is my delivery?", "It left Hamilton at 07:40 and should arrive before noon.", "?Can I change the address?", "Yes. I'm passing you to Sam now."] },
  { k: "feed", r: [["Mon", "Asks about a loan in the app"], ["Tue", "Calls the branch"], ["Tue", "Staff see Monday's question"], ["Wed", "Signs online"]] },
];

const WorkPage = () => {
  const incomplete = engagements.filter((e) => !e.caseStudy);
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={hero} trail={[{ label: "Our work", href: "/work" }]} note="">
          <EnquireButton>Request client references</EnquireButton>
        </LandingHero>
        <Band id="case-studies" title="Selected engagements" intro="Results marked company-reported come from our own project records and haven't been independently checked. Pictures of screens are examples." />
        <Chapters
          items={engagements.map((e, i) => ({
            big: e.reported?.value,
            note: e.reported?.label,
            title: `${e.title} for a ${e.client.toLowerCase()}`,
            text: e.summary,
            href: e.caseStudy ? `/work/${e.slug}` : `${contactHref("references")}&ref=${e.slug}`,
            button: e.caseStudy ? "Read the case study" : "Ask about this project",
            back: { src: workPhotos[e.slug], focus: "50% 26%" },
            visual: visuals[i],
          }))}
        />
        {incomplete.length > 0 && (
          <ContentNeeded title={`${incomplete.length} full case studies (aim for five)`} items={incomplete.map((e) => `${e.title}: ${CASE_STUDY_EVIDENCE.join(", ").toLowerCase()}`)} />
        )}
        <Band id="references" title="Organizations we've worked with" intro={<>A logo means we&apos;ve worked with that organization, directly or through a partner. It isn&apos;t an endorsement. <TextLink href="/about/credentials">How we describe relationships</TextLink></>}>
          <LogoGrid />
        </Band>
        <Band tone="ink" title="What a full case study has to show" intro="We publish a detailed case study only when the client agrees and all of this is on record.">
          <Anatomy items={CASE_STUDY_EVIDENCE} />
        </Band>
        <Band title="Try it yourself" action={<Button href="/lab" variant="soft">Open the Innovation Lab</Button>}>
          <div className="vx-demos--flush"><DemoTiles base="/lab" /></div>
        </Band>
        <Enquire title="Want to speak to a client?" text="Tell us your sector and what you'd like to check." topic="references" back={{ ...clips.boardroom }} />
      </main>
      <PageSchema path="/work" type="CollectionPage" />
      <FooterSection cta={false} />
    </div>
  );
};

export default WorkPage;

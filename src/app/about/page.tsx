import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { Band, Enquire, LandingHero, LogoStrip } from "@/components/landing/sections";
import { Collage, Showcase, StripSteps } from "@/components/landing/showcase";
import { Button, ContentNeeded } from "@/components/site/ui";
import { company, history, locations, yearsInBusiness } from "@/content/company";
import type { FeatureSpec, HeroSpec } from "@/content/landing/types";
import { clips, media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/about");

const principles: FeatureSpec[] = [
  { title: "One accountable lead", text: "Every engagement has a named person who owns the outcome and stays until handover.", visual: { k: "feed", r: [["May", "You meet your lead"], ["Jul", "Same person, first release"], ["Oct", "Same person, handover"]] } },
  { title: "Evidence over claims", text: "We record a baseline first, so results can be checked by someone other than us.", visual: { k: "bars", r: [["Before we start", 100, "12 min"], ["After the pilot", 40, "5 min"]] } },
  { title: "People approve what matters", text: "Automation handles routine cases. Decisions with consequences go to a person.", visual: { k: "flow", r: ["Invoice matches: posted", "Address change: updated", "!New bank details: a person decides"] } },
  { title: "You own the work", text: "Code, documentation and data sit in your accounts, and you can continue without us.", visual: { k: "layers", r: ["Your data", "Your code", "Your accounts"] } },
  { title: "Security from the start", text: "Access rules, logging and review are part of the first release.", visual: { k: "matrix", c: ["Read", "Change", "Approve"], r: [["Team", [1, 0, 0]], ["Lead", [1, 1, 0]], ["Owner", [1, 1, 1]]] } },
  { title: "Straight answers", text: "If we're not the right supplier, we'd rather say so in the first meeting.", visual: { k: "chat", m: ["?Should we build our own model?", "Not for this. A simple rule does the job, and costs less."] } },
];

const hero: HeroSpec = {
  look: "cover", veil: true, back: { src: media.workshop.src, focus: "50% 56%" },
  title: `Building and running business technology since ${company.foundedYear}`,
  lead: "We build software, integrate AI into existing systems, secure them and advise the people who run them.",
  cards: [
    { tone: "white", label: `Where it began: ${company.foundedIn}`, big: String(company.foundedYear) },
    { tone: "dark", label: "Offices, with headquarters in Mississauga", big: String(locations.length), href: "/about/locations" },
    { tone: "glass", label: "How we work", say: "One named lead,| from first meeting to handover." },
    { tone: "soft", label: "Checking us out?", say: "Start with the facts| your procurement team needs.", href: "/about/credentials" },
  ],
};

const AboutPage = () => (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={hero} trail={[{ label: "About", href: "/about" }]}>
        <Button href="/about/leadership">Meet the leadership</Button>
        <Button href="/about/credentials" variant="glass">Check our credentials</Button>
      </LandingHero>
      <LogoStrip />
      <StripSteps
        plain
        title="Our history"
        intro={`Founded in ${company.foundedIn}, headquartered in Canada, and in business for ${yearsInBusiness()} years.`}
        items={history.map((h) => ({ title: h.period, text: h.text }))}
        photos={[{ src: clips.code.src, focus: "55% 40%" }, { src: media.toronto.src, focus: "64% 60%" }, { src: media.advisor.src, focus: "22% 30%" }, { src: media.datacentre.src, focus: "70% 50%" }, { src: media.briefing.src, focus: "42% 40%" }]}
      />
      <Showcase id="about" title="Six rules we hold ourselves to" layout="mosaic" photos={[{ src: media.hero.src, focus: "72% 60%" }, { src: media.tower.src, focus: "60% 50%" }]} items={principles} />
      <Collage photos={[{ src: media.toronto.src, focus: "64% 60%" }, { src: media.coffee.src, focus: "56% 24%" }, { src: media.pair.src, focus: "58% 46%" }]} note="Four offices, two countries, one team.">
        <h2>Two countries, one team</h2>
        <p>We&apos;re headquartered in Mississauga, with offices in Calgary and Ahmic Harbour and a delivery centre in Delhi NCR.</p>
        <Button href="/about/locations" variant="soft">See our offices</Button>
      </Collage>
      <Band>
        <PhotoLinks
          columns={2}
          items={[
            { title: "Join us", text: "We hire engineers, analysts and consultants who like solving practical problems.", href: "/careers", photo: { src: media.coffee.src, focus: "50% 24%" } },
            { title: "Try our demos", text: "Working examples of knowledge search, invoice approval and more.", href: "/lab", photo: { src: media.developer.src, focus: "50% 30%" } },
          ]}
        />
      </Band>
      <ContentNeeded title="Company facts" items={["Confirm the founding year (LinkedIn: 2005, old site timeline: 2004)", "Employee and technical headcount", "Real photographs of the team and offices"]} />
      <Enquire title="Start with a conversation" topic="project" back={{ src: media.toronto.src, focus: "50% 74%" }} />
    </main>
    <PageSchema path="/about" type="AboutPage" />
    <FooterSection cta={false} />
  </div>
);

export default AboutPage;

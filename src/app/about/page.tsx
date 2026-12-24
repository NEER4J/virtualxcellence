import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Button, ContentNeeded, DefinitionGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { company, history, yearsInBusiness } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/about", "About", `Virtual Xcellence was founded in ${company.foundedIn} in ${company.foundedYear} and is headquartered in ${company.headquarters}. Read our history and how we work.`);

const principles = [
  { title: "One accountable lead", text: "Every engagement has a named person who owns the outcome and stays until handover." },
  { title: "Evidence over claims", text: "We record a baseline first, so results can be checked by someone other than us." },
  { title: "People approve what matters", text: "Automation handles routine cases. Decisions with consequences go to a person." },
  { title: "You own the work", text: "Code, documentation and data sit in your accounts, and you can continue without us." },
  { title: "Security from the start", text: "Access rules, logging and review are part of the first release." },
  { title: "Straight answers", text: "If we're not the right supplier, we'd rather say so in the first meeting." },
];

const AboutPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero image={media.meeting.src} title={`Building and running business technology since ${company.foundedYear}`} lead={company.summary}>
        <Button href="/about/leadership">Meet the leadership</Button>
        <Button href="/about/credentials" variant="secondary">Check our credentials</Button>
      </PageHero>
      <Section title="Our history" intro={`Founded in ${company.foundedIn}, headquartered in Canada, and in business for ${yearsInBusiness()} years.`}>
        <ol className="vx-timeline">
          {history.map((h) => (
            <li key={h.period}><strong>{h.period}</strong><p>{h.text}</p></li>
          ))}
        </ol>
      </Section>
      <Section tone="tint" title="How we work"><DefinitionGrid items={principles} /></Section>
      <Section>
        <div className="vx-split">
          <div>
            <h2>Where we work</h2>
            <p>We&apos;re headquartered in Mississauga, with offices in Calgary and Ahmic Harbour and a delivery centre in Delhi NCR.</p>
            <p><TextLink href="/about/locations">Office addresses and legal entities</TextLink></p>
          </div>
          <div>
            <h2>Join us</h2>
            <p>We hire engineers, analysts and consultants who like solving practical problems.</p>
            <p><TextLink href="/careers">See open roles</TextLink></p>
          </div>
        </div>
      </Section>
      <ContentNeeded title="Company facts" items={["Confirm the founding year (LinkedIn: 2005, old site timeline: 2004)", "Employee and technical headcount", "Real photographs of the team and offices"]} />
    </main>
    <FooterSection buttonLink={contactHref("project")} />
  </div>
);

export default AboutPage;

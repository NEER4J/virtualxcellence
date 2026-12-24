import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { Button, ContentNeeded, DefinitionGrid, PageHero, Section } from "@/components/site/ui";
import { company, history, locations, yearsInBusiness } from "@/content/company";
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

const AboutPage = () => {
  const countries = new Set(locations.map((l) => l.country)).size;
  const facts = [
    { value: String(company.foundedYear), text: `The year we started, in ${company.foundedIn}` },
    { value: String(locations.length), text: "Offices, with headquarters in Mississauga" },
    { value: String(countries), text: "Countries we work from, Canada and India" },
  ];
  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={media.workshop.src} focus="50% 62%" title={`Building and running business technology since ${company.foundedYear}`} lead="We build software, integrate AI into existing systems, secure them and advise the people who run them.">
          <Button href="/about/leadership">Meet the leadership</Button>
          <Button href="/about/credentials" variant="soft">Check our credentials</Button>
        </PageHero>

        <Section>
          <ul className="vx-facts">
            {facts.map((f) => <li key={f.text}><strong>{f.value}</strong><p>{f.text}</p></li>)}
          </ul>
        </Section>

        <Section tone="dark" title="Our history" intro={`Founded in ${company.foundedIn}, headquartered in Canada, and in business for ${yearsInBusiness()} years.`}>
          <ol className="vx-history">
            {history.map((h) => <li key={h.period}><strong>{h.period}</strong><p>{h.text}</p></li>)}
          </ol>
        </Section>

        <Section title="How we work" intro="Six rules we hold ourselves to on every engagement."><DefinitionGrid items={principles} /></Section>

        <Section flush>
          <PhotoLinks
            columns={2}
            items={[
              { title: "Where we work", text: "Headquartered in Mississauga, with offices in Calgary and Ahmic Harbour and a delivery centre in Delhi NCR.", href: "/about/locations", photo: { src: media.toronto.src, focus: "50% 72%" } },
              { title: "Join us", text: "We hire engineers, analysts and consultants who like solving practical problems.", href: "/careers", photo: { src: media.coffee.src, focus: "50% 24%" } },
            ]}
          />
        </Section>
        <ContentNeeded title="Company facts" items={["Confirm the founding year (LinkedIn: 2005, old site timeline: 2004)", "Employee and technical headcount", "Real photographs of the team and offices"]} />
      </main>
      <FooterSection buttonLink={contactHref("project")} />
    </div>
  );
};

export default AboutPage;

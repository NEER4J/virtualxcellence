import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { CheckList, DefinitionGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/industries/government", "Government", "Online public services, document handling and secure hosting for government organizations.");

const GovernmentPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Government" lead="Online public services, faster document handling and hosting that meets national rules." trail={[{ label: "Industries", href: "/industries" }]} />
      <Section title="Common challenges">
        <CheckList items={["Citizens repeat the same information to several departments.", "Applications arrive on paper or as scans and are typed in by hand.", "Data must stay in the country and on approved infrastructure.", "Services have to work for everyone, in more than one language."]} />
      </Section>
      <Section tone="tint" title="Where we can help">
        <DefinitionGrid items={[
          { title: "Digital public services", text: "Applications, bookings and status updates that work on a phone and meet accessibility standards." },
          { title: "Document processing", text: "Reading and routing forms, with unclear cases sent to an officer." },
          { title: "Knowledge search", text: "Staff find the current policy or procedure, with its source, according to their access rights." },
          { title: "Systems integration", text: "Data shared between departments under agreed rules and logged." },
          { title: "Secure hosting", text: "On-premises or in-country cloud designs matched to your data classification." },
          { title: "Skills transfer", text: "Training and documentation so your own team can run the service." },
        ]} />
      </Section>
      <Section title="Working with sensitive systems" intro="Start with a contained pilot that uses non-sensitive data. It lets you check our people and security practice before anything critical is involved.">
        <p><TextLink href="/about/credentials">What to agree for sensitive environments</TextLink></p>
        <p style={{ marginTop: 12 }}><TextLink href="/saudi-arabia-gcc">Government work in Saudi Arabia and the GCC</TextLink></p>
      </Section>
    </main>
    <FooterSection buttonLink={contactHref("project")} />
  </div>
);

export default GovernmentPage;

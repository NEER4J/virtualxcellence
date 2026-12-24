import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, Pair } from "@/components/site/blocks";
import { Button, ContentNeeded, DataTable, DefinitionGrid, LogoGrid, PageHero, Section } from "@/components/site/ui";
import { certifications, clients, company, locations, type Relationship } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/about/credentials", "Credentials & Due Diligence", "Legal entities, client relationships, certifications and what to request from Virtual Xcellence during supplier due diligence.");

const relationshipTitles: Record<Exclude<Relationship, "unconfirmed">, string> = {
  customer: "Customers",
  "technology-partner": "Technology partners",
  subcontract: "Delivered through another supplier",
};

const CredentialsPage = () => {
  const entities = locations
    .filter((l, i) => locations.findIndex((x) => x.entity === l.entity) === i)
    .map((l) => [l.entity, l.country, l.city]);
  const confirmed = clients.filter((c) => c.relationship !== "unconfirmed");
  const size = [
    company.employees && ["Employees", String(company.employees)],
    company.engineers && ["Technical staff", String(company.engineers)],
  ].filter(Boolean) as string[][];

  return (
    <div className="body-wrapper">
      <main>
        <PageHero layout="split" image={media.tower.src} title="Credentials and due diligence" lead="The facts your procurement, legal and security teams will ask for, and how to get the rest." trail={[{ label: "About", href: "/about" }]}>
          <Button href={contactHref("due-diligence")}>Request a due diligence pack</Button>
        </PageHero>

        <Section>
          <Aside title="Legal entities" intro="The companies you may sign a contract with." action={<Button href="/about/locations" variant="soft">See our offices</Button>}>
            <DataTable head={["Entity", "Country", "Location"]} rows={entities} />
            {size.length > 0 && <DataTable head={["Team", "Number"]} rows={size} />}
          </Aside>
        </Section>

        <Section tone="tint" title="How we describe client relationships" intro="Logos can mean different things, so these are the terms we use.">
          <DefinitionGrid
            items={[
              { title: "Customer", text: "The organization contracted with us directly." },
              { title: "Technology partner", text: "We work with their products or belong to their partner programme." },
              { title: "Subcontract", text: "We delivered part of the work through another supplier." },
            ]}
          />
          {confirmed.length > 0 ? (
            (Object.keys(relationshipTitles) as Exclude<Relationship, "unconfirmed">[]).map((r) => {
              const items = clients.filter((c) => c.relationship === r);
              return items.length ? (
                <div className="vx-block" key={r}><div className="vx-block__head"><h3>{relationshipTitles[r]}</h3></div><LogoGrid items={items} /></div>
              ) : null;
            })
          ) : (
            <p className="vx-note">Ask us about any organization shown on this site and we&apos;ll tell you which of these applies.</p>
          )}
        </Section>

        {certifications.length > 0 && (
          <Section title="Certifications">
            <DataTable head={["Certification", "Issued by", "Reference", "Valid until"]} rows={certifications.map((c) => [c.name, c.issuer, c.reference, c.validUntil || ""])} />
          </Section>
        )}
        <ContentNeeded
          title="Credentials"
          items={[
            "Company registration numbers for each entity",
            "Relationship type for each client logo, with permission to display it",
            "Certifications and partner status, with certificate numbers (the old site claimed certified Zoho partner, ISO and HIPAA)",
            "Employee and technical headcount",
          ]}
        />

        <Section title="What to request before you award work" intro="These are the documents we'd expect a careful buyer to ask any supplier for, including us.">
          <Pair
            left={{ title: "About the company", items: ["Corporate capability presentation", "Three recent client references", "Relevant financial and corporate documents", "Insurance and contract terms"] }}
            right={{ title: "About the work", items: ["Technical team profiles", "A live technical demonstration", "Sample project plan and status report", "Certifications, with numbers you can verify"] }}
          />
        </Section>

        <Section flush title="Sensitive environments" intro="If your systems are critical or sensitive, agree these points with us in writing before anyone gets access.">
          <DefinitionGrid
            items={[
              { title: "Secure development", text: "Code review, dependency and secret scanning, separate environments, and evidence for each release." },
              { title: "Intellectual property", text: "Who owns code, models, prompts and data, and what happens to them when the contract ends." },
              { title: "Subcontractors", text: "No subcontractor without your written approval, and the same obligations passed on to them." },
              { title: "Personnel suitability", text: "Named individuals, the background checks you require, and confidentiality agreements." },
              { title: "Access", text: "Least privilege, time-limited accounts, and logs you can inspect." },
              { title: "Operating location", text: "Where work is done, where data sits, and who can connect from outside." },
            ]}
          />
        </Section>
      </main>
      <FooterSection buttonLink={contactHref("due-diligence")} buttonLabel="Request a due diligence pack" ctaHeading="Tell us what your process needs" ctaText="Send your supplier questionnaire or RFP requirements and we'll reply with what we can provide and any gaps." />
    </div>
  );
};

export default CredentialsPage;

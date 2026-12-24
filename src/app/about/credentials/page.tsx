import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { RequestPack } from "@/components/landing/Play";
import { Showcase } from "@/components/landing/showcase";
import { Aside } from "@/components/site/blocks";
import { Button, ContentNeeded, DataTable, DefinitionGrid, LogoGrid, Section } from "@/components/site/ui";
import { certifications, clients, company, locations, type Relationship } from "@/content/company";
import type { FeatureSpec } from "@/content/landing/types";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/about/credentials");

const relationshipTitles: Record<Exclude<Relationship, "unconfirmed">, string> = {
  customer: "Customers",
  "technology-partner": "Technology partners",
  subcontract: "Delivered through another supplier",
};

const safeguards: FeatureSpec[] = [
  { title: "Secure development", text: "Code review, dependency and secret scanning, separate environments, and evidence for each release.", visual: { k: "code", t: "release evidence", l: ["+ reviewed by two people", "+ no secrets found", "- 1 package updated", "+ approved for release"] } },
  { title: "Intellectual property", text: "Who owns code, models, prompts and data, and what happens to them when the contract ends.", visual: { k: "rows", t: "At the end of the contract", r: [["Code", "", "Yours"], ["Prompts", "", "Yours"], ["Your data", "", "Returned, then deleted"]] } },
  { title: "Subcontractors", text: "No subcontractor without your written approval, and the same obligations passed on to them.", visual: { k: "flow", r: ["We name the subcontractor", "!You approve in writing", "Same terms apply to them"] } },
  { title: "Personnel suitability", text: "Named individuals, the background checks you require, and confidentiality agreements.", visual: { k: "rows", t: "Project team", r: [["Lead", "Checked", "Named"], ["Engineer", "Checked", "Named"], ["Analyst", "In progress", "!No access yet"]] } },
  { title: "Access", text: "Least privilege, time-limited accounts, and logs you can inspect.", visual: { k: "matrix", c: ["Test", "Live", "Data"], r: [["Engineer", [1, 0, 0]], ["Lead", [1, 1, 0]], ["Your admin", [1, 1, 1]]] } },
  { title: "Operating location", text: "Where work is done, where data sits, and who can connect from outside.", visual: { k: "layers", r: ["Work: agreed offices", "Data: agreed country", "Outside access: off"] } },
];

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
        <LandingHero
          note=""
          hero={{
            look: "bright", back: { src: media.tower.src, focus: "50% 40%" },
            title: "Check us out properly",
            lead: "The facts your procurement, legal and security teams will ask for, and how to get the rest.",
            cards: [
              { tone: "white", label: "Our legal entities", visual: { k: "rows", r: entities.map(([name, country]) => [name.replace("Virtual Xcellence ", "VX "), country]) } },
              { tone: "dark", label: "Client relationships", say: "Customer, partner or subcontract.| We say which." },
              { tone: "white", label: "Before anyone gets access", say: "Agree the rules| in writing." },
              { tone: "dark", label: "Have a questionnaire?", say: "Send it.| We'll name the gaps too.", href: "#enquire" },
            ],
          }}
          trail={[{ label: "About", href: "/about" }, { label: "Credentials", href: "/about/credentials" }]}
        >
          <EnquireButton>Request a due diligence pack</EnquireButton>
        </LandingHero>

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

        <Section title="What to request before you award work" intro="These are the documents we'd expect a careful buyer to ask any supplier for, including us. Tick what you need and send it.">
          <RequestPack
            email={company.email}
            groups={[
              { title: "About the company", items: ["Corporate capability presentation", "Three recent client references", "Relevant financial and corporate documents", "Insurance and contract terms"] },
              { title: "About the work", items: ["Technical team profiles", "A live technical demonstration", "Sample project plan and status report", "Certifications, with numbers you can verify"] },
            ]}
          />
        </Section>

        <Showcase id="credentials" title="Working in sensitive environments" intro="If your systems are critical or sensitive, agree these points with us in writing before anyone gets access." layout="explorer" photos={[{ src: media.datacentre.src, focus: "70% 50%" }]} items={safeguards} />
        <RelatedReading path="/about/credentials" title="Before you share personal data" />
        <Enquire title="Tell us what your process needs" text="Send your supplier questionnaire or RFP requirements and we'll reply with what we can provide and any gaps." topic="due-diligence" back={{ src: media.columns.src, focus: "50% 60%" }} />
      </main>
      <PageSchema path="/about/credentials" />
      <FooterSection cta={false} />
    </div>
  );
};

export default CredentialsPage;

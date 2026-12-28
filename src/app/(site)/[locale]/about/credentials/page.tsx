import { companyBoxes } from "@/content/landing/plans";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { RequestPack } from "@/components/landing/Play";
import { Showcase } from "@/components/landing/showcase";
import { Aside } from "@/components/site/blocks";
import { Button, ContentNeeded, DataTable, DefinitionGrid, LogoGrid, Section } from "@/components/site/ui";
import { certifications, clientsFor, company, officesFor, type Relationship } from "@/content/company";
import { media } from "@/content/media";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/about/credentials"); };

const CredentialsPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params), t = c.pages.credentials, clients = clientsFor(locale);
  // Only offices with a confirmed company behind them.
  const entities = officesFor(locale)
    .flatMap((l) => (l.entity ? [{ ...l, entity: l.entity }] : []))
    .filter((l, i, all) => all.findIndex((x) => x.entity === l.entity) === i)
    .map((l) => [`${l.entity}\u200E`, c.offices[l.id].country, c.offices[l.id].city]);
  const confirmed = clients.filter((x) => x.relationship !== "unconfirmed");
  const size = [
    company.employees && [t.size.employees, String(company.employees)],
    company.engineers && [t.size.engineers, String(company.engineers)],
  ].filter(Boolean) as string[][];

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero
          note={false}
          hero={{
            look: "bright", back: { src: media.tower.src, focus: "50% 40%" },
            title: t.hero.title,
            lead: t.hero.lead,
            cards: [
              { tone: "white", label: t.hero.entities, visual: { k: "rows", r: entities.map(([name, country]) => [name.replace("Virtual Xcellence ", "VX "), country]) } },
              { tone: "dark", ...t.hero.relationships },
              { tone: "white", ...t.hero.access, photo: companyBoxes.credentials[2] },
              { tone: "dark", ...t.hero.questionnaire, href: "#enquire" },
            ],
          }}
          trail={[{ label: t.crumbs.about, href: "/about" }, { label: t.crumbs.credentials, href: "/about/credentials" }]}
        >
          <EnquireButton>{t.button}</EnquireButton>
        </LandingHero>

        <Section>
          <Aside title={t.entities.title} intro={t.entities.intro} action={<Button href="/about/locations" variant="soft">{t.entities.offices}</Button>}>
            <DataTable head={t.entities.head} rows={entities} />
            {size.length > 0 && <DataTable head={t.size.head} rows={size} />}
          </Aside>
        </Section>

        <Section tone="tint" title={t.relationships.title} intro={t.relationships.intro}>
          <DefinitionGrid items={t.relationships.terms} />
          {confirmed.length > 0 ? (
            (Object.keys(t.relationships.groups) as Exclude<Relationship, "unconfirmed">[]).map((r) => {
              const items = clients.filter((x) => x.relationship === r);
              return items.length ? (
                <div className="vx-block" key={r}><div className="vx-block__head"><h3>{t.relationships.groups[r]}</h3></div><LogoGrid items={items} /></div>
              ) : null;
            })
          ) : (
            <p className="vx-note">{t.relationships.ask}</p>
          )}
        </Section>

        {certifications.length > 0 && (
          <Section title={t.certifications.title}>
            <DataTable head={t.certifications.head} rows={certifications.map((x) => [x.name, x.issuer, x.reference, x.validUntil || ""])} />
          </Section>
        )}
        <ContentNeeded
          title="Credentials"
          items={[
            "Company registration numbers for each entity",
            "The registered company and phone number of the Riyadh office, if there are any",
            "Relationship type for each client logo, with permission to display it",
            "Certifications and partner status, with certificate numbers (the old site claimed certified Zoho partner, ISO and HIPAA)",
            "Employee and technical headcount",
          ]}
        />

        <Section title={t.request.title} intro={t.request.intro}>
          <RequestPack email={company.email} groups={t.request.groups} t={t.request.letter} />
        </Section>

        <Showcase title={t.safeguards.title} intro={t.safeguards.intro} layout="explorer" items={t.safeguards.items} />
        <RelatedReading path="/about/credentials" title={t.reading} />
        <Enquire title={t.enquire.title} text={t.enquire.text} topic="due-diligence" back={{ src: media.columns.src, focus: "50% 60%" }} />
      </main>
      <PageSchema path="/about/credentials" />
      <FooterSection cta={false} />
    </div>
  );
};

export default CredentialsPage;

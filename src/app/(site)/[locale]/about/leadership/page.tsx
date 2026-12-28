import { companyBoxes, withPhotos } from "@/content/landing/plans";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { StripSteps } from "@/components/landing/showcase";
import { PhotoLinks, Statement } from "@/components/site/blocks";
import { CheckList, ContentNeeded, Section } from "@/components/site/ui";
import { findService } from "@/content";
import { leaders } from "@/content/company";
import { clips, servicePhotos } from "@/content/media";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/about/leadership"); };

const LeadershipPage = async ({ params }: Props) => {
  const { c } = await openPage(params);
  const t = c.pages.leadership;
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero note={false} hero={withPhotos(t.hero, companyBoxes.leadership)} trail={[{ label: c.pages.about.crumb, href: "/about" }, { label: t.crumb, href: "/about/leadership" }]}>
          <EnquireButton>{t.request}</EnquireButton>
        </LandingHero>
        {leaders.length > 0 ? (
          <Section title={t.team.title}>
            <ul className="vx-people">
              {leaders.map((p) => (
                <li key={p.name}>
                  <img src={p.photo} alt={p.name} loading="lazy" />
                  <h3>{p.name}</h3>
                  <p className="role">{p.title}</p>
                  <p>{p.bio}</p>
                  {p.credentials.length > 0 && <CheckList items={p.credentials} />}
                  <p><a className="vx-link" href={p.linkedin} target="_blank" rel="noopener noreferrer">{fill(t.team.linkedin, { name: p.name })}</a></p>
                </li>
              ))}
            </ul>
          </Section>
        ) : (
          <Statement {...t.pending} />
        )}
        <ContentNeeded title="Leadership profiles" items={["Founder and each executive: name, title, short biography", "Professional photograph (not stock)", "LinkedIn profile link", "Credentials, especially for the people offered as fractional CTO and CFO"]} />
        <StripSteps {...t.steps} />
        <Band title={t.services}>
          <PhotoLinks
            columns={2}
            items={["fractional-cto", "fractional-cfo"].map((slug) => {
              const s = findService(c, slug)!;
              return { title: s.title, text: s.lead, href: `/services/${slug}`, photo: servicePhotos[slug].main };
            })}
          />
        </Band>
        <Enquire title={t.enquire.title} text={t.enquire.text} topic="leadership" back={{ ...clips.boardroom }} />
      </main>
      <PageSchema path="/about/leadership" />
      <FooterSection cta={false} />
    </div>
  );
};

export default LeadershipPage;

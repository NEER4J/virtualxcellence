import { companyBoxes, withPhotos } from "@/content/landing/plans";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { Collage, StripSteps, TrackSteps } from "@/components/landing/showcase";
import RelatedReading from "@/components/site/RelatedReading";
import { Button, ContentNeeded, DefinitionGrid, Flow, LogoGrid, Section } from "@/components/site/ui";
import { region as t } from "@/content/ar/pages/region";
import { clientsFor } from "@/content/company";
import { media } from "@/content/media";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

/** Only the Arabic version has this page. */
const open = async (params: Props["params"]) => {
  const page = await openPage(params);
  if (page.locale !== "ar") notFound();
  return page;
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await open(params); return pageMeta("/saudi-arabia-gcc"); };

const RegionPage = async ({ params }: Props) => {
  const { locale } = await open(params);
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(t.hero, companyBoxes.region)} trail={[{ label: t.crumb, href: "/saudi-arabia-gcc" }]}>
          <EnquireButton>{t.discuss}</EnquireButton>
        </LandingHero>
        <Section title={t.clients.title} intro={<Rich text={t.clients.intro} link="vx-link" />}>
          <div className="vx-logos--regional"><LogoGrid items={clientsFor(locale).filter((o) => o.region === "gcc")} /></div>
        </Section>
        <Section tone="tint" title={t.agree.title} intro={t.agree.intro}><DefinitionGrid columns={4} items={t.agree.items} /></Section>
        <Section title={t.ai.title} intro={t.ai.intro}>
          <Flow boundary={t.ai.boundary} stages={t.ai.stages} foundation={t.ai.foundation} caption={t.ai.caption} />
        </Section>
        <StripSteps plain {...t.vision} />
        <TrackSteps {...t.measure} />
        <Collage flip photos={t.critical.photos} note={t.critical.note}>
          <h2>{t.critical.title}</h2>
          <p>{t.critical.text}</p>
          <Button href="/about/credentials" variant="soft">{t.critical.button}</Button>
        </Collage>
        <ContentNeeded title="Saudi & GCC facts" items={["Riyadh office: registered entity or authorized partner, and a local phone number", "Named country manager or regional director", "In-country support hours and SLAs", "At least one named Saudi case study", "Native Arabic review of this page"]} />
        <RelatedReading path="/saudi-arabia-gcc" title={t.reading} />
        <Enquire title={t.enquire} topic="project" back={{ src: media.riyadhNight.src, focus: "50% 50%" }} />
      </main>
      <PageSchema path="/saudi-arabia-gcc" />
      <FooterSection cta={false} />
    </div>
  );
};

export default RegionPage;

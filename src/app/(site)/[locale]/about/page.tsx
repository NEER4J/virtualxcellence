import { companyBoxes, withPhotos } from "@/content/landing/plans";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { Band, Enquire, LandingHero, LogoStrip } from "@/components/landing/sections";
import { Collage, Showcase, StripSteps } from "@/components/landing/showcase";
import { Button, ContentNeeded } from "@/components/site/ui";
import { company, locations, yearsInBusiness } from "@/content/company";
import { fill } from "@/i18n/text";
import { homeCity, media } from "@/content/media";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/about"); };

const AboutPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params);
  const t = c.pages.about, facts = { year: company.foundedYear, years: yearsInBusiness(), offices: locations.length };
  const hero = { ...t.hero, title: fill(t.hero.title, facts), cards: t.hero.cards.map((x) => ({ ...x, ...(x.big ? { big: fill(x.big, facts) } : {}) })) };
  return (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={withPhotos(hero, companyBoxes.about)} trail={[{ label: t.crumb, href: "/about" }]}>
        <Button href="/about/leadership">{t.leadership}</Button>
        <Button href="/about/credentials" variant="glass">{t.credentials}</Button>
      </LandingHero>
      <LogoStrip />
      <StripSteps
        plain
        title={t.history.title}
        intro={fill(t.history.intro, facts)}
        items={c.history.map((h) => ({ title: h.period, text: h.text }))}
        photos={[{ src: media.delhiDawn.src, focus: "52% 60%" }, { src: media.toronto.src, focus: "64% 60%" }, { src: media.newYork.src, focus: "52% 40%" }, { src: media.advisor.src, focus: "22% 30%" }, { src: media.datacentre.src, focus: "70% 50%" }, { src: media.briefing.src, focus: "42% 40%" }, { src: media.riyadhNight.src, focus: "20% 40%" }]}
      />
      <Showcase title={t.rules.title} layout="mosaic" items={t.rules.items} />
      <Collage photos={[locale === "en" ? { src: media.toronto.src, focus: "64% 60%" } : homeCity[locale], { src: media.coffee.src, focus: "56% 24%" }, { src: media.pair.src, focus: "58% 46%" }]} note={t.team.note}>
        <h2>{t.team.title}</h2>
        <p>{t.team.text}</p>
        <Button href="/about/locations" variant="soft">{t.team.button}</Button>
      </Collage>
      <Band>
        <PhotoLinks
          columns={2}
          items={t.links}
        />
      </Band>
      <ContentNeeded title="Company facts" items={["Employee and technical headcount", "Real photographs of the team and offices"]} />
      <Enquire title={t.enquire} topic="project" back={homeCity[locale]} />
    </main>
    <PageSchema path="/about" type="AboutPage" />
    <FooterSection cta={false} />
  </div>
  );
};

export default AboutPage;

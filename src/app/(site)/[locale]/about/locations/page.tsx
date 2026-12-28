import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { OfficeHours } from "@/components/landing/Play";
import { Band, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import LocationList from "@/components/site/LocationList";
import type { Content } from "@/content";
import { company, officesFor, type Location } from "@/content/company";
import type { HeroSpec } from "@/content/landing/types";
import { homeCity, media } from "@/content/media";
import type { Locale } from "@/i18n/config";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/about/locations"); };

/** "Delhi NCR" from "Delhi NCR", "Calgary" from "Calgary, Alberta". */
const cityOf = (c: Content, l: Location) => c.offices[l.id].city.split(/[,،]/)[0];

/** Offices with the same role in the same country share a card, which makes four. */
const cardsFor = (c: Content, locale: Locale): HeroSpec["cards"] => {
  const t = c.pages.locations, groups: Location[][] = [];
  officesFor(locale).forEach((l) => {
    const { role, country } = c.offices[l.id];
    const same = groups.find(([x]) => c.offices[x.id].role === role && c.offices[x.id].country === country);
    if (same) same.push(l);
    else groups.push([l]);
  });
  return groups.map((g, i) => {
    const { role, country } = c.offices[g[0].id];
    const city = g.map((l) => cityOf(c, l)).reduce((a, b) => fill(t.and, { a, b }));
    return { tone: i % 3 ? "glass" : "white", label: g.length > 1 ? t.card.several : role, say: fill(t.card.say, { city, country }), href: "#offices" };
  });
};

/** Winter time in minutes from UTC. Shown until the browser works out today's difference. */
const winter: Record<string, number> = { "America/Toronto": -300, "America/Edmonton": -420, "Asia/Kolkata": 330, "Asia/Riyadh": 180 };

const LocationsPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params), t = c.pages.locations;
  const offices = officesFor(locale), zones = offices.filter((l, i) => offices.findIndex((x) => x.zone === l.zone) === i);
  const hero: HeroSpec = { look: "cover", back: homeCity[locale], title: t.hero.title, lead: t.hero.lead, cards: cardsFor(c, locale) };
  return (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={hero} trail={[{ label: t.crumbs.about, href: "/about" }, { label: t.crumbs.locations, href: "/about/locations" }]}>
        <EnquireButton>{t.visit}</EnquireButton>
      </LandingHero>
      <Band id="offices" title={t.offices}><LocationList /></Band>
      <Band tone="ink" title={t.hours.title} intro={fill(t.hours.intro, { year: company.foundedYear })}>
        <OfficeHours offices={zones.map((l) => ({ city: cityOf(c, l), zone: l.zone, offset: winter[l.zone] - winter[zones[0].zone] }))} t={t.hours} and={t.and} />
      </Band>
      <Band>
        <PhotoLinks columns={2} items={t.links} />
      </Band>
      <Enquire title={t.enquire.title} text={t.enquire.text} topic="project" back={{ src: media.window.src, focus: "30% 30%" }} />
    </main>
    <PageSchema path="/about/locations" />
    <FooterSection cta={false} />
  </div>
  );
};

export default LocationsPage;

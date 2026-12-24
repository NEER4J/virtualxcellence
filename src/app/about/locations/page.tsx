import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import { OfficeHours } from "@/components/landing/Play";
import { Band, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import LocationList from "@/components/site/LocationList";
import { locations } from "@/content/company";
import type { HeroSpec } from "@/content/landing/types";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/about/locations");

const hero: HeroSpec = {
  look: "cover", back: { src: media.toronto.src, focus: "50% 78%" },
  title: "Canada and India, working as one team",
  lead: "Headquartered in Mississauga, in the Greater Toronto Area, with a delivery centre in Delhi NCR.",
  cards: locations.map((l, i) => ({ tone: i % 3 ? "glass" : "white", label: l.role, say: `${l.city.split(",")[0]},| ${l.country}`, href: "#offices" })),
};

const LocationsPage = () => (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={hero} trail={[{ label: "About", href: "/about" }, { label: "Locations", href: "/about/locations" }]}>
        <EnquireButton>Arrange a visit</EnquireButton>
      </LandingHero>
      <Band id="offices" title="Our offices"><LocationList /></Band>
      <Band tone="ink" title="Our working day, side by side" intro="The company began in India in 2005 and expanded to Canada in 2009, so a question can move between two teams and two time zones.">
        <OfficeHours offices={[{ city: "Mississauga", zone: "America/Toronto", offset: 0 }, { city: "Calgary", zone: "America/Edmonton", offset: -120 }, { city: "Delhi NCR", zone: "Asia/Kolkata", offset: 630 }]} />
      </Band>
      <Band>
        <PhotoLinks
          columns={2}
          items={[
            { title: "Saudi Arabia & GCC", text: "What we agree with you before work starts in the region.", href: "/saudi-arabia-gcc", photo: { src: media.riyadh.src, focus: "50% 40%" } },
            { title: "Legal entities", text: "The company behind each office, and what to request from us.", href: "/about/credentials", photo: { src: media.tower.src } },
          ]}
        />
      </Band>
      <Enquire title="Drop in, or start by email" text="Tell us which office is closest and when suits you." topic="project" back={{ src: media.window.src, focus: "30% 30%" }} />
    </main>
    <PageSchema path="/about/locations" />
    <FooterSection cta={false} />
  </div>
);

export default LocationsPage;

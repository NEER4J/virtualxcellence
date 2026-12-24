import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PageHero, Section } from "@/components/site/ui";
import LocationList from "@/components/site/LocationList";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/about/locations", "Locations", "Virtual Xcellence office addresses and registered entities in Canada and India.");

const LocationsPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero image={media.tower.src} title="Locations" lead="Headquartered in Mississauga, Canada, with a delivery centre in Delhi NCR, India." />
      <Section><LocationList /></Section>
    </main>
    <FooterSection />
  </div>
);

export default LocationsPage;

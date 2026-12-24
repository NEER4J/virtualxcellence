import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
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
      <PageHero image={media.toronto.src} focus="50% 74%" title="Canada and India, working as one team" lead="Headquartered in Mississauga, in the Greater Toronto Area, with a delivery centre in Delhi NCR." trail={[{ label: "About", href: "/about" }]} />
      <Section title="Our offices"><LocationList /></Section>
      <Section flush>
        <PhotoLinks
          columns={2}
          items={[
            { title: "Saudi Arabia & GCC", text: "What we agree with you before work starts in the region.", href: "/saudi-arabia-gcc", photo: { src: media.riyadh.src, focus: "50% 40%" } },
            { title: "Legal entities", text: "The company behind each office, and what to request from us.", href: "/about/credentials", photo: { src: media.tower.src } },
          ]}
        />
      </Section>
    </main>
    <FooterSection />
  </div>
);

export default LocationsPage;

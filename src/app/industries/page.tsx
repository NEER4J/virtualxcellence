import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import IndustryPanels from "@/components/landing/IndustryPanels";
import { SectorPlay } from "@/components/landing/Play";
import { Collage } from "@/components/landing/showcase";
import { Band, Big, Enquire, EnquireButton, LogoStrip } from "@/components/landing/sections";
import { Button, PageHero } from "@/components/site/ui";
import { industries } from "@/content/industries";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/industries");

const IndustriesPage = () => (
  <div className="body-wrapper">
    <main>
      <div className="ld-striphead">
        <PageHero title="Every sector has its own rules" lead="These are the six we work in most. If yours isn't here, ask us. We'll tell you honestly whether we're a good fit.">
          <EnquireButton />
        </PageHero>
      </div>
      <div className="vx lp"><IndustryPanels /></div>
      <LogoStrip />
      <Band title="Try a problem from your sector" intro="Six small working examples with sample data. Change something and see what happens."><SectorPlay items={industries.map((i) => ({ id: i.slug, name: i.title }))} /></Band>
      <Big
        text="A bank, a hospital and a factory can use the same technology. They can't use it the same way."
        more="So we start with your rules, your systems and your busiest day, and choose the tools second."
        visual={{ k: "matrix", c: ["Audit", "Uptime", "Privacy", "Speed"], r: [["Finance", [1, 1, 1, 0]], ["Retail", [0, 1, 0, 1]], ["Factory", [0, 1, 0, 1]], ["Health", [1, 1, 1, 0]], ["Public", [1, 0, 1, 0]]] }}
      />
      <Collage flip photos={[{ src: media.riyadhNight.src, focus: "50% 50%" }, { src: media.gulfLead.src, focus: "60% 24%" }, { src: media.datacentre.src, focus: "70% 50%" }]} note="Arabic and English from the first release.">
        <h2>Working in Saudi Arabia and the Gulf</h2>
        <p>We settle data location, NCA and PDPL obligations, Arabic and local support with you before work starts.</p>
        <Button href="/saudi-arabia-gcc" variant="soft">Saudi Arabia & GCC</Button>
      </Collage>
      <Enquire title="Tell us about your sector" topic="project" back={{ src: media.toronto.src, focus: "50% 74%" }} />
    </main>
    <PageSchema path="/industries" type="CollectionPage" />
    <FooterSection cta={false} />
  </div>
);

export default IndustriesPage;

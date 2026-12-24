import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import IndustryPanels from "@/components/landing/IndustryPanels";
import { Big, Enquire, EnquireButton, LogoStrip, Scene } from "@/components/landing/sections";
import { Button, PageHero } from "@/components/site/ui";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/industries", "Industries", "Technology for finance, retail, industrial, government, healthcare and education organizations.");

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
      <Big
        text="A bank, a hospital and a factory can use the same technology. They can't use it the same way."
        more="So we start with your rules, your systems and your busiest day, and choose the tools second."
        visual={{ k: "matrix", c: ["Audit", "Uptime", "Privacy", "Speed"], r: [["Finance", [1, 1, 1, 0]], ["Retail", [0, 1, 0, 1]], ["Factory", [0, 1, 0, 1]], ["Health", [1, 1, 1, 0]], ["Public", [1, 0, 1, 0]]] }}
      />
      <Scene back={{ src: media.riyadhNight.src, focus: "50% 50%" }} side="left">
        <h2>Working in Saudi Arabia and the Gulf</h2>
        <p>We settle data location, NCA and PDPL obligations, Arabic and local support with you before work starts.</p>
        <Button href="/saudi-arabia-gcc" variant="soft">Saudi Arabia & GCC</Button>
      </Scene>
      <Enquire title="Tell us about your sector" topic="project" back={{ src: media.toronto.src, focus: "50% 74%" }} />
    </main>
    <FooterSection cta={false} />
  </div>
);

export default IndustriesPage;

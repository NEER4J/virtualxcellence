import type { Metadata } from "next";
import CareersSection from "@/components/Careers/CareersSection";
import FooterSection from "@/components/Home/FooterSection";
import { LandingHero } from "@/components/landing/sections";
import { Collage, Showcase } from "@/components/landing/showcase";
import { Button } from "@/components/site/ui";
import { solutionLandings } from "@/content/landing/solutions";
import type { HeroSpec } from "@/content/landing/types";
import { media } from "@/content/media";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/careers", "Careers", "Open roles for engineers, analysts and consultants at Virtual Xcellence.", ["Virtual Xcellence careers", "technology jobs Canada", "software engineering jobs", "consulting careers"]);

const hero: HeroSpec = {
  look: "cover", back: { src: media.coffee.src, focus: "50% 24%" },
  title: "Solve practical problems with good people",
  lead: "We hire engineers, analysts and consultants who like seeing their work used.",
  cards: [
    { tone: "white", label: "Work that ships", say: "Your code goes live| in stages people can test." },
    { tone: "dark", label: "One lead per project", say: "You always know| who decides." },
    { tone: "glass", label: "Where we work", say: "Mississauga, Calgary,| Ahmic Harbour and Delhi NCR.", href: "/about/locations" },
    { tone: "soft", label: "Nothing that fits?", say: "Introduce yourself| anyway.", href: "#open-roles" },
  ],
};

const CareersPage = () => (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={hero} trail={[{ label: "About", href: "/about" }, { label: "Careers", href: "/careers" }]} note="">
        <Button href="#open-roles">See open roles</Button>
      </LandingHero>
      <div className="ld-openroles"><CareersSection /></div>
      <Showcase id="careers" title="What you could be working on" layout="rail" photos={[{ src: media.dusk.src }, { src: media.toronto.src, focus: "60% 60%" }]} items={solutions.map((s, i) => ({ title: s.title, text: s.summary, visual: solutionLandings[s.slug].visuals[[1, 4, 4, 0][i]] }))} />
      <Collage photos={[{ src: media.workshop.src, focus: "78% 50%" }, { src: media.developer.src, focus: "62% 30%" }, { src: media.pair.src, focus: "58% 46%" }]} note="You always know who decides.">
        <h2>How we work</h2>
        <p>One accountable lead on every engagement. A baseline before we start. Security from the first release. Straight answers, including to each other.</p>
        <Button href="/about" variant="soft">More about us</Button>
      </Collage>
    </main>
    <FooterSection ctaHeading="Not looking for a job?" ctaText="If you have a project instead, tell us what you're trying to fix and we'll say whether we can help." />
  </div>
);

export default CareersPage;

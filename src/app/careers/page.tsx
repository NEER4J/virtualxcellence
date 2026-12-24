import type { Metadata } from "next";
import CareersSection from "@/components/Careers/CareersSection";
import FooterSection from "@/components/Home/FooterSection";
import { Button, PageHero } from "@/components/site/ui";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/careers", "Careers", "Open roles for engineers, analysts and consultants at Virtual Xcellence.", ["Virtual Xcellence careers", "technology jobs Canada", "software engineering jobs", "consulting careers"]);

const CareersPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero image={media.coffee.src} focus="50% 26%" title="Solve practical problems with good people" lead="We hire engineers, analysts and consultants who like seeing their work used." trail={[{ label: "About", href: "/about" }]}>
        <Button href="#open-roles">See open roles</Button>
      </PageHero>
      <CareersSection />
    </main>
    <FooterSection ctaHeading="Not looking for a job?" ctaText="If you have a project instead, tell us what you're trying to fix and we'll say whether we can help." />
  </div>
);

export default CareersPage;

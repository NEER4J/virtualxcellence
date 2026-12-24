import { ReactElement } from "react";
import type { Metadata } from "next";
import { Button, PageHero } from "@/components/site/ui";
import { media } from "@/content/media";
import FooterSection from "@/components/Home/FooterSection";
import { createPageMetadata } from "@/lib/page-seo";
import CareersSection from "@/components/Careers/CareersSection";

// Dynamic SEO metadata
export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata('/careers', {
    title: "Careers | Virtual Xcellence",
    description: "Open roles for engineers, analysts and consultants at Virtual Xcellence.",
    keywords: [
      "careers",
      "jobs",
      "employment",
      "Virtual Xcellence careers",
      "AI jobs",
      "cloud jobs",
      "tech careers",
      "remote jobs",
      "software engineering",
      "data science",
      "cloud architecture",
      "digital transformation",
      "technology careers",
      "Canada tech jobs",
      "engineering positions",
      "consulting careers",
      "innovation jobs",
      "startup careers",
      "tech company jobs",
      "professional opportunities"
    ],
    ogImage: "https://virtualxcellence.com/og.png",
    canonicalUrl: "https://virtualxcellence.com/careers"
  });
}

const CareersPage = (): ReactElement => {
  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <PageHero image={media.coffee.src} focus="50% 26%" title="Solve practical problems with good people" lead="We hire engineers, analysts and consultants who like seeing their work used." trail={[{ label: "About", href: "/about" }]}>
          <Button href="#open-roles">See open roles</Button>
        </PageHero>
        <CareersSection />
      </main>
      <FooterSection ctaHeading="Not looking for a job?" ctaText="If you have a project instead, tell us what you're trying to fix and we'll say whether we can help." />
    </div>
  );
};

export default CareersPage;

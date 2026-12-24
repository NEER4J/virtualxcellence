import { ReactElement } from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/AiAgency/common/Breadcrumb";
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
        <Breadcrumb 
          title="Careers"
          subtext="We hire engineers, analysts and consultants who like solving practical problems. Open roles are listed below."
        />
        <CareersSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default CareersPage;

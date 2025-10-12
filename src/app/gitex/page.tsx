import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'
import GitexForm from "@/components/Gitex/GitexForm";
import FooterSection from "@/components/Home/FooterSection";

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/gitex', {
    title: "GITEX 2025 - Connect with Virtual Xcellence",
    description: "Connect with Virtual Xcellence at GITEX 2025. Get in touch with our team for AI, automation, and business transformation solutions.",
    keywords: [
      "GITEX 2025",
      "Virtual Xcellence GITEX",
      "AI solutions GITEX",
      "automation GITEX",
      "business transformation GITEX",
      "technology consulting GITEX",
      "cybersecurity GITEX",
      "cloud consulting GITEX",
      "digital transformation GITEX",
    ],
    canonicalUrl: "https://virtualxcellence.com/gitex"
  });
}

const GitexPage = (): ReactElement => {
  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <GitexForm />
        <FooterSection />
      </main>
    </div>
  );
};

export default GitexPage;

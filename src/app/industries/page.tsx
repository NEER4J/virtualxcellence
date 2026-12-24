import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoFrame, PhotoLinks } from "@/components/site/blocks";
import { Button, PageHero, Section } from "@/components/site/ui";
import { industries } from "@/content/industries";
import { industryPhotos, media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/industries", "Industries", "Technology for finance, retail, industrial, government, healthcare and education organizations.");

const IndustriesPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Every sector has its own systems, rules and pressures" lead="These are the six we work in most. If yours isn't here, ask us. We'll tell you honestly whether we're a good fit.">
        <Button href={contactHref("project")}>Discuss your project</Button>
      </PageHero>
      <Section>
        <PhotoLinks items={industries.map((i) => ({ title: i.title, text: i.summary, href: `/industries/${i.slug}`, photo: industryPhotos[i.slug].main }))} />
      </Section>
      <PhotoFrame photo={{ src: media.riyadh.src, focus: "50% 40%" }} title="Working in Saudi Arabia and the Gulf" text="We settle data location, NCA and PDPL obligations, Arabic and local support with you before work starts.">
        <Button href="/saudi-arabia-gcc" variant="inverse">Saudi Arabia & GCC</Button>
      </PhotoFrame>
    </main>
    <FooterSection />
  </div>
);

export default IndustriesPage;

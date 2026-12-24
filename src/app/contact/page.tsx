import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import ContactForm from "@/components/site/ContactForm";
import LocationList from "@/components/site/LocationList";
import { PageHero, Section } from "@/components/site/ui";
import { company } from "@/content/company";
import { engagements } from "@/content/work";
import { isTopic } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/contact", "Contact & Consultation", "Discuss a project, request references or a due diligence pack, or book a live demonstration with Virtual Xcellence.");

interface Props { searchParams: Promise<{ topic?: string; ref?: string }> }

export default async function ContactPage({ searchParams }: Props) {
  const { topic, ref } = await searchParams;
  const engagement = engagements.find((e) => e.slug === ref);
  return (
    <div className="body-wrapper">
      <main>
        <PageHero title="Discuss your project" lead="Tell us about the problem. We'll say whether we can help and suggest a first step." />
        <Section>
          <div className="vx-split">
            <ContactForm key={`${topic}-${ref}`} topic={isTopic(topic) ? topic : undefined} reference={engagement?.title} />
            <div>
              <h2>What happens next</h2>
              <ol className="vx-walk">
                <li>We read your message and reply by email with questions or a proposed meeting time.</li>
                <li>You meet the person who would lead the work.</li>
                <li>We send a short written proposal, or tell you we&apos;re not the right fit.</li>
              </ol>
              <h2 style={{ marginTop: 40 }}>Contact us directly</h2>
              <p><a className="vx-link" href={`mailto:${company.email}`}>{company.email}</a></p>
              <p>Existing clients: <a className="vx-link" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a></p>
              <p>Canada: <a className="vx-link" href={company.phones.canada.href}>{company.phones.canada.label}</a></p>
              <p>India: <a className="vx-link" href={company.phones.india.href}>{company.phones.india.label}</a></p>
            </div>
          </div>
        </Section>
        <Section tone="tint" title="Our offices"><LocationList /></Section>
      </main>
      <FooterSection ctaHeading="Checking us out first?" ctaText="See what to request from any supplier, including us, before you award work." buttonLabel="Credentials and due diligence" buttonLink="/about/credentials" />
    </div>
  );
}

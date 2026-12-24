import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import ContactForm from "@/components/site/ContactForm";
import LocationList from "@/components/site/LocationList";
import { Section, Trail } from "@/components/site/ui";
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
        <div className="vx">
          <div className="container vx-contact">
            <div>
              <Trail />
              <h1>Discuss your project</h1>
              <p className="vx-lead">Tell us about the problem. We&apos;ll say whether we can help and suggest a first step.</p>
            </div>
            <div className="vx-panel">
              <ContactForm key={`${topic}-${ref}`} topic={isTopic(topic) ? topic : undefined} reference={engagement?.title} />
            </div>
            <div className="details">
              <h2>What happens next</h2>
              <ol className="vx-walk vx-walk--stack">
                <li>We read your message and reply by email with questions or a proposed meeting time.</li>
                <li>You meet the person who would lead the work.</li>
                <li>We send a short written proposal, or tell you we&apos;re not the right fit.</li>
              </ol>
              <h2>Contact us directly</h2>
              <dl>
                <div><dt>New projects</dt><dd><a className="vx-link" href={`mailto:${company.email}`}>{company.email}</a></dd></div>
                <div><dt>Existing clients</dt><dd><a className="vx-link" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a></dd></div>
                <div><dt>Canada</dt><dd><a className="vx-link" href={company.phones.canada.href}>{company.phones.canada.label}</a></dd></div>
                <div><dt>India</dt><dd><a className="vx-link" href={company.phones.india.href}>{company.phones.india.label}</a></dd></div>
              </dl>
            </div>
          </div>
        </div>
        <Section flush title="Our offices"><LocationList /></Section>
      </main>
      <FooterSection ctaHeading="Checking us out first?" ctaText="See what to request from any supplier, including us, before you award work." buttonLabel="Credentials and due diligence" buttonLink="/about/credentials" />
    </div>
  );
}

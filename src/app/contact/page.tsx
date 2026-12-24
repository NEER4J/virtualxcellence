import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import ContactForm from "@/components/site/ContactForm";
import LocationList from "@/components/site/LocationList";
import Backdrop from "@/components/landing/Backdrop";
import { Band, LogoStrip } from "@/components/landing/sections";
import { Trail } from "@/components/site/ui";
import { company } from "@/content/company";
import { media } from "@/content/media";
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
        <section className="vx ld-contact">
          <div className="side">
            <Backdrop back={{ src: media.support.src, focus: "43% 40%" }} eager />
            <Trail items={[{ label: "Contact", href: "/contact" }]} />
            <div>
              <h1>Discuss your project</h1>
              <p>Tell us about the problem. We&apos;ll say whether we can help and suggest a first step.</p>
              <ol className="next" aria-label="What happens next">
                <li><i>1</i>We reply by email with questions or a meeting time.</li>
                <li><i>2</i>You meet the person who would lead the work.</li>
                <li><i>3</i>You get a short written proposal, or an honest no.</li>
              </ol>
            </div>
          </div>
          <div className="form">
            <h2>What can we help with?</h2>
            <ContactForm key={`${topic}-${ref}`} topic={isTopic(topic) ? topic : undefined} reference={engagement?.title} />
          </div>
        </section>
        <Band title="Prefer to talk directly?">
          <ul className="ld-direct">
            <li><a href={company.phones.canada.href}><span>Canada</span><b>{company.phones.canada.label}</b></a></li>
            <li><a href={company.phones.india.href}><span>India</span><b>{company.phones.india.label}</b></a></li>
            <li><a href={`mailto:${company.email}`}><span>New projects</span><b>{company.email}</b></a></li>
            <li><a href={`mailto:${company.supportEmail}`}><span>Existing clients</span><b>{company.supportEmail}</b></a></li>
          </ul>
        </Band>
        <LogoStrip />
        <Band title="Our offices"><LocationList /></Band>
      </main>
      <FooterSection ctaHeading="Checking us out first?" ctaText="See what to request from any supplier, including us, before you award work." buttonLabel="Credentials and due diligence" buttonLink="/about/credentials" />
    </div>
  );
}

import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import ContactFormFromUrl from "@/components/site/ContactFormFromUrl";
import LocationList from "@/components/site/LocationList";
import Backdrop from "@/components/landing/Backdrop";
import { Band, LogoStrip } from "@/components/landing/sections";
import { Trail } from "@/components/site/ui";
import { company } from "@/content/company";
import { media } from "@/content/media";
import { engagements } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/contact");

const projects = Object.fromEntries(engagements.map((e) => [e.slug, e.title]));

export default function ContactPage() {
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
            <ContactFormFromUrl projects={projects} />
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
      <PageSchema path="/contact" type="ContactPage" />
      <FooterSection ctaHeading="Checking us out first?" ctaText="See what to request from any supplier, including us, before you award work." buttonLabel="Credentials and due diligence" buttonLink="/about/credentials" />
    </div>
  );
}

import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import { StripSteps } from "@/components/landing/showcase";
import { PhotoLinks, Statement } from "@/components/site/blocks";
import { CheckList, ContentNeeded, Section } from "@/components/site/ui";
import { leaders } from "@/content/company";
import type { HeroSpec } from "@/content/landing/types";
import { clips, media, servicePhotos } from "@/content/media";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/about/leadership");

const hero: HeroSpec = {
  look: "cover", back: { ...clips.boardroom, focus: "50% 40%" },
  title: "Know who is accountable before you sign",
  lead: "Every engagement has one named lead. You can see their background and meet them first.",
  cards: [
    { tone: "white", label: "How you choose", visual: { k: "flow", r: ["Read the CV", "Interview them", "Call a reference"] } },
    { tone: "dark", label: "One name on the contract", say: "Not a department.| A person." },
    { tone: "glass", label: "From start to finish", say: "The same lead| until handover." },
    { tone: "soft", label: "Not the right match?", say: "Meet someone else| before you decide." },
  ],
};

const LeadershipPage = () => (
  <div className="body-wrapper">
    <main>
      <LandingHero hero={hero} note="" trail={[{ label: "About", href: "/about" }, { label: "Leadership", href: "/about/leadership" }]}>
        <EnquireButton>Request leadership profiles</EnquireButton>
      </LandingHero>
      {leaders.length > 0 ? (
        <Section title="Our leadership team">
          <ul className="vx-people">
            {leaders.map((p) => (
              <li key={p.name}>
                <img src={p.photo} alt={p.name} loading="lazy" />
                <h3>{p.name}</h3>
                <p className="role">{p.title}</p>
                <p>{p.bio}</p>
                {p.credentials.length > 0 && <CheckList items={p.credentials} />}
                <p><a className="vx-link" href={p.linkedin} target="_blank" rel="noopener noreferrer">{p.name} on LinkedIn</a></p>
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        <Statement label="Leadership profiles" text="We're preparing profiles for this page." more="Until they're published, ask us who runs the company and who would lead your work." />
      )}
      <ContentNeeded title="Leadership profiles" items={["Founder and each executive: name, title, short biography", "Professional photograph (not stock)", "LinkedIn profile link", "Credentials, especially for the people offered as fractional CTO and CFO"]} />
      <StripSteps
        title="Before a fractional CTO or CFO starts"
        intro="You're hiring a person's judgement, so choose the person and not just the company."
        photos={[{ src: media.paperwork.src, focus: "64% 36%" }, { src: media.meeting.src, focus: "82% 40%" }, { src: media.support.src, focus: "46% 36%" }, { src: media.briefing.src, focus: "42% 40%" }]}
        items={[
          { title: "Read the CV", text: "See the professional background of the person proposed." },
          { title: "Interview them", text: "Meet an alternative too, if you want one." },
          { title: "Call a reference", text: "Speak to someone they've worked for." },
          { title: "Put it in writing", text: "Agree days per month, decision rights and notice period." },
        ]}
      />
      <Band title="Senior help, part time">
        <PhotoLinks
          columns={2}
          items={["fractional-cto", "fractional-cfo"].map((slug) => {
            const s = getService(slug)!;
            return { title: s.title, text: s.lead, href: `/services/${slug}`, photo: servicePhotos[slug].main };
          })}
        />
      </Band>
      <Enquire title="Meet the people first" text="Tell us what you need led. We'll introduce the person we'd put forward." topic="leadership" back={{ ...clips.boardroom }} />
    </main>
    <PageSchema path="/about/leadership" />
    <FooterSection cta={false} />
  </div>
);

export default LeadershipPage;

import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Button, CheckList, ContentNeeded, PageHero, Section, TextLink } from "@/components/site/ui";
import { leaders } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/about/leadership", "Leadership", "The people accountable for delivery at Virtual Xcellence, and what to expect from the lead on your engagement.");

const LeadershipPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero image={media.meeting.src} title="Leadership" lead="You should know who is accountable before you sign anything." />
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
        <Section title="Ask for our leadership profiles" intro="We're preparing profiles for this page. Until they're published, ask us who runs the company and who would lead your work.">
          <Button href={contactHref("leadership")}>Request leadership profiles</Button>
        </Section>
      )}
      <ContentNeeded title="Leadership profiles" items={["Founder and each executive: name, title, short biography", "Professional photograph (not stock)", "LinkedIn profile link", "Credentials, especially for the people offered as fractional CTO and CFO"]} />
      <Section tone="tint" title="Before a fractional CTO or CFO starts" intro="You're hiring a person's judgement, so choose the person and not just the company.">
        <CheckList items={["See the CV and professional background of the person proposed", "Interview them, and meet an alternative if you want one", "Speak to someone they've worked for", "Agree days per month, decision rights and notice period in writing"]} />
        <p className="vx-note"><TextLink href="/services/fractional-cto">Fractional CTO</TextLink> · <TextLink href="/services/fractional-cfo">Fractional CFO</TextLink></p>
      </Section>
    </main>
    <FooterSection buttonLink={contactHref("leadership")} buttonLabel="Arrange a meeting" ctaHeading="Meet the people first" />
  </div>
);

export default LeadershipPage;

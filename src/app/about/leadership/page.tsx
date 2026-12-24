import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, PhotoLinks, Points, Statement } from "@/components/site/blocks";
import { Button, CheckList, ContentNeeded, PageHero, Section } from "@/components/site/ui";
import { leaders } from "@/content/company";
import { media, servicePhotos } from "@/content/media";
import { getService } from "@/content/services";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/about/leadership", "Leadership", "The people accountable for delivery at Virtual Xcellence, and what to expect from the lead on your engagement.");

const LeadershipPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero layout="split" image={media.meeting.src} focus="82% 40%" title="Know who is accountable before you sign" lead="Every engagement has one named lead. You can see their background and meet them first." trail={[{ label: "About", href: "/about" }]}>
        <Button href={contactHref("leadership")}>Request leadership profiles</Button>
      </PageHero>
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
      <Section tone="dark">
        <Aside title="Before a fractional CTO or CFO starts" intro="You're hiring a person's judgement, so choose the person and not just the company.">
          <Points items={["See the CV and professional background of the person proposed", "Interview them, and meet an alternative if you want one", "Speak to someone they've worked for", "Agree days per month, decision rights and notice period in writing"]} />
        </Aside>
      </Section>
      <Section title="Senior help, part time">
        <PhotoLinks
          columns={2}
          items={["fractional-cto", "fractional-cfo"].map((slug) => {
            const s = getService(slug)!;
            return { title: s.title, text: s.lead, href: `/services/${slug}`, photo: servicePhotos[slug].main };
          })}
        />
      </Section>
    </main>
    <FooterSection buttonLink={contactHref("leadership")} buttonLabel="Arrange a meeting" ctaHeading="Meet the people first" />
  </div>
);

export default LeadershipPage;

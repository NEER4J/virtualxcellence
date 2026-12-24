import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, Bento, Duo, Faq, PhotoLinks, Points, Statement, Steps, Tools, type PhotoLink } from "@/components/site/blocks";
import { Button, DefinitionGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { servicePhotos, solutionHeaders } from "@/content/media";
import { getService } from "@/content/services";
import { solutionForService, solutions } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta(`/services/${s.slug}`, s.title, s.metaDescription, s.keywords) : {};
}

const aiControls = [
  { title: "Data protection", text: "Encryption in transit and at rest, and no more personal data than the task needs." },
  { title: "Access control", text: "Role-based permissions applied before any search or action, with multi-factor sign-in." },
  { title: "Human approval", text: "Limits on what the system may do alone, set outside the model." },
  { title: "Testing", text: "Accuracy, bias and misuse tests on your own examples before launch and after every change." },
  { title: "Compliance support", text: "Controls mapped to the frameworks you follow. Certification comes from an independent assessor." },
  { title: "Monitoring", text: "Quality, cost and incident tracking, with a record of what was asked and what was done." },
];

/** Three other places to go: services in the same area first, then other solutions. */
const related = (path: string): PhotoLink[] => {
  const parent = solutionForService(path);
  const near = (parent?.services || []).filter((x) => x.href !== path).map((x) => ({ title: x.title, text: x.text, href: x.href, photo: servicePhotos[x.href.replace("/services/", "")].main }));
  const far = solutions.filter((x) => x !== parent).map((x) => ({ title: x.title, text: x.summary, href: `/solutions/${x.slug}`, photo: solutionHeaders[x.slug] }));
  return near.concat(far).slice(0, 3);
};

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const parent = solutionForService(path);
  const photos = servicePhotos[s.slug];
  const problems = s.problems || { title: "When clients call us", intro: "If one of these sounds familiar, automation is worth a closer look.", items: parent?.situations || [] };

  return (
    <div className="body-wrapper">
      <main>
        <PageHero
          layout="split"
          image={photos.main.src}
          focus={photos.main.focus}
          title={s.title}
          lead={s.lead}
          trail={[{ label: "Solutions", href: "/solutions" }, ...(parent ? [{ label: parent.title, href: `/solutions/${parent.slug}` }] : [])]}
        >
          <Button href={contactHref(s.topic)}>Discuss your project</Button>
          <Button href="/work" variant="soft">Explore our work</Button>
        </PageHero>

        <Section>
          <Aside title={problems.title} intro={problems.intro}><Points items={problems.items} /></Aside>
        </Section>

        <Section flush title="What we offer"><Bento items={s.offers} photo={photos.second} /></Section>

        <Section tone="tint" title="How the work runs" intro={s.steps.intro}><Steps items={s.steps.items} /></Section>

        <Statement label={s.results.title} text={s.results.text} more={s.results.more} />

        {s.slug === "ai-automation" && (
          <Section flush title="Security and governance" intro={<>Built in from the first release. See the <TextLink href="/lab#architectures">reference architectures</TextLink> in our Innovation Lab.</>}>
            <DefinitionGrid items={aiControls} />
          </Section>
        )}
        {s.audience && <Section flush title="Who it suits"><DefinitionGrid items={s.audience} columns={4} /></Section>}

        <Section flush>
          <Duo photo={photos.third}>
            <article><h3>Where it is used</h3><p>{s.usedFor}</p></article>
            <article><h3>How we work with you</h3>{s.approach.map((p) => <p key={p}>{p}</p>)}</article>
          </Duo>
        </Section>

        <Section flush title="Tools and frameworks"><Tools items={s.tools} /></Section>

        <Section flush>
          <Aside title="Common questions" action={<Button href={contactHref(s.topic)} variant="soft">Ask something else</Button>}><Faq items={s.faq} /></Aside>
        </Section>

        <Section flush title="You may also need"><PhotoLinks items={related(path)} /></Section>
      </main>
      <FooterSection ctaHeading={s.cta} buttonLink={contactHref(s.topic)} />
    </div>
  );
}

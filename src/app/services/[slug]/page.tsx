import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip, StepsOn, ToolStrip } from "@/components/landing/sections";
import { Collage, ShiftShow, Showcase, StripSteps, TrackSteps } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Aside, Faq, PhotoLinks, type PhotoLink } from "@/components/site/blocks";
import { Button, DefinitionGrid, TextLink } from "@/components/site/ui";
import { servicePlans } from "@/content/landing/plans";
import { serviceLandings } from "@/content/landing/services";
import type { SectionKey } from "@/content/landing/types";
import { servicePhotos, solutionHeaders } from "@/content/media";
import { getService, services } from "@/content/services";
import { solutionForService, solutions } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import { servicePictures } from "@/content/landing/pictures-services";
import RelatedReading from "@/components/site/RelatedReading";
import { seo } from "@/content/seo";
import { service } from "@/lib/schema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => services.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMeta(`/services/${s.slug}`) : {};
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
  const l = s && serviceLandings[s.slug];
  if (!s || !l) notFound();
  const plan = servicePlans[s.slug];
  const path = `/services/${s.slug}`;
  const parent = solutionForService(path);
  const problems = s.problems?.items || parent?.situations || [];

  const sections: Record<SectionKey, ReactNode> = {
    logos: <LogoStrip />,
    shift: <ShiftShow title={l.shiftTitle} look={plan.shift || "rows"} app={s.title} photos={plan.photos} rows={problems.map((p, i) => [p.replace(/\.$/, ""), l.answers[i]])} />,
    features: <Showcase id={`services/${s.slug}`} title={l.offerTitle} layout={plan.show} photos={plan.stage} items={s.offers.map((o, i) => ({ ...o, visual: servicePictures[s.slug][i] }))} />,
    results: <Try id={s.slug} back={plan.stage[plan.stage.length - 1]} />,
    steps: plan.steps === "strips" ? <StripSteps title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} photos={plan.photos} /> : plan.steps === "track" ? <TrackSteps title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} /> : <StepsOn title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} back={l.stepsBack} />,
    approach: (
      <Collage photos={plan.pics} note={plan.note} flip={plan.flip}>
        <h2>How we work with you</h2>
        {s.approach.map((p) => <p key={p}>{p}</p>)}
        <h3>{s.results.title}</h3>
        <p>{s.results.text} {s.results.more}</p>
        <h3>Where it is used</h3>
        <p>{s.usedFor}</p>
      </Collage>
    ),
    tools: <ToolStrip names={s.tools.flatMap((t) => t.items)} />,
    faq: <Band><Aside title="Common questions" action={<EnquireButton variant="soft">Ask something else</EnquireButton>}><Faq items={s.faq} /></Aside></Band>,
    extra: s.audience ? (
      <Band title="Who it suits"><DefinitionGrid items={s.audience} columns={4} /></Band>
    ) : s.slug === "ai-automation" ? (
      <Band tone="soft" title="Safe enough for real work" intro={<>Built in from the first release. See the <TextLink href="/lab#architectures">reference architectures</TextLink> in our Innovation Lab.</>}><DefinitionGrid items={aiControls} /></Band>
    ) : null,
  };

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={l.hero} trail={[{ label: "Solutions", href: "/solutions" }, ...(parent ? [{ label: parent.title, href: `/solutions/${parent.slug}` }] : []), { label: s.title, href: path }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">Explore our work</Button>
        </LandingHero>
        {l.order.map((k) => <Fragment key={k}>{sections[k]}</Fragment>)}
        <RelatedReading path={path} />
        <Enquire title={s.cta} topic={s.topic} back={l.enquireBack} />
        <Band title="You may also need"><PhotoLinks items={related(path)} /></Band>
      </main>
      <PageSchema path={path} extra={[service(path, s.title, seo[path].description, s.offers)]} />
      <FooterSection cta={false} buttonLink={contactHref(s.topic)} />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip, StepsOn, ToolStrip } from "@/components/landing/sections";
import { Collage, ShiftShow, Showcase, StripSteps, TrackSteps } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Aside, Faq, PhotoLinks, type PhotoLink } from "@/components/site/blocks";
import { Button, DefinitionGrid } from "@/components/site/ui";
import { servicePlans, withPhotos } from "@/content/landing/plans";
import type { SectionKey } from "@/content/landing/types";
import { servicePhotos, solutionHeaders } from "@/content/media";
import { bundles, findService, solutionForService, type Content } from "@/content";
import { contactHref } from "@/content/topics";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";
import { service } from "@/lib/schema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => bundles.en.services.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, slug } = await openPage(params), s = findService(c, slug);
  return s ? pageMeta(`/services/${s.slug}`) : {};
}

/** Three other places to go: services in the same area first, then other solutions. */
const related = (c: Content, path: string): PhotoLink[] => {
  const parent = solutionForService(c, path);
  const near = (parent?.services || []).filter((x) => x.href !== path).map((x) => ({ title: x.title, text: x.text, href: x.href, photo: servicePhotos[x.href.replace("/services/", "")].main }));
  const far = c.solutions.filter((x) => x !== parent).map((x) => ({ title: x.title, text: x.summary, href: `/solutions/${x.slug}`, photo: solutionHeaders[x.slug] }));
  return near.concat(far).slice(0, 3);
};

export default async function ServicePage({ params }: Props) {
  const { c, slug } = await openPage(params), s = findService(c, slug);
  const l = s && c.serviceLandings[s.slug], t = c.pages.service;
  if (!s || !l) notFound();
  const plan = servicePlans[s.slug];
  const path = `/services/${s.slug}`;
  const parent = solutionForService(c, path);
  const problems = s.problems?.items || parent?.situations || [];

  const sections: Record<SectionKey, ReactNode> = {
    logos: <LogoStrip />,
    shift: <ShiftShow title={l.shiftTitle} look={plan.shift || "rows"} calm={plan.calm} photos={plan.photos} rows={problems.map((p, i) => [p.replace(/\.$/, ""), l.answers[i]])} />,
    features: <Showcase title={l.offerTitle} layout={plan.show} items={s.offers.map((o, i) => ({ ...o, visual: c.shots.service[s.slug][i] }))} />,
    results: <Try id={s.slug} />,
    steps: plan.steps === "strips" ? <StripSteps title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} photos={plan.photos} /> : plan.steps === "track" ? <TrackSteps title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} /> : <StepsOn title={l.stepsTitle} intro={s.steps.intro} items={s.steps.items} back={l.stepsBack} />,
    approach: (
      <Collage photos={plan.pics} note={l.note} flip={plan.flip}>
        <h2>{t.approach}</h2>
        {s.approach.map((p) => <p key={p}>{p}</p>)}
        <h3>{s.results.title}</h3>
        <p>{s.results.text} {s.results.more}</p>
        <h3>{t.used}</h3>
        <p>{s.usedFor}</p>
      </Collage>
    ),
    tools: <ToolStrip names={s.tools.flatMap((t) => t.items)} />,
    faq: <Band><Aside title={t.questions} action={<EnquireButton variant="soft">{t.ask}</EnquireButton>}><Faq items={s.faq} /></Aside></Band>,
    extra: s.audience ? (
      <Band title={t.suits}><DefinitionGrid items={s.audience} columns={4} /></Band>
    ) : s.slug === "ai-automation" ? (
      <Band tone="soft" title={t.controls.title} intro={<Rich text={t.controls.intro} link="vx-link" />}><DefinitionGrid items={t.controls.items} /></Band>
    ) : null,
  };

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(l.hero, plan.boxes)} trail={[{ label: t.crumb, href: "/solutions" }, ...(parent ? [{ label: parent.title, href: `/solutions/${parent.slug}` }] : []), { label: s.title, href: path }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">{c.ui.exploreWork}</Button>
        </LandingHero>
        {l.order.map((k) => <Fragment key={k}>{sections[k]}</Fragment>)}
        <RelatedReading path={path} />
        <Enquire title={s.cta} topic={s.topic} back={l.enquireBack} />
        <Band title={t.also}><PhotoLinks items={related(c, path)} /></Band>
      </main>
      <PageSchema path={path} extra={[service(path, s.title, c.seo[path].description, s.offers)]} />
      <FooterSection cta={false} buttonLink={contactHref(s.topic)} />
    </div>
  );
}

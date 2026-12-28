import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import AskDemo from "@/components/landing/AskDemo";
import { Scene } from "@/components/mock/Shots";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip } from "@/components/landing/sections";
import { Board, Pack, ShiftShow, Showcase } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Duo, PhotoLinks } from "@/components/site/blocks";
import { Button } from "@/components/site/ui";
import { solutionPlans, withPhotos } from "@/content/landing/plans";
import { servicePhotos } from "@/content/media";
import { bundles, findSolution } from "@/content";
import { contactHref } from "@/content/topics";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";
import { service } from "@/lib/schema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => bundles.en.solutions.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, slug } = await openPage(params), s = findSolution(c, slug);
  return s ? pageMeta(`/solutions/${s.slug}`) : {};
}

/** Uses the second photo where the main one already heads this page. */
const photoFor = (href: string) => {
  const slug = href.replace("/services/", "");
  return ["ai-automation", "cybersecurity"].includes(slug) ? servicePhotos[slug].second : servicePhotos[slug].main;
};

export default async function SolutionPage({ params }: Props) {
  const { c, slug } = await openPage(params), s = findSolution(c, slug);
  const l = s && c.solutionLandings[s.slug], t = c.pages.solution;
  if (!s || !l) notFound();
  const path = `/solutions/${s.slug}`;
  const count = s.services.length;
  const plan = solutionPlans[s.slug], board = c.solutionBoards[s.slug];
  const offer = <Showcase title={l.offerTitle} layout={plan.show} items={s.capabilities.map((x, i) => ({ ...x, visual: c.shots.solution[s.slug][i] }))} />;

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(l.hero, plan.boxes)} trail={[{ label: t.crumb, href: "/solutions" }, { label: s.title, href: `/solutions/${s.slug}` }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">{c.ui.exploreWork}</Button>
        </LandingHero>
        <LogoStrip />
        {l.offerFirst && offer}
        <ShiftShow title={l.shiftTitle} look={plan.shift || "rows"} calm={plan.calm} photos={plan.photos} rows={s.situations.map((x, i) => [x.replace(/\.$/, ""), l.answers[i]])} />
        {!l.offerFirst && offer}

        {s.slug === "ai-automation" && (
          <div className="vx lp">
            <section className="lp-frame lp-demo">
              <Scene bg="city" />
              <h2>{t.demo.title}</h2>
              <p>{t.demo.text}</p>
              <AskDemo />
              <p className="note"><Rich text={t.demo.note} /></p>
            </section>
          </div>
        )}

        {s.slug !== "ai-automation" && <Try id={s.slug} />}
        <Pack items={s.deliverables} docs={c.shots.deliverable[s.slug]} />
        <Board items={board.scores} />

        <Band title={count > 1 ? t.start : undefined}>
          {count > 1 ? (
            <PhotoLinks columns={count === 2 ? 2 : 3} items={s.services.map((x) => ({ ...x, photo: photoFor(x.href) }))} />
          ) : (
            <Duo photo={photoFor(s.services[0].href)}>
              <h2>{fill(t.single.title, { name: s.services[0].title })}</h2>
              <p>{fill(t.single.text, { text: s.services[0].text })}</p>
              <Button href={s.services[0].href} variant="soft">{t.single.button}</Button>
            </Duo>
          )}
          {s.slug === "advisory-managed-services" && (
            <p className="vx-note"><Rich text={t.leadership} link="vx-link" /></p>
          )}
        </Band>
        <RelatedReading path={path} />
        <Enquire title={l.enquireTitle} text={`${s.firstStep.title}. ${s.firstStep.text}`} topic={s.topic} back={l.enquireBack} />
      </main>
      <PageSchema path={path} extra={[service(path, s.title, c.seo[path].description, s.capabilities)]} />
      <FooterSection cta={false} buttonLink={contactHref(s.topic)} />
    </div>
  );
}

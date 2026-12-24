import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import AskDemo from "@/components/landing/AskDemo";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip } from "@/components/landing/sections";
import { Board, Pack, ShiftShow, Showcase } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Duo, PhotoLinks } from "@/components/site/blocks";
import { Button, TextLink } from "@/components/site/ui";
import { solutionPlans } from "@/content/landing/plans";
import { solutionBoards } from "@/content/landing/screens";
import { solutionLandings } from "@/content/landing/solutions";
import { media, servicePhotos } from "@/content/media";
import { getSolution, solutions } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import { deliverablePictures, solutionPictures } from "@/content/landing/pictures-solutions";
import RelatedReading from "@/components/site/RelatedReading";
import { seo } from "@/content/seo";
import { service } from "@/lib/schema";
import Photo from "@/components/site/Photo";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => solutions.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? pageMeta(`/solutions/${s.slug}`) : {};
}

/** Uses the second photo where the main one already heads this page. */
const photoFor = (href: string) => {
  const slug = href.replace("/services/", "");
  return ["ai-automation", "cybersecurity"].includes(slug) ? servicePhotos[slug].second : servicePhotos[slug].main;
};

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  const l = s && solutionLandings[s.slug];
  if (!s || !l) notFound();
  const path = `/solutions/${s.slug}`;
  const count = s.services.length;
  const plan = solutionPlans[s.slug], board = solutionBoards[s.slug];
  const offer = <Showcase id={`solutions/${s.slug}`} title={l.offerTitle} layout={plan.show} photos={plan.stage} items={s.capabilities.map((c, i) => ({ ...c, visual: solutionPictures[s.slug][i] }))} />;

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={l.hero} trail={[{ label: "Solutions", href: "/solutions" }, { label: s.title, href: `/solutions/${s.slug}` }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">Explore our work</Button>
        </LandingHero>
        <LogoStrip />
        {l.offerFirst && offer}
        <ShiftShow title={l.shiftTitle} look={plan.shift || "rows"} app={s.short} photos={plan.photos} rows={s.situations.map((x, i) => [x.replace(/\.$/, ""), l.answers[i]])} />
        {!l.offerFirst && offer}

        {s.slug === "ai-automation" && (
          <div className="vx lp">
            <section className="lp-frame lp-demo">
              <Photo className="lp-frame__bg" src={media.dusk.src} />
              <h2>Try it now</h2>
              <p>This knowledge search answers from company policies and respects who is asking. Change the role and watch the answer change.</p>
              <AskDemo />
              <p className="note">Runs live on a fictional policy library. It shows the search step, without a language model. <Link href="/lab">More demos in the Innovation Lab</Link></p>
            </section>
          </div>
        )}

        {s.slug !== "ai-automation" && <Try id={s.slug} back={plan.stage[plan.stage.length - 1]} />}
        <Pack items={s.deliverables} docs={deliverablePictures[s.slug]} />
        <Board items={board.scores} />

        <Band title={count > 1 ? "Choose a starting point" : undefined}>
          {count > 1 ? (
            <PhotoLinks columns={count === 2 ? 2 : 3} items={s.services.map((x) => ({ ...x, photo: photoFor(x.href) }))} />
          ) : (
            <Duo photo={photoFor(s.services[0].href)}>
              <h2>{s.services[0].title} in detail</h2>
              <p>{s.services[0].text} See what each service includes, how the work runs and the questions clients ask.</p>
              <Button href={s.services[0].href} variant="soft">Open the service page</Button>
            </Duo>
          )}
          {s.slug === "advisory-managed-services" && (
            <p className="vx-note">Want to know who you&apos;d work with? <TextLink href="/about/leadership">See our leadership page</TextLink>.</p>
          )}
        </Band>
        <RelatedReading path={path} />
        <Enquire title={l.enquireTitle} text={`${s.firstStep.title}. ${s.firstStep.text}`} topic={s.topic} back={l.enquireBack} />
      </main>
      <PageSchema path={path} extra={[service(path, s.title, seo[path].description, s.capabilities)]} />
      <FooterSection cta={false} buttonLink={contactHref(s.topic)} />
    </div>
  );
}

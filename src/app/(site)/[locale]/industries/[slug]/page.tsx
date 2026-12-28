import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip, ToolStrip } from "@/components/landing/sections";
import { Collage, Problems, Showcase, StripSteps, TrackSteps } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Aside, Faq, PhotoLinks, Statement } from "@/components/site/blocks";
import { Button } from "@/components/site/ui";
import { bundles, findIndustry } from "@/content";
import { industryPlans, withPhotos } from "@/content/landing/plans";
import { industryPhotos } from "@/content/media";
import { contactHref } from "@/content/topics";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import ShotTile from "@/components/mock/ShotTile";
import RelatedReading from "@/components/site/RelatedReading";
import { service } from "@/lib/schema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => bundles.en.industries.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, slug } = await openPage(params), i = findIndustry(c, slug);
  return i ? pageMeta(`/industries/${i.slug}`) : {};
}

export default async function IndustryPage({ params }: Props) {
  const { c, slug } = await openPage(params), i = findIndustry(c, slug);
  const l = i && c.industryLandings[i.slug], t = c.pages.industry;
  if (!i || !l) notFound();
  const path = `/industries/${i.slug}`;
  const plan = industryPlans[i.slug];
  const Story = plan.steps === "track" ? TrackSteps : StripSteps;
  const proof = c.engagements.find((e) => e.industryHref === `/industries/${i.slug}`);

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(l.hero, plan.boxes)} trail={[{ label: t.crumb, href: "/industries" }, { label: i.title, href: `/industries/${i.slug}` }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">{c.ui.exploreWork}</Button>
        </LandingHero>
        <Statement text={i.overview[0]} more={i.overview[1]} />
        <Story title={l.story.title} intro={l.story.intro} items={l.story.steps} photos={plan.photos} />
        <Try id={i.slug} />
        <Showcase title={l.offerTitle} layout={plan.show} items={i.offers.map((o, n) => ({ ...o, visual: c.shots.industry[i.slug][n] }))} />

        {proof && (
          <Band tone="ink">
            <div className="ld-proof">
              <div>
                {proof.reported ? <><strong>{proof.reported.value}</strong><small>{proof.reported.label}</small></> : <small>{t.proof.label}</small>}
                <h2>{fill(t.proof.title, { title: proof.title, client: proof.client.toLowerCase() })}</h2>
                <p>{proof.summary}</p>
                <Button href={`${contactHref("references")}&ref=${proof.slug}`} variant="inverse">{c.ui.askProject}</Button>
              </div>
              <ShotTile v={c.shots.work[c.engagements.indexOf(proof)]} />
            </div>
          </Band>
        )}
        <Problems title={t.problems} problems={i.challenges} goals={i.aims || t.goals} />
        {i.slug === "government" && (
          <Collage photos={plan.pics} note={t.sensitive.note}>
            <h2>{t.sensitive.title}</h2>
            <p>{t.sensitive.text}</p>
            <p><Rich text={t.sensitive.link} link="vx-link" /></p>
          </Collage>
        )}
        <LogoStrip />
        {i.tools && <ToolStrip names={i.tools.flatMap((x) => x.items)} />}
        {i.faq && <Band><Aside title={t.questions} action={<EnquireButton variant="soft">{t.ask}</EnquireButton>}><Faq items={i.faq} /></Aside></Band>}
        <RelatedReading path={path} title={t.reading} />
        <Enquire title={l.enquireTitle} topic="project" back={l.enquireBack} />
        <Band title={t.others}>
          <PhotoLinks columns={5} items={c.industries.filter((x) => x !== i).map((x) => ({ title: x.title, href: `/industries/${x.slug}`, photo: industryPhotos[x.slug].main }))} />
        </Band>
      </main>
      <PageSchema path={path} extra={[service(path, fill(t.service, { name: i.title.toLowerCase() }), c.seo[path].description, i.offers, i.title)]} />
      <FooterSection cta={false} buttonLink={contactHref("project")} />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, LandingHero, LogoStrip, ToolStrip } from "@/components/landing/sections";
import { Collage, Problems, Showcase, StripSteps, TrackSteps } from "@/components/landing/showcase";
import Try from "@/components/landing/try/Try";
import { Aside, Faq, PhotoLinks, Statement } from "@/components/site/blocks";
import { Button, TextLink } from "@/components/site/ui";
import { getIndustry, industries } from "@/content/industries";
import { industryLandings } from "@/content/landing/industries";
import { industryPlans } from "@/content/landing/plans";
import { industryPhotos } from "@/content/media";
import { contactHref } from "@/content/topics";
import { engagements } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";
import { industryPictures } from "@/content/landing/pictures-industries";
import Visual from "@/components/landing/Visual";
import { workPictures } from "@/content/landing/pictures-company";
import RelatedReading from "@/components/site/RelatedReading";
import { seo } from "@/content/seo";
import { service } from "@/lib/schema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;
export const generateStaticParams = () => industries.map((x) => ({ slug: x.slug }));

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  return i ? pageMeta(`/industries/${i.slug}`) : {};
}

/** Government has no list of aims in industries.ts, so these mirror its four challenges. */
const goals = ["Ask people once, and share the answer safely", "Read forms automatically, with officers on the unclear ones", "Host in the country, on approved infrastructure", "One service that works for everyone, in every language you need"];

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  const l = i && industryLandings[i.slug];
  if (!i || !l) notFound();
  const path = `/industries/${i.slug}`;
  const plan = industryPlans[i.slug];
  const Story = plan.steps === "track" ? TrackSteps : StripSteps;
  const proof = engagements.find((e) => e.industryHref === `/industries/${i.slug}`);

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={l.hero} trail={[{ label: "Industries", href: "/industries" }, { label: i.title, href: `/industries/${i.slug}` }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">Explore our work</Button>
        </LandingHero>
        <Statement text={i.overview[0]} more={i.overview[1]} />
        <Story title={l.story.title} intro={l.story.intro} items={l.story.steps} photos={plan.photos} />
        <Try id={i.slug} back={plan.stage[plan.stage.length - 1]} />
        <Showcase id={`industries/${i.slug}`} title={l.offerTitle} layout={plan.show} photos={plan.stage} items={i.offers.map((o, n) => ({ ...o, visual: industryPictures[i.slug][n] }))} />

        {proof && (
          <Band tone="ink">
            <div className="ld-proof">
              <div>
                {proof.reported ? <><strong>{proof.reported.value}</strong><small>{proof.reported.label}</small></> : <small>From our work</small>}
                <h2>{proof.title} for a {proof.client.toLowerCase()}</h2>
                <p>{proof.summary}</p>
                <Button href={`${contactHref("references")}&ref=${proof.slug}`} variant="inverse">Ask about this project</Button>
              </div>
              <Visual v={workPictures[engagements.indexOf(proof)]} />
            </div>
          </Band>
        )}
        <Problems title="From tangle to goal" problems={i.challenges} goals={i.aims || goals} back={plan.stage[0]} />
        {i.slug === "government" && (
          <Collage photos={plan.pics} note="Start with a pilot that uses non-sensitive data.">
            <h2>Working with sensitive systems</h2>
            <p>A contained pilot lets you check our people and security practice before anything critical is involved.</p>
            <p><TextLink href="/about/credentials">What to agree for sensitive environments</TextLink></p>
            <p><TextLink href="/saudi-arabia-gcc">Government work in Saudi Arabia and the GCC</TextLink></p>
          </Collage>
        )}
        <LogoStrip />
        {i.tools && <ToolStrip names={i.tools.flatMap((t) => t.items)} />}
        {i.faq && <Band><Aside title="Common questions" action={<EnquireButton variant="soft">Ask something else</EnquireButton>}><Faq items={i.faq} /></Aside></Band>}
        <RelatedReading path={path} title="Guides for your sector" />
        <Enquire title={l.enquireTitle} topic="project" back={l.enquireBack} />
        <Band title="Other industries">
          <PhotoLinks columns={5} items={industries.filter((x) => x !== i).map((x) => ({ title: x.title, href: `/industries/${x.slug}`, photo: industryPhotos[x.slug].main }))} />
        </Band>
      </main>
      <PageSchema path={path} extra={[service(path, `Technology for ${i.title.toLowerCase()}`, seo[path].description, i.offers, i.title)]} />
      <FooterSection cta={false} buttonLink={contactHref("project")} />
    </div>
  );
}

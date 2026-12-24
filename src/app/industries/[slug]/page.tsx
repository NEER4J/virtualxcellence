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

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  return i ? pageMeta(`/industries/${i.slug}`, i.title, i.metaDescription, i.keywords) : {};
}

/** Government has no list of aims in industries.ts, so these mirror its four challenges. */
const goals = ["Ask people once, and share the answer safely", "Read forms automatically, with officers on the unclear ones", "Host in the country, on approved infrastructure", "One service that works for everyone, in every language you need"];

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  const l = i && industryLandings[i.slug];
  if (!i || !l) notFound();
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
        <Try id={i.slug} />
        <Showcase id={`industries/${i.slug}`} title={l.offerTitle} layout={plan.show} photos={plan.stage} items={i.offers.map((o, n) => ({ ...o, visual: l.visuals[n] }))} />

        {proof && (
          <Band tone="ink">
            <div className="vx-proof">
              <div>{proof.reported ? <><strong>{proof.reported.value}</strong><p>{proof.reported.label}</p></> : <p>From our work</p>}</div>
              <div>
                <h2>{proof.title} for a {proof.client.toLowerCase()}</h2>
                <p>{proof.summary}</p>
                <Button href={`${contactHref("references")}&ref=${proof.slug}`} variant="inverse">Ask about this project</Button>
              </div>
            </div>
          </Band>
        )}
        <Problems title="From tangle to goal" problems={i.challenges} goals={i.aims || goals} />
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
        <Enquire title={l.enquireTitle} topic="project" back={l.enquireBack} />
        <Band title="Other industries">
          <PhotoLinks columns={5} items={industries.filter((x) => x !== i).map((x) => ({ title: x.title, href: `/industries/${x.slug}`, photo: industryPhotos[x.slug].main }))} />
        </Band>
      </main>
      <FooterSection cta={false} buttonLink={contactHref("project")} />
    </div>
  );
}

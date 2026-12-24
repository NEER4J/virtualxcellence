import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Band, Enquire, EnquireButton, Features, LandingHero, LogoStrip, Scene, StepsOn, ToolStrip, TwoLists } from "@/components/landing/sections";
import { Aside, Faq, PhotoLinks, Points, Statement } from "@/components/site/blocks";
import { Button, TextLink } from "@/components/site/ui";
import { getIndustry, industries } from "@/content/industries";
import { industryLandings } from "@/content/landing/industries";
import { industryPhotos, media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { engagements } from "@/content/work";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  return i ? pageMeta(`/industries/${i.slug}`, i.title, i.metaDescription, i.keywords) : {};
}

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  const l = i && industryLandings[i.slug];
  if (!i || !l) notFound();
  const proof = engagements.find((e) => e.industryHref === `/industries/${i.slug}`);

  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={l.hero} trail={[{ label: "Industries", href: "/industries" }, { label: i.title, href: `/industries/${i.slug}` }]}>
          <EnquireButton />
          <Button href="/work" variant="glass">Explore our work</Button>
        </LandingHero>
        <Statement text={i.overview[0]} more={i.overview[1]} />
        <StepsOn title={l.story.title} intro={l.story.intro} items={l.story.steps} back={l.story.back} />
        <Features title={l.offerTitle} layout={l.layout} back={l.offerBack} items={i.offers.map((o, n) => ({ ...o, visual: l.visuals[n] }))} />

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
        {i.aims ? (
          <TwoLists back={l.aimsBack} left={{ title: "Common challenges", items: i.challenges }} right={{ title: "What clients aim for", items: i.aims }} />
        ) : (
          <>
            <Band tone="ink"><Aside title="What makes it hard"><Points items={i.challenges} /></Aside></Band>
            <Scene back={{ src: media.server.src, focus: "50% 30%" }} side="left">
              <h2>Working with sensitive systems</h2>
              <p>Start with a contained pilot that uses non-sensitive data. It lets you check our people and security practice before anything critical is involved.</p>
              <p><TextLink href="/about/credentials">What to agree for sensitive environments</TextLink></p>
              <p><TextLink href="/saudi-arabia-gcc">Government work in Saudi Arabia and the GCC</TextLink></p>
            </Scene>
          </>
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

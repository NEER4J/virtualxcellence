import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, Bento, Duo, Faq, Pair, PhotoLinks, Points, Statement, Tools } from "@/components/site/blocks";
import { Button, PageHero, Section, TextLink } from "@/components/site/ui";
import { getIndustry, industries } from "@/content/industries";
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
  if (!i) notFound();
  const photos = industryPhotos[i.slug];
  const proof = engagements.find((e) => e.industryHref === `/industries/${i.slug}`);

  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={photos.main.src} focus={photos.main.focus} title={i.title} lead={i.lead} trail={[{ label: "Industries", href: "/industries" }]}>
          <Button href={contactHref("project")}>Discuss your project</Button>
        </PageHero>

        <Statement text={i.overview[0]} more={i.overview[1]} />

        <Section flush>
          {i.aims ? (
            <Pair left={{ title: "Common challenges", items: i.challenges }} right={{ title: "What clients aim for", items: i.aims }} />
          ) : (
            <Aside title="Common challenges"><Points items={i.challenges} /></Aside>
          )}
        </Section>

        <Section flush title="Where we can help"><Bento items={i.offers} photo={i.offers.length === 5 ? photos.second : undefined} /></Section>

        {proof && (
          <Section tone="dark">
            <div className="vx-proof">
              <div>{proof.reported ? <><strong>{proof.reported.value}</strong><p>{proof.reported.label}</p></> : <p>From our work</p>}</div>
              <div>
                <h2>{proof.title} for a {proof.client.toLowerCase()}</h2>
                <p>{proof.summary}</p>
                <Button href={`${contactHref("references")}&ref=${proof.slug}`} variant="inverse">Ask about this project</Button>
              </div>
            </div>
          </Section>
        )}

        {i.slug === "government" && (
          <Section flush>
            <Duo photo={{ src: media.server.src, focus: "76% 30%" }}>
              <h2>Working with sensitive systems</h2>
              <p>Start with a contained pilot that uses non-sensitive data. It lets you check our people and security practice before anything critical is involved.</p>
              <p><TextLink href="/about/credentials">What to agree for sensitive environments</TextLink></p>
              <p><TextLink href="/saudi-arabia-gcc">Government work in Saudi Arabia and the GCC</TextLink></p>
            </Duo>
          </Section>
        )}

        {i.tools && <Section flush={!proof} title="Tools and frameworks"><Tools items={i.tools} /></Section>}
        {i.faq && (
          <Section flush>
            <Aside title="Common questions" action={<Button href={contactHref("project")} variant="soft">Ask something else</Button>}><Faq items={i.faq} /></Aside>
          </Section>
        )}

        <Section flush title="Other industries">
          <PhotoLinks columns={5} items={industries.filter((x) => x !== i).map((x) => ({ title: x.title, href: `/industries/${x.slug}`, photo: industryPhotos[x.slug].main }))} />
        </Section>
      </main>
      <FooterSection buttonLink={contactHref("project")} />
    </div>
  );
}

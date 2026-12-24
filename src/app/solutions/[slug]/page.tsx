import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Aside, Duo, Pair, PhotoLinks, Points } from "@/components/site/blocks";
import { Button, DefinitionGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { servicePhotos, solutionHeaders } from "@/content/media";
import { getSolution } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? pageMeta(`/solutions/${s.slug}`, s.title, s.summary) : {};
}

/** Uses the second photo where the main one already heads this page. */
const photoFor = (href: string) => {
  const slug = href.replace("/services/", "");
  return ["ai-automation", "cybersecurity"].includes(slug) ? servicePhotos[slug].second : servicePhotos[slug].main;
};

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const count = s.services.length;

  return (
    <div className="body-wrapper">
      <main>
        <PageHero
          image={solutionHeaders[s.slug].src}
          focus={solutionHeaders[s.slug].focus}
          title={s.headline}
          lead={s.summary}
          trail={[{ label: "Solutions", href: "/solutions" }]}
          note={<><small>A sensible first step</small><strong>{s.firstStep.title}</strong><p>{s.firstStep.text}</p></>}
        >
          <Button href={contactHref(s.topic)}>Discuss your project</Button>
        </PageHero>

        <Section>
          <Aside title="When clients call us" intro="If one of these sounds familiar, we should talk." action={<Button href={contactHref(s.topic)} variant="soft">Arrange a meeting</Button>}>
            <Points items={s.situations} />
          </Aside>
        </Section>

        <Section tone="tint" title="What we do"><DefinitionGrid items={s.capabilities} /></Section>

        <Section>
          <Pair
            left={{ title: "What you receive", items: s.deliverables }}
            right={{ title: "How results are measured", items: s.measures, note: "We agree the starting figures with you before work begins." }}
          />
        </Section>

        <Section flush title={count > 1 ? "Services in this area" : undefined}>
          {count > 1 ? (
            <PhotoLinks columns={count === 2 ? 2 : 3} items={s.services.map((x) => ({ ...x, photo: photoFor(x.href) }))} />
          ) : (
            <Duo photo={photoFor(s.services[0].href)}>
              <h2>{s.services[0].title} in detail</h2>
              <p>{s.services[0].text} See what each service includes, how the work runs and the questions clients ask.</p>
              <Button href={s.services[0].href} variant="soft">Open the service page</Button>
            </Duo>
          )}
          {s.slug === "ai-automation" && (
            <p className="vx-note">Want to see it working? <TextLink href="/lab">Try the demos in our Innovation Lab</TextLink>.</p>
          )}
          {s.slug === "advisory-managed-services" && (
            <p className="vx-note">Want to know who you&apos;d work with? <TextLink href="/about/leadership">See our leadership page</TextLink>.</p>
          )}
        </Section>
      </main>
      <FooterSection buttonLink={contactHref(s.topic)} />
    </div>
  );
}

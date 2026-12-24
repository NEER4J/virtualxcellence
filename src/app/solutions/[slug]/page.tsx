import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterSection from "@/components/Home/FooterSection";
import { Button, CheckList, DefinitionGrid, PageHero, Section, TextLink } from "@/components/site/ui";
import { solutionHeaders } from "@/content/media";
import { getSolution } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? pageMeta(`/solutions/${s.slug}`, s.title, s.summary) : {};
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();

  return (
    <div className="body-wrapper">
      <main>
        <PageHero image={solutionHeaders[s.slug]} title={s.headline} lead={s.summary} trail={[{ label: "Solutions", href: "/solutions" }]}>
          <Button href={contactHref(s.topic)}>Discuss your project</Button>
          <Button href="/work" variant="secondary">Explore our work</Button>
        </PageHero>

        <Section title="When clients call us">
          <CheckList items={s.situations} />
        </Section>
        <Section tone="tint" title="What we do">
          <DefinitionGrid items={s.capabilities} />
        </Section>
        <Section>
          <div className="vx vx-split">
            <div><h2>What you receive</h2><CheckList items={s.deliverables} /></div>
            <div>
              <h2>How results are measured</h2>
              <CheckList items={s.measures} />
              <p className="vx-note">We agree the starting figures with you before work begins.</p>
            </div>
          </div>
        </Section>
        <Section tone="dark" title={`A sensible first step: ${s.firstStep.title.charAt(0).toLowerCase()}${s.firstStep.title.slice(1)}`} intro={s.firstStep.text}>
          <Button href={contactHref(s.topic)} variant="inverse">Arrange a meeting</Button>
        </Section>
        <Section title={s.services.length > 1 ? "Services in this area" : "Service detail"}>
          <ul className="vx-rows">
            {s.services.map((x) => (
              <li key={x.href}><h3><Link href={x.href}>{x.title}</Link></h3><p>{x.text}</p></li>
            ))}
          </ul>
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

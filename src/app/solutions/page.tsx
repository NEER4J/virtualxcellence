import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Button, PageHero, Section } from "@/components/site/ui";
import { solutionHeaders } from "@/content/media";
import { solutions } from "@/content/solutions";
import { contactHref } from "@/content/topics";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/solutions", "Solutions", "AI and automation, digital engineering and cloud, cybersecurity, and technology advisory from Virtual Xcellence.");

const SolutionsPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Four areas of work, one accountable lead" lead="Each area lists the services inside it, what you receive and how results are measured.">
        <Button href={contactHref("project")}>Discuss your project</Button>
      </PageHero>
      <Section>
        <ul className="vx-areas">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className="photo" tabIndex={-1} aria-hidden="true">
                <img src={solutionHeaders[s.slug].src} alt="" style={{ objectPosition: s.slug === "ai-automation" ? "88% 20%" : "72% 40%" }} />
              </Link>
              <div>
                <h2>{s.title}</h2>
                <p>{s.summary}</p>
                <ul className="vx-chips">{s.services.map((x) => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}</ul>
                <Button href={`/solutions/${s.slug}`} variant="soft">{`Explore ${s.short}`}</Button>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </main>
    <FooterSection />
  </div>
);

export default SolutionsPage;

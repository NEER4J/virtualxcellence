import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PageHero, Section } from "@/components/site/ui";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/solutions", "Solutions", "AI and automation, digital engineering and cloud, cybersecurity, and technology advisory from Virtual Xcellence.");

const SolutionsPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Solutions" lead="Four areas of work. Each one lists the services inside it, what you receive and how results are measured." />
      <Section>
        <ul className="vx-rows">
          {solutions.map((s) => (
            <li key={s.slug}>
              <h3><Link href={`/solutions/${s.slug}`}>{s.title}</Link></h3>
              <div>
                <p>{s.summary}</p>
                <div className="vx-tags">{s.services.map((x) => <Link key={x.href} href={x.href}>{x.title}</Link>)}</div>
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

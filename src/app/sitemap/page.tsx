import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PageHero, Section } from "@/components/site/ui";
import { pageGroups } from "@/content/pages";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> => pageMeta("/sitemap", "Sitemap", "Every page on the Virtual Xcellence website.");

const SitemapPage = () => (
  <div className="body-wrapper">
    <main>
      <PageHero title="Every page on this site" />
      <Section>
        <ul className="vx-map">
          {pageGroups.map((g) => (
            <li key={g.group}>
              <h2>{g.group}</h2>
              {g.pages.map((p) => <Link key={p.path} href={p.path}>{p.title}</Link>)}
            </li>
          ))}
        </ul>
      </Section>
    </main>
    <FooterSection />
  </div>
);

export default SitemapPage;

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
      <PageHero title="Sitemap" />
      <Section>
        <ul className="vx-rows">
          {pageGroups.map((g) => (
            <li key={g.group}>
              <h3>{g.group}</h3>
              <div className="vx-tags">{g.pages.map((p) => <Link key={p.path} href={p.path}>{p.title}</Link>)}</div>
            </li>
          ))}
        </ul>
      </Section>
    </main>
    <FooterSection />
  </div>
);

export default SitemapPage;

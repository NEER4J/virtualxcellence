import Link from "@/i18n/Link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import SlimHero from "@/components/landing/SlimHero";
import { Section } from "@/components/site/ui";
import { media } from "@/content/media";
import { pageGroups } from "@/content/pages";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/sitemap"); };

const SitemapPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params);
  return (
  <div className="body-wrapper">
    <main>
      <SlimHero back={{ src: media.hero.src, focus: "50% 60%" }} title={c.pages.sitemap.title} lead={c.pages.sitemap.lead} />
      <Section>
        <ul className="vx-map">
          {pageGroups(locale).map((g) => (
            <li key={g.group}>
              <h2>{g.group}</h2>
              {g.pages.map((p) => <Link key={p.path} href={p.path}>{p.title}</Link>)}
            </li>
          ))}
        </ul>
      </Section>
    </main>
    <PageSchema path="/sitemap" />
    <FooterSection />
  </div>
  );
};

export default SitemapPage;

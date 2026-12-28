import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import IndustryPanels from "@/components/landing/IndustryPanels";
import { SectorPlay } from "@/components/landing/Play";
import { Band, Big, Enquire, EnquireButton, LogoStrip } from "@/components/landing/sections";
import { PageHero } from "@/components/site/ui";
import { homeCity } from "@/content/media";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/industries"); };

const IndustriesPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params), t = c.pages.industries;
  return (
  <div className="body-wrapper">
    <main>
      <div className="ld-striphead">
        <PageHero title={t.title} lead={t.lead}>
          <EnquireButton />
        </PageHero>
      </div>
      <div className="vx lp"><IndustryPanels items={c.industries.map(({ slug, title, summary }) => ({ slug, title, summary }))} more={t.explore} /></div>
      <LogoStrip />
      <Band title={t.play.title} intro={t.play.intro}><SectorPlay items={c.industries.map((i) => ({ id: i.slug, name: i.title }))} t={t.play} /></Band>
      <Big text={t.big.text} more={t.big.more} visual={c.shots.sector} />
      <Enquire title={t.enquire} topic="project" back={homeCity[locale]} />
    </main>
    <PageSchema path="/industries" type="CollectionPage" />
    <FooterSection cta={false} />
  </div>
  );
};

export default IndustriesPage;

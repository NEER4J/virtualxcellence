import { companyBoxes, withPhotos } from "@/content/landing/plans";
import type { Metadata } from "next";
import CareersSection from "@/components/Careers/CareersSection";
import FooterSection from "@/components/Home/FooterSection";
import { LandingHero } from "@/components/landing/sections";
import { Collage, Showcase } from "@/components/landing/showcase";
import { Button } from "@/components/site/ui";
import { openPage } from "@/i18n/server";
import { openRoles } from "@/lib/career-posts";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/careers"); };

const CareersPage = async ({ params }: Props) => {
  const { c, locale } = await openPage(params), jobs = await openRoles(locale);
  const t = c.pages.careers;
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(t.hero, companyBoxes.careers)} trail={[{ label: c.pages.about.crumb, href: "/about" }, { label: t.crumb, href: "/careers" }]}>
          <Button href="#open-roles">{jobs?.length ? t.seeRoles : t.roles.hello.title}</Button>
        </LandingHero>
        <div className="ld-openroles"><CareersSection jobs={jobs} /></div>
        <Showcase title={t.work} layout="rail" items={c.solutions.map((s, i) => ({ title: s.title, text: s.summary, visual: c.shots.solution[s.slug][[1, 4, 4, 0][i]] }))} />
        <Collage photos={t.team.photos} note={t.team.note}>
          <h2>{t.team.title}</h2>
          <p>{t.team.text}</p>
          <Button href="/about" variant="soft">{t.team.button}</Button>
        </Collage>
      </main>
      <PageSchema path="/careers" />
      <FooterSection ctaHeading={t.footer.heading} ctaText={t.footer.text} />
    </div>
  );
};

export default CareersPage;

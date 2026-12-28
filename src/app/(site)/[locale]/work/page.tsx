import { companyBoxes, withPhotos } from "@/content/landing/plans";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Anatomy } from "@/components/landing/Play";
import { Band, Chapters, Enquire, EnquireButton, LandingHero } from "@/components/landing/sections";
import DemoTiles from "@/components/site/lab/DemoTiles";
import { Button, ContentNeeded, LogoGrid } from "@/components/site/ui";
import { clips, workPhotos } from "@/content/media";
import { contactHref } from "@/content/topics";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { fill } from "@/i18n/text";
import { pageMeta } from "@/lib/page-meta";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/work"); };

const WorkPage = async ({ params }: Props) => {
  const { c } = await openPage(params), t = c.pages.work;
  const [retail, logistics, finance] = c.engagements;
  const facts = {
    retail: retail.title, retailResult: retail.reported?.label || "", retailFigure: retail.reported?.value || "",
    logisticsResult: logistics.reported?.label || "", logisticsFigure: logistics.reported?.value || "",
    finance: finance.title,
  };
  const hero = { ...t.hero, cards: t.hero.cards.map((x) => ({ ...x, label: fill(x.label, facts), ...(x.big ? { big: fill(x.big, facts) } : {}) })) };
  const incomplete = c.engagements.filter((e) => !e.caseStudy);
  return (
    <div className="body-wrapper">
      <main>
        <LandingHero hero={withPhotos(hero, companyBoxes.work)} trail={[{ label: t.crumb, href: "/work" }]}>
          <EnquireButton>{t.button}</EnquireButton>
        </LandingHero>
        <Band id="case-studies" title={t.selected.title} intro={t.selected.intro} />
        <Chapters
          items={c.engagements.map((e, i) => ({
            big: e.reported?.value,
            note: e.reported?.label,
            title: fill(t.project, { title: e.title, client: e.client.toLowerCase() }),
            text: e.summary,
            href: e.caseStudy ? `/work/${e.slug}` : `${contactHref("references")}&ref=${e.slug}`,
            button: e.caseStudy ? t.read : c.ui.askProject,
            back: { src: workPhotos[e.slug], focus: "50% 26%" },
            visual: c.shots.work[i],
          }))}
        />
        {incomplete.length > 0 && (
          <ContentNeeded title={`${incomplete.length} full case studies (aim for five)`} items={incomplete.map((e) => `${e.title}: ${c.evidence.join(", ").toLowerCase()}`)} />
        )}
        <Band id="references" title={t.references.title} intro={<Rich text={t.references.intro} link="vx-link" />}>
          <LogoGrid />
        </Band>
        <Band tone="ink" title={t.evidence.title} intro={t.evidence.intro}>
          <Anatomy items={c.evidence} shots={c.shots.cases} note={t.evidence.note} />
        </Band>
        <Band title={t.demos.title} action={<Button href="/lab" variant="soft">{t.demos.button}</Button>}>
          <div className="vx-demos--flush"><DemoTiles base="/lab" /></div>
        </Band>
        <Enquire title={t.enquire.title} text={t.enquire.text} topic="references" back={{ ...clips.boardroom }} />
      </main>
      <PageSchema path="/work" type="CollectionPage" />
      <FooterSection cta={false} />
    </div>
  );
};

export default WorkPage;

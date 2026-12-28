import Link from "@/i18n/Link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Finder } from "@/components/landing/Play";
import { Band, Chapters, Enquire, EnquireButton, LogoStrip } from "@/components/landing/sections";
import { Trail } from "@/components/site/ui";
import type { Content } from "@/content";
import { clips, media } from "@/content/media";
import Rich from "@/i18n/Rich";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import Photo from "@/components/site/Photo";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/solutions"); };

const backs = [
  { src: media.support.src, focus: "50% 40%" },
  { src: media.hero.src, focus: "50% 60%" },
  { ...clips.serverRoom, focus: "50% 30%" },
  { ...clips.boardroom },
];
/** Two everyday problems per solution, mixed so the list doesn't read as four groups. */
const asks = ({ solutions }: Content) => [0, 1].flatMap((n) => solutions.map((s, to) => ({ text: s.situations[n].replace(/\.$/, ""), to })));
const answers = ({ solutions }: Content) => solutions.map((s, i) => ({ title: s.title, href: `/solutions/${s.slug}`, step: s.firstStep.title, text: s.firstStep.text, photo: { src: [media.support, media.developer, media.server, media.advisor][i].src, focus: ["46% 30%", "62% 30%", "76% 30%", "22% 30%"][i] }, links: s.services.slice(0, 3).map(({ title, href }) => ({ title, href })) }));

/** The four links in the opening sentence, in the order of the solutions. */
const parts = [
  { key: "ai", src: media.thinker.src, focus: "42% 18%" },
  { key: "engineering", src: media.developer.src, focus: "60% 30%" },
  { key: "security", src: media.soc.src, focus: "66% 24%" },
  { key: "advisory", src: media.advisor.src, focus: "24% 14%" },
] as const;

const SolutionsPage = async ({ params }: Props) => {
  const { c } = await openPage(params), t = c.pages.solutions;
  const links = Object.fromEntries(parts.map(({ key, src, focus }, i) => [key, <Link key={key} href={`/solutions/${c.solutions[i].slug}`}><Rich text={t.links[key]} slots={{ photo: <Photo src={src} focus={focus} eager sizes="160px" /> }} /></Link>]));
  return (
  <div className="body-wrapper">
    <main>
      <section className="vx ld-type">
        <Trail items={[{ label: t.crumb, href: "/solutions" }]} />
        <h1>
          <p className="say"><Rich text={t.say} slots={links} /></p>
        </h1>
        <div className="vx-actions"><EnquireButton /></div>
      </section>
      <Chapters
        items={c.solutions.map((s, i) => ({ title: s.title, text: s.summary, href: `/solutions/${s.slug}`, button: c.ui.seeHow, links: s.services.map(({ title, href }) => ({ title, href })), back: backs[i], visual: c.shots.solution[s.slug][[1, 4, 4, 0][i]] }))}
      />
      <Band title={t.finder.title} intro={t.finder.intro}><Finder asks={asks(c)} answers={answers(c)} start={t.finder.start} /></Band>
      <LogoStrip />
      <Enquire title={t.enquire.title} text={t.enquire.text} topic="project" back={{ src: media.dawn.src, focus: "50% 70%" }} />
    </main>
    <PageSchema path="/solutions" type="CollectionPage" />
    <FooterSection cta={false} />
  </div>
  );
};

export default SolutionsPage;

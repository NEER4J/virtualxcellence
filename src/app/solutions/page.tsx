import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { Finder } from "@/components/landing/Play";
import { Band, Chapters, Enquire, EnquireButton, LogoStrip } from "@/components/landing/sections";
import { Trail } from "@/components/site/ui";
import { solutionPictures } from "@/content/landing/pictures-solutions";
import { clips, media } from "@/content/media";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/page-meta";
import Photo from "@/components/site/Photo";
import PageSchema from "@/components/SEO/PageSchema";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => pageMeta("/solutions");

const backs = [
  { src: media.support.src, focus: "50% 40%" },
  { src: media.hero.src, focus: "50% 60%" },
  { ...clips.serverRoom, focus: "50% 30%" },
  { ...clips.boardroom },
];
/** Two everyday problems per solution, mixed so the list doesn't read as four groups. */
const asks = [0, 1].flatMap((n) => solutions.map((s, to) => ({ text: s.situations[n].replace(/\.$/, ""), to })));
const answers = solutions.map((s, i) => ({ title: s.title, href: `/solutions/${s.slug}`, step: s.firstStep.title, text: s.firstStep.text, photo: { src: [media.support, media.developer, media.server, media.advisor][i].src, focus: ["46% 30%", "62% 30%", "76% 30%", "22% 30%"][i] }, links: s.services.slice(0, 3).map(({ title, href }) => ({ title, href })) }));

const [ai, engineering, security, advisory] = solutions.map((s) => `/solutions/${s.slug}`);

const SolutionsPage = () => (
  <div className="body-wrapper">
    <main>
      <section className="vx ld-type">
        <Trail items={[{ label: "Solutions", href: "/solutions" }]} />
        <h1>
          <p className="say">
            We put <Link href={ai}><Photo src={media.thinker.src} focus="42% 18%" eager sizes="160px" /> AI to work</Link>, <Link href={engineering}>modernize <Photo src={media.developer.src} focus="60% 30%" eager sizes="160px" /> systems</Link>, <Link href={security}>secure <Photo src={media.soc.src} focus="66% 24%" eager sizes="160px" /> them</Link> <em>and</em> <Link href={advisory}>advise <Photo src={media.advisor.src} focus="24% 14%" eager sizes="160px" /> the people</Link> <em>who run them.</em>
          </p>
        </h1>
        <div className="vx-actions"><EnquireButton /></div>
      </section>
      <Chapters
        items={solutions.map((s, i) => ({ title: s.title, text: s.summary, href: `/solutions/${s.slug}`, button: "See how it works", links: s.services.map(({ title, href }) => ({ title, href })), back: backs[i], visual: solutionPictures[s.slug][[1, 4, 4, 0][i]] }))}
      />
      <Band title="Which of these sounds like you?" intro="Pick one. We'll show you where to start."><Finder asks={asks} answers={answers} /></Band>
      <LogoStrip />
      <Enquire title="Not sure where you fit?" text="Describe the problem in your own words. We'll tell you which team would take it on, or whether you need us at all." topic="project" back={{ src: media.dawn.src, focus: "50% 70%" }} />
    </main>
    <PageSchema path="/solutions" type="CollectionPage" />
    <FooterSection cta={false} />
  </div>
);

export default SolutionsPage;

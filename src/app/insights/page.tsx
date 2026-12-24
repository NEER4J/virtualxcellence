import Link from "next/link";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import { PhotoLinks } from "@/components/site/blocks";
import Backdrop from "@/components/landing/Backdrop";
import { Band, Big, Enquire, Scene } from "@/components/landing/sections";
import { Button, Trail } from "@/components/site/ui";
import { insights, kindLabels, type Insight } from "@/content/insights";
import { defaultInsightPhoto, insightPhotos, media } from "@/content/media";
import { pageMeta } from "@/lib/page-meta";

export const dynamic = "force-dynamic";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/insights", "Insights", "Practical notes on enterprise AI, delivery and data rules from Virtual Xcellence.");

const photoOf = (x: Insight) => insightPhotos[x.slug] || defaultInsightPhoto;

const InsightsPage = () => {
  const [first, ...rest] = insights;
  return (
    <div className="body-wrapper">
      <main>
        <section className="vx ld-hero ld-hero--cover">
          <Backdrop back={photoOf(first)} eager />
          <div className="ld-hero__text">
            <Trail items={[{ label: "Insights", href: "/insights" }]} />
            <h1>{first.title}</h1>
            <p>{first.summary}</p>
            <div className="vx-actions"><Button href={`/insights/${first.slug}`}>{`Read it, ${first.minutes} min`}</Button></div>
          </div>
          <ul className="ld-reads">
            {rest.slice(0, 2).map((x) => (
              <li key={x.slug}><Link href={`/insights/${x.slug}`}><img src={photoOf(x).src} alt="" /><span><small>{kindLabels[x.kind]}, {x.minutes} min</small><b>{x.title}</b></span></Link></li>
            ))}
          </ul>
        </section>
        <Big text="Notes for people who choose, fund or run technology." more="Short and practical, on enterprise AI, delivery and data rules." />
        <Band title="Everything we've written">
          <PhotoLinks items={insights.map((x) => ({ title: x.title, text: x.summary, tag: kindLabels[x.kind], href: `/insights/${x.slug}`, photo: photoOf(x) }))} />
        </Band>
        <Scene back={{ src: media.support.src, focus: "50% 40%" }} side="left">
          <h2>Rather see it than read it?</h2>
          <p>The Innovation Lab has a knowledge search, an invoice agent and a before-and-after calculator you can use now.</p>
          <Button href="/lab" variant="soft">Open the Innovation Lab</Button>
        </Scene>
        <Enquire title="Have a question we should answer?" text="Tell us what you're trying to decide." topic="project" back={{ src: media.dawn.src, focus: "50% 70%" }} />
      </main>
      <FooterSection cta={false} />
    </div>
  );
};

export default InsightsPage;

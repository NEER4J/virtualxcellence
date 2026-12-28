import Link from "@/i18n/Link";
import Rich from "@/i18n/Rich";
import { fill } from "@/i18n/text";
import type { Metadata } from "next";
import FooterSection from "@/components/Home/FooterSection";
import AskDemo from "@/components/landing/AskDemo";
import { Scene } from "@/components/mock/Shots";
import Clip from "@/components/landing/Clip";
import SolutionPanels from "@/components/landing/SolutionPanels";
import { SparkIcon } from "@/components/site/Icons";
import WorkCards from "@/components/site/WorkCards";
import { Button, ClientLogo } from "@/components/site/ui";
import { clientsFor, company } from "@/content/company";
import { media } from "@/content/media";
import { contactHref } from "@/content/topics";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";
import Photo from "@/components/site/Photo";
import PageSchema from "@/components/SEO/PageSchema";
import RelatedReading from "@/components/site/RelatedReading";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/"); };

const Home = async ({ params }: Props) => {
  const { c, locale } = await openPage(params);
  const t = c.pages.home, [retail, logistics] = c.engagements;
  return (
  <div className="body-wrapper">
    <main className="vx lp">
      <section className="lp-hero">
        <Photo className="lp-hero__photo" src={media.hero.src} eager />
        <div className="lp-hero__text">
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <div className="vx-actions">
            <Button href={contactHref("project")}>{c.ui.discuss}</Button>
            <Button href="/work" variant="glass">{c.ui.exploreWork}</Button>
          </div>
        </div>
        <ul className="lp-cards">
          <li className="glass">
            <Link href="/solutions">
              <span className="tags">{t.cards.skills.map((s) => <i key={s}>{s}</i>)}</span>
              <b>{t.cards.skillsLabel}</b>
            </Link>
          </li>
          <li className="photo">
            <Link href="/solutions/cybersecurity-resilience">
              <Photo src={media.server.src} sizes="(max-width: 767px) 80vw, 260px" />
              <b>{t.cards.trust}</b>
            </Link>
          </li>
          <li className="dark">
            <Link href="/lab">
              <span className="say"><Rich text={t.cards.ask} slots={{ spark: <SparkIcon /> }} /></span>
              <b>{t.cards.askLabel}</b>
            </Link>
          </li>
          <li className="white">
            <Link href="/lab#invoice-agent">
              <span className="rows">
                {t.cards.invoices.map(([what, amount, state], i) => <span key={what}><i>{what}</i><i>{amount}</i><i className={i === 2 ? "stop" : "ok"}>{state}</i></span>)}
              </span>
              <b>{t.cards.invoicesLabel}</b>
            </Link>
          </li>
          <li className="stat">
            <Link href="/work">
              <strong>{logistics.reported?.value}</strong>
              <b>{fill(t.cards.result, { result: logistics.reported?.label || "" })}</b>
            </Link>
          </li>
        </ul>
      </section>

      <section className="lp-wrap lp-say">
        <h2>
          <Rich text={t.say} slots={{ photo1: <Photo src={media.developer.src} sizes="120px" />, photo2: <Photo src={media.lead.src} sizes="120px" />, spark: <span className="chip"><SparkIcon /></span> }} />
        </h2>
        <Button href="/about" variant="soft">{t.about}</Button>
      </section>

      <section className="lp-wrap lp-bento" aria-label={t.glance}>
        <div className="tile grey">
          <span>{t.founded}</span>
          <strong>{company.foundedYear}</strong>
          <p>{t.foundedText}</p>
        </div>
        <div className="tile video">
          <Clip src={media.teamVideo.src} poster={media.teamVideo.poster} label={t.teamVideo} />
          <p>{t.teamText}</p>
        </div>
        <div className="tile black">
          <span>{retail.sector}</span>
          <strong>{retail.reported?.value}</strong>
          <p>{fill(t.retail, { result: retail.reported?.label || "", project: retail.title })}</p>
        </div>
      </section>

      <section className="lp-logos">
        <h2>{c.ui.clients}</h2>
        <div className="lp-marquee">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1}>
              {clientsFor(locale).map((o) => <li key={o.name}><ClientLogo org={o} quiet={n > 0} /></li>)}
            </ul>
          ))}
        </div>
      </section>

      <section className="lp-wrap lp-block">
        <header className="lp-head">
          <h2>{t.ways.title}</h2>
          <p>{t.ways.text}</p>
        </header>
        <SolutionPanels items={c.solutions} />
      </section>

      <section className="lp-frame lp-demo">
        <Scene bg="city" />
        <h2>{t.demo.title}</h2>
        <p>{t.demo.text}</p>
        <AskDemo />
        <p className="note"><Rich text={t.demo.note} /></p>
      </section>

      <section className="lp-wrap lp-block">
        <header className="lp-head">
          <h2>{t.work.title}</h2>
          <Button href="/work" variant="soft">{t.work.all}</Button>
        </header>
        <WorkCards overview />
      </section>

      <section className="lp-wrap lp-start">
        <div className="tile video">
          <Clip src={media.leadVideo.src} poster={media.leadVideo.poster} label={t.start.video} />
          <p>{t.start.caption}</p>
        </div>
        <div>
          <h2>{t.start.title}</h2>
          <ol>
            {t.start.steps.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}
          </ol>
          <Button href={contactHref("pilot")}>{t.start.button}</Button>
        </div>
      </section>

      <RelatedReading path="/" title={t.reading} />
    </main>
    <PageSchema path="/" />
    <FooterSection />
  </div>
  );
};

export default Home;

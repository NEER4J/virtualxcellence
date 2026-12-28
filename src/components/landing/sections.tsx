import Link from "@/i18n/Link";
import type { ReactNode } from "react";
import ContactForm from "@/components/site/ContactForm";
import { ArrowIcon } from "@/components/site/Icons";
import { Button, ClientLogo, Trail, type Crumb } from "@/components/site/ui";
import { clientsFor } from "@/content/company";
import { content, getLocale } from "@/i18n/server";
import { fill, list } from "@/i18n/text";
import { logos } from "@/content/logos";
import type { Topic } from "@/content/topics";
import type { Backdrop as BackSpec, FeatureSpec, HeroCard, HeroSpec } from "@/content/landing/types";
import Photo from "@/components/site/Photo";
import { versions } from "@/i18n/config";
import Backdrop from "./Backdrop";
import { LocalTime } from "./Play";
import ShotTile from "@/components/mock/ShotTile";
import { ShotCard } from "@/components/mock/Shots";
import InView from "./InView";
import Glance, { Logo } from "./Visual";

const Say = ({ text }: { text: string }) => {
  const [a, b] = text.split("|");
  return <span className="say">{a}{b && <em>{b}</em>}</span>;
};

const Card = ({ c }: { c: HeroCard }) => {
  const inner = (
    <>
      {c.photo && <Photo src={c.photo.src} focus={c.photo.focus} sizes="(max-width: 1099px) 264px, 420px" />}
      {c.visual && <Glance v={c.visual} />}
      {c.big && <strong>{c.big}</strong>}
      {c.say && <Say text={c.say} />}
      {c.zone && <LocalTime zone={c.zone} t={content().pages.locations.hours} lang={versions[getLocale()].lang} />}
      <b className="label">{c.label}</b>
      {c.href && !c.visual && <i className="go"><ArrowIcon /></i>}
    </>
  );
  // Long sentences are set a little smaller, so every box is filled and none overflows.
  const long = (c.say?.length || 0) > 34;
  return <li className={`is-${c.photo ? "photo" : c.tone}${long ? " is-long" : ""}${c.zone ? " is-place" : ""}`}>{c.href ? <Link href={c.href}>{inner}</Link> : <div>{inner}</div>}</li>;
};

/** Opening screen of a landing page. */
export const LandingHero = ({ hero, trail, note = true, children }: { hero: HeroSpec; trail?: Crumb[]; /** False when the small pictures show real data. */ note?: boolean; children?: ReactNode }) => (
  <section className={`vx ld-hero ld-hero--${hero.look}${hero.ink ? " is-ink" : ""}${hero.veil ? " is-veil" : ""}`}>
    {hero.back && <Backdrop back={hero.back} eager />}
    <div className="ld-hero__text">
      <Trail items={trail} />
      <h1>{hero.title}</h1>
      <p>{hero.lead}</p>
      {children && <div className="vx-actions">{children}</div>}
    </div>
    {hero.cards.length > 0 && <ul className={`ld-cards ld-cards--${hero.cards.length}`}>{hero.cards.map((c) => <Card key={c.label + c.say} c={c} />)}</ul>}
    {note && hero.cards.some((c) => c.visual) && <p className="ld-hero__note">{content().ui.screensNote}</p>}
  </section>
);

const Head = ({ title, intro, action }: { title: string; intro?: ReactNode; action?: ReactNode }) => (
  <header className="ld-head rise"><h2>{title}</h2>{intro && <p>{intro}</p>}{action}</header>
);

export const Band = ({ id, title, intro, action, tone = "plain", children }: { id?: string; title?: string; intro?: ReactNode; action?: ReactNode; tone?: "plain" | "ink" | "soft"; children?: ReactNode }) => (
  <section id={id} className={`vx ld-band ld-band--${tone}`}>
    <div className="container">{title && <Head title={title} intro={intro} action={action} />}{children}</div>
  </section>
);

export const LogoStrip = () => (
  <section className="vx lp-logos ld-logos">
    <h2>{content().ui.clients}</h2>
    <div className="lp-marquee">
      {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{clientsFor(getLocale()).map((o) => <li key={o.name}><ClientLogo org={o} quiet={n > 0} /></li>)}</ul>)}
    </div>
  </section>
);

/** What happens today, and what happens instead. */
export const Shift = ({ title, rows }: { title: string; rows: string[][] }) => (
  <Band title={title}>
    <div className="ld-shift">
      <p><span>{content().ui.today}</span><span>{content().ui.withUs}</span></p>
      <ul>{rows.map(([a, b]) => <li key={a} className="rise"><span>{a}</span><i><ArrowIcon /></i><strong>{b}</strong></li>)}</ul>
    </div>
  </Band>
);

export const Big = ({ label, text, more, visual }: { label?: string; text: string; more?: string; visual?: FeatureSpec["visual"] }) => (
  <Band tone="ink">
    <div className={`ld-big${visual ? " has-visual" : ""}`}>
      <div className="rise">{label && <h2>{label}</h2>}<p>{text} {more && <em>{more}</em>}</p></div>
      {visual && <ShotTile v={visual} />}
    </div>
  </Band>
);

/** Numbered steps on a photo or video. */
export const StepsOn = ({ title, intro, items, back }: { title: string; intro?: string; items: { title: string; text: string }[]; back: BackSpec }) => (
  <section className="vx ld-steps">
    <Backdrop back={back} />
    <div className="ld-steps__in">
      <header><h2>{title}</h2>{intro && <p>{intro}</p>}</header>
      <ol>{items.map((s, i) => <li key={s.title} className="rise"><i>{i + 1}</i><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
    </div>
  </section>
);

/** Product logos drifting past. Short lists stand still. */
export const ToolStrip = ({ names }: { names: string[] }) => {
  const tools = names.filter((n) => !/complian|encryption|authentication/i.test(n));
  const known = tools.filter((n) => logos[n]);
  const rest = tools.filter((n) => !logos[n]);
  const t = content().ui.tools;
  return (
    <Band title={t.title} intro={t.intro}>
      <div className="ld-tools">
        {known.length > 6 ? (
          <>
            <div className="lp-marquee">
              {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{(known.length < 9 ? known.concat(known) : known).map((k, i) => <li key={k + i} aria-hidden={i >= known.length || undefined}><Logo name={k} /></li>)}</ul>)}
            </div>
            {rest.length > 0 && <p>{fill(t.also, { list: list(getLocale(), rest) })}</p>}
          </>
        ) : (
          <ul className="still">{known.concat(rest).map((k) => <li key={k}><Logo name={k} /></li>)}</ul>
        )}
      </div>
    </Band>
  );
};

/** Closing section with a short enquiry form, so nobody has to leave the page. */
export const Enquire = ({ title, text, topic, back }: { title: string; text?: string; topic: Topic; back: BackSpec }) => (
  <section id="enquire" className="vx ld-enquire">
    <Backdrop back={back} />
    <div className="ld-enquire__in">
      <div><h2>{title}</h2><p>{text || content().ui.enquire}</p></div>
      <div className="vx-panel"><ContactForm topic={topic} compact /></div>
    </div>
  </section>
);

export const EnquireButton = ({ children = content().ui.discuss, variant = "primary" }: { children?: ReactNode; variant?: "primary" | "inverse" | "soft" | "glass" }) => <Button href="#enquire" variant={variant}>{children}</Button>;

export interface Chapter { big?: string; note?: string; title: string; text: string; href: string; button: string; links?: { title: string; href: string }[]; back: BackSpec; visual: FeatureSpec["visual"] }

/** Full-screen photo panels that slide over each other. */
export const Chapters = ({ items }: { items: Chapter[] }) => (
  <div className="ld-chapters">
    {items.map((c) => (
      <section key={c.title} className="vx ld-chapter">
        <Backdrop back={c.back} />
        <div>
          {c.big && <strong>{c.big}</strong>}
          {c.note && <small>{c.note}</small>}
          <h2><Link href={c.href}>{c.title}</Link></h2>
          <p>{c.text}</p>
          {c.links && <ul>{c.links.map((x) => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}</ul>}
          <Button href={c.href} variant="inverse">{c.button}</Button>
        </div>
        <InView className="ld-chapter__card" hidden><ShotCard v={c.visual} /></InView>
      </section>
    ))}
  </div>
);

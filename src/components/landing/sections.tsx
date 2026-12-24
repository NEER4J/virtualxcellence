import Link from "next/link";
import type { ReactNode } from "react";
import ContactForm from "@/components/site/ContactForm";
import { ArrowIcon } from "@/components/site/Icons";
import { Button, Trail, type Crumb } from "@/components/site/ui";
import { clients } from "@/content/company";
import { logos } from "@/content/logos";
import type { Topic } from "@/content/topics";
import type { Backdrop as BackSpec, FeatureSpec, HeroCard, HeroSpec } from "@/content/landing/types";
import Backdrop from "./Backdrop";
import Tabs from "./Tabs";
import Visual, { Logo } from "./Visual";

const Say = ({ text }: { text: string }) => {
  const [a, b] = text.split("|");
  return <span className="say">{a}{b && <em>{b}</em>}</span>;
};

const Card = ({ c }: { c: HeroCard }) => {
  const inner = (
    <>
      {c.visual && <Visual v={c.visual} bare />}
      {c.big && <strong>{c.big}</strong>}
      {c.say && <Say text={c.say} />}
      <b className="label">{c.label}</b>
    </>
  );
  return <li className={`is-${c.tone}`}>{c.href ? <Link href={c.href}>{inner}</Link> : <div>{inner}</div>}</li>;
};

/** Opening screen of a landing page. */
export const LandingHero = ({ hero, trail, note = "Screens show sample data", home, children }: { hero: HeroSpec; trail?: Crumb[]; note?: string; home?: string; children?: ReactNode }) => (
  <section className={`vx ld-hero ld-hero--${hero.look}${hero.ink ? " is-ink" : ""}${hero.veil ? " is-veil" : ""}`}>
    {hero.back && <Backdrop back={hero.back} eager />}
    <div className="ld-hero__text">
      <Trail items={trail} home={home} />
      <h1>{hero.title}</h1>
      <p>{hero.lead}</p>
      {children && <div className="vx-actions">{children}</div>}
    </div>
    {hero.cards.length > 0 && <ul className={`ld-cards ld-cards--${hero.cards.length}`}>{hero.cards.map((c) => <Card key={c.label + c.say} c={c} />)}</ul>}
    {note && hero.cards.some((c) => c.visual) && <p className="ld-hero__note">{note}</p>}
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
    <h2>Organizations we&apos;ve worked with</h2>
    <div className="lp-marquee">
      {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{clients.map((c) => <li key={c.name}><img src={c.logo} alt={n ? "" : c.name} width={180} height={138} loading="lazy" /></li>)}</ul>)}
    </div>
  </section>
);

/** What happens today, and what happens instead. */
export const Shift = ({ title, rows }: { title: string; rows: string[][] }) => (
  <Band title={title}>
    <div className="ld-shift">
      <p><span>Today</span><span>With us</span></p>
      <ul>{rows.map(([a, b]) => <li key={a} className="rise"><span>{a}</span><i><ArrowIcon /></i><strong>{b}</strong></li>)}</ul>
    </div>
  </Band>
);

/** wide: one large tile per row edge. stack: panels that slide over each other. tabs: list beside one picture. */
export const Features = ({ title, intro, items, layout, back }: { title: string; intro?: ReactNode; items: FeatureSpec[]; layout: "wide" | "even" | "stack" | "tabs"; back: BackSpec }) => (
  <Band title={title} intro={intro}>
    {layout === "tabs" ? (
      <Tabs items={items} back={back} />
    ) : (
      <ul className={`ld-feats ld-feats--${layout}`}>
        {items.map((f) => (
          <li key={f.title} className={layout === "stack" ? undefined : "rise"}>
            <div><h3>{f.title}</h3><p>{f.text}</p>{f.items && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}</div>
            <Visual v={f.visual} />
          </li>
        ))}
      </ul>
    )}
    <p className="ld-sample">Pictures of screens are illustrations with sample data.</p>
  </Band>
);

export const Big = ({ label, text, more, visual }: { label?: string; text: string; more?: string; visual?: FeatureSpec["visual"] }) => (
  <Band tone="ink">
    <div className={`ld-big${visual ? " has-visual" : ""}`}>
      <div className="rise">{label && <h2>{label}</h2>}<p>{text} {more && <em>{more}</em>}</p></div>
      {visual && <Visual v={visual} />}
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

/** Large photo or video with a text card on top of it. */
export const Scene = ({ back, side = "right", children }: { back: BackSpec; side?: "left" | "right"; children: ReactNode }) => (
  <section className={`vx ld-scene ld-scene--${side}`}>
    <Backdrop back={back} />
    <div className="rise">{children}</div>
  </section>
);

/** Product logos drifting past. Short lists stand still. */
export const ToolStrip = ({ names }: { names: string[] }) => {
  const tools = names.filter((n) => !/complian|encryption|authentication/i.test(n));
  const known = tools.filter((n) => logos[n]);
  const rest = tools.filter((n) => !logos[n]);
  return (
    <Band title="Tools we work with" intro="We use what you already have where it does the job.">
      <div className="ld-tools">
        {known.length > 6 ? (
          <>
            <div className="lp-marquee">
              {[0, 1].map((n) => <ul key={n} aria-hidden={n === 1}>{(known.length < 9 ? known.concat(known) : known).map((k, i) => <li key={k + i} aria-hidden={i >= known.length || undefined}><Logo name={k} /></li>)}</ul>)}
            </div>
            {rest.length > 0 && <p>Also {rest.join(", ")}.</p>}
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
      <div><h2>{title}</h2><p>{text || "Tell us what you're trying to fix. We'll say whether we can help, who would lead it and what a sensible first step looks like."}</p></div>
      <div className="vx-panel"><ContactForm topic={topic} compact /></div>
    </div>
  </section>
);

export const EnquireButton = ({ children = "Discuss your project", variant = "primary" }: { children?: ReactNode; variant?: "primary" | "inverse" | "soft" | "glass" }) => <Button href="#enquire" variant={variant}>{children}</Button>;

/** Two lists on a photo: a light card and a dark one. */
export const TwoLists = ({ back, left, right }: { back: BackSpec; left: { title: string; items: string[] }; right: { title: string; items: string[]; note?: string } }) => (
  <section className="vx ld-two">
    <Backdrop back={back} />
    {[left, right].map((c, n) => (
      <div key={c.title} className="rise"><h2>{c.title}</h2><ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>{n === 1 && right.note && <p>{right.note}</p>}</div>
    ))}
  </section>
);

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
        <Visual v={c.visual} />
      </section>
    ))}
  </div>
);

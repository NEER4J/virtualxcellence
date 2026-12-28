import Link from "@/i18n/Link";
import type { ReactNode } from "react";
import JsonLd from "@/components/SEO/JsonLd";
import { clientName } from "@/content";
import { clientsFor, type ClientOrg } from "@/content/company";
import { content, getLocale } from "@/i18n/server";
import { breadcrumbs } from "@/lib/schema";
import { ArrowIcon } from "./Icons";
import Photo from "@/components/site/Photo";

export { Button, type ButtonVariant } from "./Button";

export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="vx-link">
    {children}
  </Link>
);

export const Section = ({
  id,
  title,
  intro,
  action,
  tone = "plain",
  flush,
  children,
}: {
  id?: string;
  title?: string;
  /** Sits to the right of the title. */
  intro?: ReactNode;
  action?: ReactNode;
  tone?: "plain" | "tint" | "dark";
  /** Follows the section above without the usual gap. */
  flush?: boolean;
  children?: ReactNode;
}) => (
  <section id={id} className={`vx vx-section vx-section--${tone}${flush ? " vx-section--flush" : ""}`}>
    <div className="container">
      {title && (
        <header className="vx-section__head">
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
          {action}
        </header>
      )}
      {children}
    </div>
  </section>
);

export interface Crumb { label: string; href: string }

export const Trail = ({ items = [] }: { items?: Crumb[] }) => {
  const { home, breadcrumb } = content().ui;
  return (
  <nav aria-label={breadcrumb}>
    {items.length > 0 && <JsonLd data={breadcrumbs(items, home)} />}
    <ol className="vx-trail">
      <li><Link href="/">{home}</Link></li>
      {items.map((t) => (
        <li key={t.href}><Link href={t.href}>{t.label}</Link></li>
      ))}
    </ol>
  </nav>
  );
};

/**
 * Page header.
 * wide: title and introduction above a full-width photo. split: text beside a photo. plain: text only.
 */
export const PageHero = ({
  title,
  lead,
  trail,
  image,
  focus,
  layout = image ? "wide" : "plain",
  note,
  children,
}: {
  title: string;
  lead?: string;
  trail?: Crumb[];
  image?: string;
  /** CSS object-position, so faces stay in frame. */
  focus?: string;
  layout?: "wide" | "split" | "plain";
  /** Small card on top of the photo. */
  note?: ReactNode;
  children?: ReactNode;
}) => (
  <section className={`vx vx-hero vx-hero--${layout}`}>
    <div className="vx-hero__text">
      <Trail items={trail} />
      <div className="vx-hero__row">
        <h1>{title}</h1>
        {(lead || children) && (
          <div>
            {lead && <p className="vx-lead">{lead}</p>}
            {children && <div className="vx-actions">{children}</div>}
          </div>
        )}
      </div>
    </div>
    {image && (
      <div className="vx-hero__photo">
        <Photo src={image} focus={focus} eager />
        {note && <div className="vx-hero__note">{note}</div>}
      </div>
    )}
  </section>
);

export const CheckList = ({ items }: { items: string[] }) => (
  <ul className="vx-list">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

/** Title and text pairs, set as a ruled list rather than a wall of cards. */
export const DefinitionGrid = ({ items, columns = 3 }: { items: { title: string; text: string }[]; columns?: 2 | 3 | 4 }) => (
  <dl className={`vx-defs vx-defs--${columns}`}>
    {items.map((i) => (
      <div key={i.title}>
        <dt>{i.title}</dt>
        <dd>{i.text}</dd>
      </div>
    ))}
  </dl>
);

export const DataTable = ({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) => (
  <div className="vx-table" tabIndex={0} role="region" aria-label={caption || head.join(", ")}>
    <table>
      {caption && <caption>{caption}</caption>}
      <thead>
        <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} data-label={head[j]}>{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** An organization's logo, or its name when there is no logo. */
export const ClientLogo = ({ org, quiet }: { org: ClientOrg; /** For a repeated copy that screen readers skip. */ quiet?: boolean }) => {
  const name = clientName(content(), org.name);
  return org.logo ? <img src={org.logo} alt={quiet ? "" : name} width={180} height={138} loading="lazy" /> : <b>{name}</b>;
};

export const LogoGrid = ({ items = clientsFor(getLocale()) }: { items?: ClientOrg[] }) => <ul className="vx-logos">{items.map((o) => <li key={o.name}><ClientLogo org={o} /></li>)}</ul>;

export interface FlowStage {
  title: string;
  items: string[];
  /** Marks the step where a person decides. */
  human?: boolean;
}

/** Architecture diagram in plain HTML, so it reflows on phones and reads well aloud. */
export const Flow = ({ stages, boundary, foundation, caption }: { stages: FlowStage[]; boundary: string; foundation?: string[]; caption: string }) => (
  <figure className="vx-flow">
    <div className="vx-flow__frame">
      <span className="vx-flow__label">{boundary}</span>
      <ol className="vx-flow__stages">
        {stages.map((s) => (
          <li key={s.title} className={s.human ? "is-human" : undefined}>
            <strong>{s.title}</strong>
            <ul>
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {foundation && (
        <ul className="vx-flow__base">
          {foundation.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
);

/** Visible only in development: marks a fact the company still has to supply. */
export const ContentNeeded = ({ title, items }: { title: string; items: string[] }) => {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <aside className="vx vx-needed">
      <div className="container">
        <strong>Content needed: {title}</strong>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <small>This note appears only in development. Add the content in src/content.</small>
      </div>
    </aside>
  );
};

import Link from "@/i18n/Link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./Icons";
import Photo from "@/components/site/Photo";
import JsonLd from "@/components/SEO/JsonLd";
import { faqPage } from "@/lib/schema";

export interface Photo { src: string; focus?: string }

const Img = ({ photo, eager }: { photo: Photo; eager?: boolean }) => (
  <Photo src={photo.src} focus={photo.focus} eager={eager} sizes="(max-width: 991px) 100vw, 50vw" />
);

/** Heading on the left, content on the right. The heading stays in view while the content scrolls. */
export const Aside = ({ title, intro, action, children }: { title: string; intro?: ReactNode; action?: ReactNode; children: ReactNode }) => (
  <div className="vx-aside">
    <div className="vx-aside__head">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
      {action}
    </div>
    <div>{children}</div>
  </div>
);

/** Short statements in larger type, one per line. */
export const Points = ({ items }: { items: string[] }) => (
  <ul className="vx-points">
    {items.map((i) => <li key={i}>{i}</li>)}
  </ul>
);

/** One idea in large type. The second sentence is quieter. */
export const Statement = ({ label, text, more }: { label?: string; text: string; more?: string }) => (
  <section className="vx vx-section">
    <div className="container vx-statement">
      {label && <h2>{label}</h2>}
      <p>{text} {more && <em>{more}</em>}</p>
    </div>
  </section>
);

/** Photo beside a few short pieces of text. */
export const Duo = ({ photo, caption, children, flip }: { photo: Photo; caption?: string; children: ReactNode; flip?: boolean }) => (
  <div className={`vx-duo${flip ? " is-flipped" : ""}`}>
    <figure className="vx-duo__photo">
      <Img photo={photo} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
    <div className="vx-duo__text">{children}</div>
  </div>
);

/** Two lists side by side, one light and one black. */
export const Pair = ({ left, right }: { left: { title: string; items: string[]; note?: string }; right: { title: string; items: string[]; note?: string } }) => (
  <div className="vx-pair">
    {[left, right].map((c) => (
      <div key={c.title}>
        <h2>{c.title}</h2>
        <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
        {c.note && <p>{c.note}</p>}
      </div>
    ))}
  </div>
);

export const Faq = ({ items }: { items: { question: string; answer: string }[] }) => (
  <div className="vx-faq">
    <JsonLd data={faqPage(items)} />
    {items.map((f, i) => (
      <details key={f.question} open={i === 0}>
        <summary>{f.question}</summary>
        <p>{f.answer}</p>
      </details>
    ))}
  </div>
);

export interface PhotoLink { title: string; href: string; text?: string; tag?: string; photo: Photo }

/** Photo cards that link to other pages. */
export const PhotoLinks = ({ items, columns = 3 }: { items: PhotoLink[]; columns?: 2 | 3 | 4 | 5 }) => (
  <ul className={`vx-cards vx-cards--${columns}`}>
    {items.map((i) => (
      <li key={i.href}>
        <Link href={i.href}>
          <Img photo={i.photo} />
          {i.tag && <span className="tag">{i.tag}</span>}
          <span className="go"><ArrowIcon /></span>
          <div>
            <h3>{i.title}</h3>
            {i.text && <p>{i.text}</p>}
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

"use client";
import { useState } from "react";
import Link from "@/i18n/Link";
import { Button } from "@/components/site/Button";
import { solutionPhotos } from "@/content/media";
import type { Solution } from "@/content/en/solutions";
import { useUi } from "@/i18n/client";
import Photo from "@/components/site/Photo";

/** Four photo panels. The active one widens to show its services. */
const SolutionPanels = ({ items }: { items: Solution[] }) => {
  const ui = useUi();
  const [active, setActive] = useState(items[0].slug);
  return (
    <div className="lp-panels">
      {items.map((s) => {
        const open = s.slug === active;
        return (
          <article key={s.slug} className={open ? "is-open" : ""} onMouseEnter={() => setActive(s.slug)}>
            <Photo src={solutionPhotos[s.slug]} sizes="(max-width: 991px) 100vw, 50vw" />
            <h3>
              <button type="button" aria-expanded={open} aria-controls={`panel-${s.slug}`} onClick={() => setActive(s.slug)} onFocus={() => setActive(s.slug)}>
                {s.short}
              </button>
            </h3>
            <div id={`panel-${s.slug}`} className="lp-panels__more">
              <p>{s.summary}</p>
              <ul>
                {s.services.map((x) => <li key={x.href}><Link href={x.href}>{x.title}</Link></li>)}
              </ul>
              <Button href={`/solutions/${s.slug}`} variant="inverse">{ui.seeHow}</Button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default SolutionPanels;

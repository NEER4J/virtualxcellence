"use client";
import { useState } from "react";
import { Button } from "@/components/site/Button";
import type { Industry } from "@/content/en/industries";
import { industryPhotos } from "@/content/media";
import { fill } from "@/i18n/text";
import Photo from "@/components/site/Photo";

/** Six tall photo strips. The active one widens to show where it leads. */
const IndustryPanels = ({ items, more }: { items: Pick<Industry, "slug" | "title" | "summary">[]; /** "Explore {name}" */ more: string }) => {
  const [active, setActive] = useState(items[1].slug);
  return (
    <div className="lp-panels ld-strips">
      {items.map((i) => {
        const open = i.slug === active;
        return (
          <article key={i.slug} className={open ? "is-open" : ""} onMouseEnter={() => setActive(i.slug)}>
            <Photo src={industryPhotos[i.slug].main.src} focus={industryPhotos[i.slug].main.focus} eager={i === items[1]} sizes="(max-width: 991px) 100vw, 45vw" />
            <h2><button type="button" aria-expanded={open} aria-controls={`strip-${i.slug}`} onClick={() => setActive(i.slug)} onFocus={() => setActive(i.slug)}>{i.title}</button></h2>
            <div id={`strip-${i.slug}`} className="lp-panels__more">
              <p>{i.summary}</p>
              <Button href={`/industries/${i.slug}`} variant="inverse">{fill(more, { name: i.title })}</Button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default IndustryPanels;

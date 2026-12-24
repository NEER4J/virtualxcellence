"use client";
import { useState } from "react";
import { Button } from "@/components/site/ui";
import { industries } from "@/content/industries";
import { industryPhotos } from "@/content/media";

/** Six tall photo strips. The active one widens to show where it leads. */
const IndustryPanels = () => {
  const [active, setActive] = useState(industries[1].slug);
  return (
    <div className="lp-panels ld-strips">
      {industries.map((i) => {
        const open = i.slug === active;
        return (
          <article key={i.slug} className={open ? "is-open" : ""} onMouseEnter={() => setActive(i.slug)}>
            <img src={industryPhotos[i.slug].main.src} alt="" style={{ objectPosition: industryPhotos[i.slug].main.focus }} />
            <h2><button type="button" aria-expanded={open} aria-controls={`strip-${i.slug}`} onClick={() => setActive(i.slug)} onFocus={() => setActive(i.slug)}>{i.title}</button></h2>
            <div id={`strip-${i.slug}`} className="lp-panels__more">
              <p>{i.summary}</p>
              <Button href={`/industries/${i.slug}`} variant="inverse">{`Explore ${i.title}`}</Button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default IndustryPanels;

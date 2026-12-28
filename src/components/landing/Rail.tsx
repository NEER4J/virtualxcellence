"use client";
import { useEffect, useRef, useState } from "react";
import { useUi } from "@/i18n/client";
import type { FeatureSpec } from "@/content/landing/types";
import ShotTile from "@/components/mock/ShotTile";

const Chevron = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>
);

/** Tall cards that slide sideways and run off the edge of the screen. */
const Rail = ({ title, intro, items }: { title: string; intro?: string; items: FeatureSpec[] }) => {
  const ui = useUi();
  const rail = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const read = () => {
      // Right to left, browsers count the scroll position down from zero.
      const x = Math.abs(el.scrollLeft);
      setAt(x / Math.max(1, el.scrollWidth - el.clientWidth));
      setEnd(x + el.clientWidth >= el.scrollWidth - 8);
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      el.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const move = (dir: number) => {
    const el = rail.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16) * (document.dir === "rtl" ? -1 : 1), behavior: "smooth" });
  };

  return (
    <section className="vx rl">
      <header>
        <div><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
        <div className="rl__nav">
          <span><b style={{ width: `${20 + at * 80}%` }} /></span>
          <button type="button" aria-label={ui.previous} disabled={at < 0.01} onClick={() => move(-1)}><Chevron back /></button>
          <button type="button" aria-label={ui.next} disabled={end} onClick={() => move(1)}><Chevron /></button>
        </div>
      </header>
      <ul ref={rail} tabIndex={0} aria-label={title}>
        {items.map((f) => (
          <li key={f.title}>
            <ShotTile v={f.visual} />
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            {f.items && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Rail;

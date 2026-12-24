"use client";
import { useEffect, useRef, useState } from "react";
import type { Backdrop } from "@/content/landing/types";
import Photo from "@/components/site/Photo";

/** One tall photo per step, or per item when `plain` (no numbers). The open one widens and tells its part of the story. */
const StepStrips = ({ items, photos, plain }: { items: { title: string; text: string }[]; photos: Backdrop[]; plain?: boolean }) => {
  const [on, setOn] = useState(0);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLOListElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.5 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  // Walks through the steps once, then stops.
  useEffect(() => {
    if (!live || touched || on === items.length - 1) return;
    const t = setTimeout(() => setOn((n) => n + 1), 2800);
    return () => clearTimeout(t);
  }, [live, touched, on, items.length]);

  const open = (i: number) => { setTouched(true); setOn(i); };
  return (
    <ol className={`sts${plain ? " is-plain" : ""}`} ref={box}>
      {items.map((s, i) => {
        const p = photos[i % photos.length];
        return (
          <li key={s.title} className={i === on ? "is-on" : undefined} onMouseEnter={() => open(i)}>
            <Photo src={p.src} focus={p.focus} sizes="(max-width: 991px) 100vw, 50vw" />
            <button type="button" aria-expanded={i === on} onClick={() => open(i)} onFocus={() => open(i)}>{!plain && <i>{i + 1}</i>}<span>{s.title}</span></button>
            <p>{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
};

export default StepStrips;

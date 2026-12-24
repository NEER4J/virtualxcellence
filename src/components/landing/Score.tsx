"use client";
import { useEffect, useRef, useState } from "react";
import type { ScoreSpec } from "@/content/landing/types";

/** Counts from the old value to the new one. */
const Count = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const [n, setN] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    const a = from.current, start = performance.now();
    let frame = 0;
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 900), e = 1 - Math.pow(1 - t, 3);
      const v = a + (value - a) * e;
      from.current = v;
      setN(v);
      if (t < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  const digits = Number.isInteger(value) ? 0 : 1;
  return <>{prefix}{n.toFixed(digits)}{suffix}</>;
};

/** A results board. The switch moves every figure from the first day to the end of a pilot. */
const Score = ({ items }: { items: ScoreSpec[] }) => {
  const box = useRef<HTMLDivElement>(null);
  const [after, setAfter] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    let t: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      t = setTimeout(() => setAfter(true), 1200);
    }, { threshold: 0.5 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <div className="brd" ref={box}>
      <header>
        <h2>How results are measured</h2>
        <div className="swt is-dark" role="group" aria-label="Show figures for">
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>First day</button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>End of pilot</button>
        </div>
      </header>
      <ul>
        {items.map((s) => {
          const v = after ? s.after : s.before, max = Math.max(s.before, s.after);
          return (
            <li key={s.label}>
              <p>{s.label}</p>
              <strong><Count value={v} prefix={s.prefix} suffix={s.suffix} /></strong>
              <div aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} className={i < Math.round((v / max) * 24) ? "is-on" : undefined} style={{ transitionDelay: `${i * 18}ms` }} />)}</div>
            </li>
          );
        })}
      </ul>
      <p className="ld-sample">Example figures. We agree your own starting figures with you before work begins.</p>
    </div>
  );
};

export default Score;

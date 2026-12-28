"use client";
import { useEffect, useRef, useState } from "react";
import { useUi } from "@/i18n/client";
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
  const digits = Number.isInteger(value) ? 0 : prefix === "$" ? 2 : 1;
  return <>{prefix}{n.toFixed(digits)}{suffix}</>;
};

/** How a figure moved over twelve weeks. The path is an example, between two example figures. */
const Course = ({ from, to, after, weeks }: { from: number; to: number; after: boolean; weeks: string[] }) => {
  const hi = Math.max(from, to) * 1.08, lo = Math.min(from, to) * 0.6;
  const steps = [0, 0.02, 0.09, 0.2, 0.36, 0.5, 0.68, 0.8, 0.9, 0.95, 0.98, 1];
  const y = (v: number) => 100 - ((v - lo) / (hi - lo)) * 100;
  const line = steps.map((t, i) => `${((i / 11) * 100).toFixed(1)},${y(from + (to - from) * t).toFixed(1)}`).join(" ");
  return (
    <div className={`brd__course${after ? " is-after" : ""}`} aria-hidden="true">
      <div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points={`0,100 ${line} 100,100`} /><polyline points={line} /></svg>
        <i style={{ insetInlineStart: after ? "100%" : "0%", top: `${y(after ? to : from)}%` }} />
      </div>
      <p><span>{weeks[0]}</span><span>{weeks[1]}</span></p>
    </div>
  );
};

/** A results board. The switch moves every figure from the first day to the end of a pilot. */
const Score = ({ items }: { items: ScoreSpec[] }) => {
  const t = useUi().board;
  const box = useRef<HTMLDivElement>(null);
  const [after, setAfter] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    let timer: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      timer = setTimeout(() => setAfter(true), 1200);
    }, { threshold: 0.5 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <div className="brd" ref={box}>
      <header>
        <h2>{t.title}</h2>
        <div className="swt is-dark" role="group" aria-label={t.show}>
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>{t.first}</button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>{t.end}</button>
        </div>
      </header>
      <ul>
        {items.map((s) => {
          const v = after ? s.after : s.before;
          return (
            <li key={s.label}>
              <p>{s.label}</p>
              <strong><Count value={v} prefix={s.prefix} suffix={s.suffix} /></strong>
              <Course from={s.before} to={s.after} after={after} weeks={t.weeks} />
            </li>
          );
        })}
      </ul>
      <p className="ld-sample">{t.note}</p>
    </div>
  );
};

export default Score;

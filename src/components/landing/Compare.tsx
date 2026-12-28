"use client";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/mock/kit";
import { useUi } from "@/i18n/client";
import { Scene } from "@/components/mock/Shots";
import Photo from "@/components/site/Photo";
import type { Backdrop } from "@/content/landing/types";
import type { SceneName } from "@/content/scenes";

/** Drag the handle: loose notes on the left, the same work in order on the right. */
export const CompareSlider = ({ rows, bg }: { rows: string[][]; bg: SceneName }) => {
  const ui = useUi();
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);

  // Moves once when it first appears, so people see that it can be dragged.
  // On a phone the halves are too narrow to read, so it starts on "Today" and ends on "With us".
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const small = el.clientWidth < 720;
    if (small) setX(94);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, wait: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      wait = setTimeout(() => {
        const start = performance.now();
        const run = (now: number) => {
          const t = Math.min(1, (now - start) / 2200);
          setX(small ? 50 + 44 * Math.cos(t * Math.PI) : 50 + Math.sin(t * Math.PI * 2) * 20 * (1 - t * 0.4));
          if (t < 1) frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
      }, small ? 1600 : 0);
    }, { threshold: 0.5 });
    seen.observe(el);
    const stop = () => { seen.disconnect(); clearTimeout(wait); cancelAnimationFrame(frame); };
    el.addEventListener("pointerdown", stop, { once: true });
    el.addEventListener("keydown", stop, { once: true });
    return () => { stop(); el.removeEventListener("pointerdown", stop); el.removeEventListener("keydown", stop); };
  }, []);

  return (
    <>
      <div className="cmp" ref={box} style={{ "--x": `${x}%` } as React.CSSProperties}>
        <div className="cmp__side" aria-hidden="true">
          <Scene bg="stone" />
          <ul className="cmp__notes">{rows.map(([a]) => <li key={a}>{a}</li>)}</ul>
        </div>
        <div className="cmp__side is-after" aria-hidden="true">
          <Scene bg={bg} />
          <ul className="cmp__card">{rows.map(([, b]) => <li key={b}><i><Icon n="check" /></i>{b}</li>)}</ul>
        </div>
        <span className="cmp__tag">{ui.today}</span>
        <span className="cmp__tag is-right">{ui.withUs}</span>
        <b className="cmp__line" />
        <input type="range" min={6} max={94} value={x} onChange={(e) => setX(+e.target.value)} aria-label={ui.slider.label} />
      </div>
      <dl className="sr-only">{rows.map(([a, b]) => <div key={a}><dt>{ui.today}: {a}</dt><dd>{ui.withUs}: {b}</dd></div>)}</dl>
    </>
  );
};

const signs: IconName[] = ["clock", "alert", "refresh", "users", "file"];

/** A switch that turns every card over: the problem in front, a photo and the answer behind. */
export const FlipCards = ({ rows, photos }: { rows: string[][]; photos: Backdrop[] }) => {
  const ui = useUi();
  const box = useRef<HTMLDivElement>(null);
  const [after, setAfter] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    let t: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      t = setTimeout(() => setAfter(true), 1300);
    }, { threshold: 0.55 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <div className={`flp${after ? " is-after" : ""}`} ref={box}>
      <div className="swt" role="group" aria-label={ui.compare}>
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>{ui.today}</button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>{ui.withUs}</button>
      </div>
      <ul className={`flp__grid is-${rows.length}`}>
        {rows.map(([a, b], i) => {
          const photo = photos[i % photos.length];
          return (
            <li key={a} style={{ "--i": i } as React.CSSProperties}>
              <div className="flp__a" aria-hidden={after}><i><Icon n={signs[i % signs.length]} /></i><p>{a}</p></div>
              <div className="flp__b" aria-hidden={!after}><Photo src={photo.src} focus={photo.focus} sizes="(max-width: 991px) 100vw, 50vw" /><i><Icon n="check" /></i><p>{b}</p></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

/** Notes from a first meeting: what's in the way, and what people want in its place. */
export const Untangle = ({ problems, goals }: { problems: string[]; goals: string[] }) => {
  const ui = useUi();
  const box = useRef<HTMLDivElement>(null);
  const [tidy, setTidy] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    let t: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      t = setTimeout(() => setTidy(true), 900);
    }, { threshold: 0.35 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <div className={`unt${tidy ? " is-tidy" : ""}`} ref={box}>
      <Scene bg="haze" />
      <section><h3>{ui.problems.now}</h3><ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul></section>
      <section className="is-goal"><h3>{ui.problems.goal}</h3><ul>{goals.map((g, i) => <li key={g} style={{ "--i": i } as React.CSSProperties}><i><Icon n="check" /></i>{g}</li>)}</ul></section>
    </div>
  );
};

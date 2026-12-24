"use client";
import { useEffect, useRef, useState } from "react";

const spots = [["5%", "11%", "-5deg"], ["33%", "7%", "3deg"], ["9%", "42%", "4deg"], ["36%", "39%", "-3deg"], ["16%", "71%", "-2deg"]];

/** Drag the handle: a messy desk on the left, the same work in order on the right. */
export const CompareSlider = ({ rows, app }: { rows: string[][]; app: string }) => {
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(48);

  // A short nudge when it first appears, so people see that it moves.
  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const run = (now: number) => {
        const t = Math.min(1, (now - start) / 2200);
        setX(48 + Math.sin(t * Math.PI * 2) * 26 * (1 - t * 0.4));
        if (t < 1) frame = requestAnimationFrame(run);
      };
      frame = requestAnimationFrame(run);
    }, { threshold: 0.5 });
    seen.observe(box.current);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <>
      <div className="cmp" ref={box} style={{ "--x": `${x}%` } as React.CSSProperties}>
        <div className="cmp__mess" aria-hidden="true">
          <div className="sheet">{Array.from({ length: 63 }, (_, i) => <i key={i} className={i % 11 === 3 ? "is-bad" : i % 5 === 1 ? "is-on" : undefined} />)}</div>
          <div className="mail"><b>RE: RE: FW: which version?</b><i /><i /><i /></div>
          <div className="mail is-2"><b>47 unread</b><i /><i /></div>
          {rows.map(([a], i) => <p key={a} style={{ left: spots[i][0], top: spots[i][1], rotate: spots[i][2] }}>{a}</p>)}
        </div>
        <div className="cmp__clean" aria-hidden="true">
          <strong>One tidy desk</strong>
          <div>
            <span>{app}</span>
            <ul>{rows.map(([, b]) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
        <span className="cmp__tag">Today</span>
        <span className="cmp__tag is-right">With us</span>
        <b className="cmp__line" />
        <input type="range" min={6} max={94} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Drag to compare today with working with us" />
      </div>
      <dl className="sr-only">{rows.map(([a, b]) => <div key={a}><dt>Today: {a}</dt><dd>With us: {b}</dd></div>)}</dl>
    </>
  );
};

/** A switch that turns every card over. */
export const FlipCards = ({ rows }: { rows: string[][] }) => {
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
      <div className="swt" role="group" aria-label="Compare">
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>Today</button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>With us</button>
      </div>
      <ul className={`flp__grid is-${rows.length}`}>
        {rows.map(([a, b], i) => (
          <li key={a} style={{ "--i": i } as React.CSSProperties}>
            <div aria-hidden={after}><i /><p>{a}</p></div>
            <div aria-hidden={!after}><i /><p>{b}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Problems start as a heap of notes and fall into line next to what people want instead. */
export const Untangle = ({ problems, goals }: { problems: string[]; goals: string[] }) => {
  const box = useRef<HTMLDivElement>(null);
  const [tidy, setTidy] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    let t: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      t = setTimeout(() => setTidy(true), 1500);
    }, { threshold: 0.5 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <div className={`unt${tidy ? " is-tidy" : ""}`} ref={box}>
      <div className="swt" role="group" aria-label="Show">
        <button type="button" aria-pressed={!tidy} onClick={() => setTidy(false)}>The tangle</button>
        <button type="button" aria-pressed={tidy} onClick={() => setTidy(true)}>The goal</button>
      </div>
      <div className="unt__field">
        <ul className="unt__from">{problems.map((p, i) => <li key={p} style={{ "--i": i } as React.CSSProperties}>{p}</li>)}</ul>
        <ul className="unt__to">{goals.map((g, i) => <li key={g} style={{ "--i": i } as React.CSSProperties}><i /><span>{g}</span></li>)}</ul>
      </div>
    </div>
  );
};

"use client";
import { useEffect, useRef, useState } from "react";
import { Chip, Face, Icon, type IconName } from "@/components/mock/kit";
import Photo from "@/components/site/Photo";
import type { Backdrop } from "@/content/landing/types";

const spots = [["4%", "9%", "-3deg"], ["30%", "40%", "2.5deg"], ["5%", "46%", "2deg"], ["31%", "5%", "-2deg"], ["17%", "71%", "-1.5deg"]];
const sheet = [["Order", "Customer", "Qty", "Total"], ["9118", "Halden Grp", "12", "4,260"], ["9118", "Halden Group", "12", "4,206"], ["9121", "Birch & Co", "8", "#REF!"], ["9124", "?", "15", "2,340"], ["9130", "Orchard", "", "940"], ["9131", "Fenwick", "30", "#REF!"], ["9131", "Fenwick Ltd", "30", "2,790"], ["9140", "Vega Foods", "6", "ask Tom"]];
const mail = [["Tom Becker", "RE: RE: FW: which version is right?", "08:52"], ["Mia Novak", "Please don't edit the sheet today", "08:47"], ["Accounts", "Still waiting for the May figures", "Mon"], ["Tom Becker", "Ignore my last email", "Mon"]];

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
        <div className="cmp__mess mk" aria-hidden="true">
          <div className="cmp__win is-sheet">
            <p><Icon n="grid" /><b>orders_FINAL_v7 (2).xlsx</b><span>Read only</span></p>
            <table><thead><tr><td />{["A", "B", "C", "D"].map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{sheet.map((r, i) => <tr key={i}><th>{i + 1}</th>{r.map((c, j) => <td key={j} className={/#REF|\?|ask/.test(c) ? "is-bad" : i === 2 || i === 7 ? "is-odd" : undefined}>{c}</td>)}</tr>)}</tbody></table>
          </div>
          <div className="cmp__win is-mail">
            <p><Icon n="mail" /><b>Inbox</b><span>47 unread</span></p>
            <ul>{mail.map(([a, b, c]) => <li key={b}><Face name={a} /><span className="mk-two"><b>{a}</b><small>{b}</small></span><em>{c}</em></li>)}</ul>
          </div>
          {rows.map(([a], i) => <div key={a} className="cmp__note" style={{ left: spots[i][0], top: spots[i][1], rotate: spots[i][2] }}><i><Icon n="alert" /></i>{a}</div>)}
        </div>
        <div className="cmp__clean mk" aria-hidden="true">
          <div className="mk-panel">
            <div className="mk-head"><i className="mk-tile"><Icon n="check" /></i><span className="mk-two"><b>{app}</b><small>The same work, in one place</small></span><Chip x="+In order" /></div>
            <ul>{rows.map(([, b]) => <li key={b}><i className="mk-tick"><Icon n="check" /></i><span>{b}</span></li>)}</ul>
            <div className="mk-foot"><span>One version, updated for everyone</span><Face name="Dana Cole" /><Face name="Leo Park" /><Face name="Mia Novak" /></div>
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

const signs: IconName[] = ["clock", "alert", "refresh", "users", "file"];

/** A switch that turns every card over: the problem in front, a photo and the answer behind. */
export const FlipCards = ({ rows, photos }: { rows: string[][]; photos: Backdrop[] }) => {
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
        {rows.map(([a, b], i) => {
          const photo = photos[i % photos.length];
          return (
            <li key={a} style={{ "--i": i } as React.CSSProperties}>
              <div className="flp__a" aria-hidden={after}><i><Icon n={signs[i % signs.length]} /></i><p>{a}</p><span>Today</span></div>
              <div className="flp__b" aria-hidden={!after}><Photo src={photo.src} focus={photo.focus} sizes="(max-width: 991px) 100vw, 50vw" /><i><Icon n="check" /></i><p>{b}</p><span>With us</span></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

/** Notes from a first meeting: what's in the way, and what people want in its place. */
export const Untangle = ({ problems, goals, back }: { problems: string[]; goals: string[]; back: Backdrop }) => {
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
    <div className={`unt mk${tidy ? " is-tidy" : ""}`} ref={box}>
      <Photo src={back.src} focus={back.focus} />
      <div className="mk-panel">
        <div className="mk-head"><i className="mk-tile"><Icon n="users" /></i><span className="mk-two"><b>First meeting</b><small>Notes everyone can see</small></span><span className="unt__faces" aria-hidden="true"><Face name="Priya Nair" /><Face name="Omar Haddad" /><Face name="Dana Cole" /><Face name="Leo Park" /></span></div>
        <div className="unt__cols">
          <section>
            <h3><i><Icon n="alert" /></i>What&apos;s in the way<em>{problems.length}</em></h3>
            <ul>{problems.map((p, i) => <li key={p} style={{ "--i": i } as React.CSSProperties}><i>{i + 1}</i><span>{p}</span></li>)}</ul>
          </section>
          <section className="is-goal">
            <h3><i><Icon n="target" /></i>What you want instead<em>{goals.length}</em></h3>
            <ul>{goals.map((g, i) => <li key={g} style={{ "--i": i } as React.CSSProperties}><i className="mk-tick"><Icon n="check" /></i><span>{g}</span></li>)}</ul>
          </section>
        </div>
        <div className="mk-foot"><Icon n="flag" /><span>Next: pick one goal and write down how you&apos;ll measure it</span></div>
      </div>
    </div>
  );
};

"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Logo } from "../Visual";
import { trySpecs, type TrySpec } from "./specs";

type Of<K extends TrySpec["kind"]> = Extract<TrySpec, { kind: K }>;

const Calc = ({ s }: { s: Of<"calc"> }) => {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(s.fields.map((f) => [f.k, f.v])));
  const out = s.run(v);
  return (
    <>
      <div className="try__in">
        {s.fields.map((f) => (
          <label key={f.k} className="rng" style={{ "--p": `${((v[f.k] - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}>
            <span>{f.label}<output>{f.show(v[f.k])}</output></span>
            <input type="range" min={f.min} max={f.max} step={f.step} value={v[f.k]} onChange={(e) => setV({ ...v, [f.k]: +e.target.value })} />
          </label>
        ))}
      </div>
      <div className="try__out" aria-live="polite">
        <strong>{out.big}</strong>
        <p>{out.line}</p>
        {out.bars && <ul className="try__bars">{out.bars.map(([a, w, n]) => <li key={a}><span>{a}<b>{n}</b></span><i style={{ width: `${Math.max(2, w)}%` }} /></li>)}</ul>}
        {out.curve && (
          <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={`0,110 ${out.curve.map((y, i) => `${i * 25},${105 - y}`).join(" ")} 300,110`} />
            <polyline points={out.curve.map((y, i) => `${i * 25},${105 - y}`).join(" ")} />
            {out.mark !== undefined && <line x1={out.mark * 300} x2={out.mark * 300} y1="0" y2="110" />}
          </svg>
        )}
        <small>{out.note}</small>
      </div>
    </>
  );
};

const Check = ({ s }: { s: Of<"check"> }) => {
  const [on, setOn] = useState<boolean[]>(() => s.ask.map((_, i) => i % 3 === 0));
  const n = on.filter(Boolean).length, first = on.indexOf(false);
  return (
    <>
      <ul className="try__in try__asks">
        {s.ask.map(([q], i) => (
          <li key={q}><label><input type="checkbox" role="switch" checked={on[i]} onChange={() => setOn(on.map((x, j) => (j === i ? !x : x)))} /><span>{q}</span></label></li>
        ))}
      </ul>
      <div className="try__out" aria-live="polite">
        <svg className="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="is-on" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${(n / s.ask.length) * 100} 100`} /></svg>
        <strong>{n} of {s.ask.length}</strong>
        <p>{s.unit}</p>
        <div className="try__next"><span>{first < 0 ? "All covered" : "Start here"}</span><p>{first < 0 ? s.done : s.ask[first][1]}</p></div>
      </div>
    </>
  );
};

const Sim = ({ s }: { s: Of<"sim"> }) => {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(s.picks.map((p) => [p.k, 0])));
  const [run, setRun] = useState(0);
  const out = s.run(v), key = JSON.stringify(v) + run;
  return (
    <>
      <div className="try__in">
        {s.picks.map((p) => (
          <fieldset key={p.k}>
            <legend>{p.label}</legend>
            <div>{p.options.map((o, i) => <button key={o} type="button" aria-pressed={v[p.k] === i} onClick={() => setV({ ...v, [p.k]: i })}>{o}</button>)}</div>
          </fieldset>
        ))}
        <button type="button" className="vx-btn vx-btn--primary" onClick={() => setRun(run + 1)}>Run it again</button>
      </div>
      <div className={`try__out is-${out.tone}`} aria-live="polite" key={key}>
        <ol className="try__log">{out.log.map(([t, x], i) => <li key={t + x} style={{ animationDelay: `${i * 0.45}s` }}><time>{t}</time><span>{x}</span></li>)}</ol>
        <p className="try__verdict" style={{ animationDelay: `${out.log.length * 0.45}s` }}>{out.verdict}</p>
      </div>
    </>
  );
};

const Rank = ({ s }: { s: Of<"rank"> }) => {
  const [w, setW] = useState<number[]>(() => s.weights.map((_, i) => [6, 8, 4, 5][i] ?? 5));
  const total = w.reduce((a, b) => a + b, 0) || 1;
  const scored = useMemo(() => s.options.map((o) => ({ ...o, v: o.scores.reduce((a, x, i) => a + x * w[i], 0) / total })), [s, w, total]);
  const order = scored.slice().sort((a, b) => b.v - a.v).map((o) => o.name);
  return (
    <>
      <div className="try__in">
        {s.weights.map((l, i) => (
          <label key={l} className="rng" style={{ "--p": `${w[i] * 10}%` } as React.CSSProperties}>
            <span>{l}<output>{w[i] < 3 ? "Not much" : w[i] < 7 ? "Quite a bit" : "A lot"}</output></span>
            <input type="range" min={0} max={10} value={w[i]} onChange={(e) => setW(w.map((x, j) => (j === i ? +e.target.value : x)))} />
          </label>
        ))}
      </div>
      <div className="try__out" aria-live="polite">
        <ul className="try__rank" style={{ height: scored.length * 92 - 12 }}>
          {scored.map((o) => {
            const at = order.indexOf(o.name);
            return <li key={o.name} className={at === 0 ? "is-top" : undefined} style={{ transform: `translateY(${at * 92}px)` }}><i>{at + 1}</i><div><b>{o.name}</b><span>{o.text}</span></div><em>{(o.v * 10).toFixed(0)}</em></li>;
          })}
        </ul>
        <small>Example scores. With you, we&apos;d replace them with evidence from your own systems.</small>
      </div>
    </>
  );
};

const Toggles = ({ all, on, set, max }: { all: string[]; on: string[]; set: (v: string[]) => void; max: number }) => (
  <div className="try__in try__chips">
    {all.map((c) => {
      const at = on.indexOf(c);
      return <button key={c} type="button" aria-pressed={at >= 0} disabled={at < 0 && on.length >= max} onClick={() => set(at >= 0 ? on.filter((x) => x !== c) : on.concat(c))}>{c}</button>;
    })}
  </div>
);

const Hub = ({ s }: { s: Of<"hub"> }) => {
  const [on, setOn] = useState(s.start);
  const [hub, setHub] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHub(true), 2600); return () => clearTimeout(t); }, []);
  const at = on.map((_, i) => { const r = (i / on.length) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(r) * 38, 50 + Math.sin(r) * 39]; });
  const pairs = at.flatMap((a, i) => at.slice(i + 1).map((b) => [a, b]));
  return (
    <>
      <div className="try__in"><Toggles all={s.choices} on={on} set={setOn} max={8} />
        <div className="swt" role="group" aria-label="How they connect"><button type="button" aria-pressed={!hub} onClick={() => setHub(false)}>Each to each</button><button type="button" aria-pressed={hub} onClick={() => setHub(true)}>One hub</button></div>
      </div>
      <div className={`try__out try__hub${hub ? " is-hub" : ""}`}>
        <div aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <g>{pairs.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}</g>
            <g>{at.map((a, i) => <line key={i} x1="50" y1="50" x2={a[0]} y2={a[1]} />)}</g>
          </svg>
          <b>Hub</b>
          {on.map((n, i) => <span key={n} style={{ left: `${at[i][0]}%`, top: `${at[i][1]}%` }}><Logo name={n} /></span>)}
        </div>
        <p aria-live="polite"><strong>{hub ? on.length : pairs.length}</strong> {hub ? "connections to look after" : "separate connections to build and look after"}</p>
      </div>
    </>
  );
};

const Plan = ({ s }: { s: Of<"plan"> }) => {
  const [on, setOn] = useState(s.start);
  return (
    <>
      <Toggles all={s.choices} on={on} set={setOn} max={s.size * s.groups.length} />
      <div className="try__out try__plan" aria-live="polite">
        {s.groups.map((g, n) => {
          const mine = on.slice(n * s.size, (n + 1) * s.size);
          return <div key={g}><b>{g}</b><ul>{mine.map((x) => <li key={x}>{x}</li>)}{!mine.length && <li className="is-empty">Tap to add</li>}</ul></div>;
        })}
      </div>
    </>
  );
};

/** The interactive tool of a landing page. */
const Try = ({ id, children }: { id: string; children?: ReactNode }) => {
  const s = trySpecs[id];
  if (!s) return null;
  return (
    <section className={`vx try try--${s.kind}`} id="try">
      <div className="try__card">
        <header><h2>{s.title}</h2><p>{s.text}</p></header>
        {s.kind === "calc" ? <Calc s={s} /> : s.kind === "check" ? <Check s={s} /> : s.kind === "sim" ? <Sim s={s} /> : s.kind === "rank" ? <Rank s={s} /> : s.kind === "hub" ? <Hub s={s} /> : <Plan s={s} />}
        {children}
      </div>
    </section>
  );
};

export default Try;

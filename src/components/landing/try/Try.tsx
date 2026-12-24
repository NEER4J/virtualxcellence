"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Icon } from "@/components/mock/kit";
import { Ic, Line, Rows, Scene, Two } from "@/components/mock/Shots";
import { isDark, type SceneName } from "@/content/scenes";
import { Logo } from "../Visual";
import { trySpecs, type TrySpec } from "./specs";

type Of<K extends TrySpec["kind"]> = Extract<TrySpec, { kind: K }>;

/** Behind each tool's result. */
const scenes: Record<string, SceneName> = {
  "ai-automation": "sky", "integration-and-professional-services": "mist", development: "sage", "cloud-infrastructure": "racks", cybersecurity: "pine", consultation: "haze", "fractional-cto": "desk", "fractional-cfo": "meadow", "business-transformation": "grass", "business-process-outsourcing": "clay",
  "digital-engineering-cloud": "office", "cybersecurity-resilience": "city", "advisory-managed-services": "sand", finance: "dawn", retail: "shop", manufacturing: "plant", government: "hall", healthcare: "clinic", education: "class",
};

/** The result: one card on a scene. */
const Out = ({ bg, children, bare }: { bg: SceneName; children: ReactNode; bare?: boolean }) => (
  <div className={`try__out shot${isDark(bg) ? " is-night" : ""}`}><Scene bg={bg} />{bare ? children : <div className="sh"><div className="sh-card">{children}</div></div>}</div>
);

const Calc = ({ s, bg }: { s: Of<"calc">; bg: SceneName }) => {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(s.fields.map((f) => [f.k, f.v])));
  const out = s.run(v), c = out.chart;
  return (
    <>
      <div className="try__in">
        {s.fields.map((f) => (
          <label key={f.k} className="rng" style={{ "--p": `${((v[f.k] - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}>
            <span>{f.label}<output>{f.show(v[f.k])}</output></span>
            <input type="range" min={f.min} max={f.max} step={f.step} value={v[f.k]} onChange={(e) => setV({ ...v, [f.k]: +e.target.value })} />
          </label>
        ))}
        <p className="try__note">{out.note}</p>
      </div>
      <Out bg={bg}>
        <p className="sh-fig" aria-live="polite"><small>{s.name}</small><strong>{out.big}</strong><small>{out.line}</small></p>
        {out.bars && <ul className="tr-bars">{out.bars.map(([a, w, n], i) => <li key={a} className={i ? "is-on" : undefined}><p><span>{a}</span><b>{n}</b></p><i><u style={{ width: `${Math.max(2, w)}%` }} /></i></li>)}</ul>}
        {c && <div className="tr-chart">{c.lim && <s style={{ bottom: `${((c.lim[0] - c.y[0]) / (c.y[1] - c.y[0])) * 100}%` }}><em>{c.lim[1]}</em></s>}<Line a={c.a} range={c.y} at={c.mark?.[0]} /><p className="sh-x">{c.x.map((x, i) => <span key={x + i}>{x}</span>)}</p></div>}
        <Rows r={out.rows} />
      </Out>
    </>
  );
};

const Check = ({ s, bg }: { s: Of<"check">; bg: SceneName }) => {
  const [on, setOn] = useState<boolean[]>(() => s.ask.map((_, i) => i % 3 === 0));
  const n = on.filter(Boolean).length, first = on.indexOf(false);
  return (
    <>
      <ul className="try__in try__asks">
        {s.ask.map(([q], i) => <li key={q}><label><input type="checkbox" role="switch" checked={on[i]} onChange={() => setOn(on.map((x, j) => (j === i ? !x : x)))} /><span>{q}</span></label></li>)}
      </ul>
      <Out bg={bg}>
        <div className="tr-score" aria-live="polite">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="is-on" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${(n / s.ask.length) * 100} 100`} /></svg>
          <p><strong>{n} of {s.ask.length}</strong><small>{s.unit}</small></p>
        </div>
        <div className="tr-next"><small>{first < 0 ? "All covered" : "Start here"}</small><p>{first < 0 ? s.done : s.ask[first][1]}</p></div>
      </Out>
    </>
  );
};

const Sim = ({ s, bg }: { s: Of<"sim">; bg: SceneName }) => {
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
      <Out bg={bg}>
        <div className="sh-who"><Ic n={s.icon} tone={out.tone === "ok" ? "mint" : out.tone === "hold" ? "sand" : "rose"} /><Two a={s.name} b={s.sub} /></div>
        <div className="tr-say" key={`v${key}`} aria-live="polite"><strong>{out.state.slice(1)}</strong><p className="tr-verdict">{out.verdict}</p></div>
        {out.score && <div className="tr-meter"><p><span>{out.score[0]}</span><b>{out.score[1]}</b></p><i style={{ "--v": `${out.score[1]}%` } as React.CSSProperties}><u /></i></div>}
        <ol className="tr-steps" key={key}>{out.log.map(([time, , a, , flag], i) => <li key={time + a} className={flag === "!" ? "is-hot" : flag === "+" ? "is-ok" : undefined} style={{ animationDelay: `${i * 0.35}s` }}><i /><span>{a}</span><time>{time}</time></li>)}</ol>
      </Out>
    </>
  );
};

const Rank = ({ s, bg }: { s: Of<"rank">; bg: SceneName }) => {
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
        <p className="try__note">Example scores. With you, we&apos;d replace them with evidence from your own systems.</p>
      </div>
      <Out bg={bg}>
        <p className="sh-cap">Best for you</p>
        <ul className="tr-rank" aria-live="polite">{scored.map((o) => { const at = order.indexOf(o.name); return <li key={o.name} className={at === 0 ? "is-top" : undefined} style={{ transform: `translateY(${at * 100}%)` }}><div><i style={{ width: `${o.v * 10}%` }} /><Two a={o.name} b={o.text} /><strong>{(o.v * 10).toFixed(0)}</strong></div></li>; })}</ul>
      </Out>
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

const Hub = ({ s, bg }: { s: Of<"hub">; bg: SceneName }) => {
  const [on, setOn] = useState(s.start);
  const [hub, setHub] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHub(true), 2600); return () => clearTimeout(t); }, []);
  const at = on.map((_, i) => { const r = (i / on.length) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(r) * 36, 50 + Math.sin(r) * 37]; });
  const pairs = at.flatMap((a, i) => at.slice(i + 1).map((b) => [a, b]));
  return (
    <>
      <div className="try__in"><Toggles all={s.choices} on={on} set={setOn} max={8} />
        <div className="swt" role="group" aria-label="How they connect"><button type="button" aria-pressed={!hub} onClick={() => setHub(false)}>Each to each</button><button type="button" aria-pressed={hub} onClick={() => setHub(true)}>One hub</button></div>
      </div>
      <Out bg={bg} bare>
        <div className={`tr-hub${hub ? " is-hub" : ""}`}>
          <div aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <g>{pairs.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}</g>
              <g>{at.map((a, i) => <line key={i} x1="50" y1="50" x2={a[0]} y2={a[1]} />)}</g>
            </svg>
            <b><Icon n="refresh" />Hub</b>
            {on.map((n, i) => <span key={n} style={{ left: `${at[i][0]}%`, top: `${at[i][1]}%` }}><Logo name={n} /></span>)}
          </div>
          <p aria-live="polite"><strong>{hub ? on.length : pairs.length}</strong>{hub ? "connections to look after" : "separate connections to look after"}</p>
        </div>
      </Out>
    </>
  );
};

const Plan = ({ s, bg }: { s: Of<"plan">; bg: SceneName }) => {
  const [on, setOn] = useState(s.start);
  const weeks = Object.fromEntries(s.choices);
  return (
    <>
      <Toggles all={s.choices.map(([c]) => c)} on={on} set={setOn} max={s.size * s.groups.length} />
      <Out bg={bg} bare>
        <div className="tr-plan" aria-live="polite">
          {s.groups.map((g, n) => {
            const mine = on.slice(n * s.size, (n + 1) * s.size);
            return (
              <div key={g}>
                <p>{g}{mine.length > 0 && <small>{mine.reduce((a, x) => a + weeks[x], 0)} weeks</small>}</p>
                {mine.map((x) => <span key={x}>{x}</span>)}
                {mine.length < s.size && <span className="is-empty">Tap to add</span>}
              </div>
            );
          })}
        </div>
      </Out>
    </>
  );
};

/** The interactive tool of a landing page. */
const Try = ({ id, children }: { id: string; children?: ReactNode }) => {
  const s = trySpecs[id], bg = scenes[id] || "sand";
  if (!s) return null;
  return (
    <section className={`vx try try--${s.kind}`} id="try">
      <div className="try__card">
        <header><h2>{s.title}</h2><p>{s.text}</p></header>
        {s.kind === "calc" ? <Calc s={s} bg={bg} /> : s.kind === "check" ? <Check s={s} bg={bg} /> : s.kind === "sim" ? <Sim s={s} bg={bg} /> : s.kind === "rank" ? <Rank s={s} bg={bg} /> : s.kind === "hub" ? <Hub s={s} bg={bg} /> : <Plan s={s} bg={bg} />}
        {children}
      </div>
    </section>
  );
};

export default Try;

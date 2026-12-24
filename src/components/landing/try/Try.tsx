"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Chip, Icon, Panel } from "@/components/mock/kit";
import { MockBody } from "@/components/mock/Mocks";
import Photo from "@/components/site/Photo";
import type { Backdrop } from "@/content/landing/types";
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
      <Out>
        <Panel i={s.icon} t={s.name} s="Your figures, updated as you move" right={<Chip x="+Live" />} foot={<span className="is-wrap">{out.note}</span>}>
          <p className="tr-big" aria-live="polite"><strong>{out.big}</strong><span>{out.line}</span></p>
          {out.bars && <ul className="tr-bars">{out.bars.map(([a, w, n], i) => <li key={a} className={i ? "is-hi" : undefined}><span>{a}</span><i><u style={{ width: `${Math.max(2, w)}%` }} /></i><b>{n}</b></li>)}</ul>}
          {out.chart && <MockBody v={{ k: "chart", t: "", ...out.chart }} />}
          <dl className="tr-facts">{out.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </Panel>
      </Out>
    </>
  );
};

const Check = ({ s }: { s: Of<"check"> }) => {
  const [on, setOn] = useState<boolean[]>(() => s.ask.map((_, i) => i % 3 === 0));
  const n = on.filter(Boolean).length, gaps = s.ask.filter((_, i) => !on[i]);
  const flip = (i: number) => setOn(on.map((x, j) => (j === i ? !x : x)));
  return (
    <>
      <ul className="try__in try__asks">
        {s.ask.map(([q], i) => <li key={q}><label><input type="checkbox" role="switch" checked={on[i]} onChange={() => flip(i)} /><span>{q}</span></label></li>)}
      </ul>
      <Out>
        <Panel i="clipboard" t="Your result" s="Nothing is sent or saved" right={<Chip x={n === s.ask.length ? "+All covered" : n * 2 >= s.ask.length ? "~Part way" : "!Start today"} />}>
          <div className="tr-score" aria-live="polite">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="51" /><circle className="is-on" cx="60" cy="60" r="51" pathLength={100} strokeDasharray={`${(n / s.ask.length) * 100} 100`} /></svg>
            <p><strong>{n} of {s.ask.length}</strong><span>{s.unit}</span></p>
          </div>
          <div className="tr-next"><i className="mk-tile"><Icon n={gaps.length ? "flag" : "check"} /></i><p><small>{gaps.length ? "Start here" : "All covered"}</small><b>{gaps.length ? gaps[0][1] : s.done}</b></p></div>
          <ul className="tr-list">{s.ask.map(([q], i) => <li key={q}><i className={on[i] ? "mk-tick" : "mk-tick is-open"}>{on[i] && <Icon n="check" />}</i><span>{q}</span><Chip x={on[i] ? "+Covered" : i === on.indexOf(false) ? "!First" : "=Open"} /></li>)}</ul>
        </Panel>
      </Out>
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
      <Out tone={out.tone}>
        <Panel i={s.icon} t={s.name} s={s.sub} right={<Chip x={out.state} />}>
          <ul className="tr-tiles">{out.facts.map(([ic, a, b]) => <li key={a}><Icon n={ic} /><span><small>{a}</small><b key={b}>{b}</b></span></li>)}</ul>
          {out.score && <div className="tr-meter"><p><span>{out.score[0]}</span><b>{out.score[1]} <small>of 100</small></b></p><i style={{ "--v": `${out.score[1]}%`, "--lim": `${out.score[2]}%` } as React.CSSProperties}><u /><s /></i><p><small>Clears at once</small><small>Asks the customer</small><small>A person decides</small></p></div>}
          <ol className="mk-log" key={key}>{out.log.map(([time, ic, a, b, flag], i) => <li key={time + a} className={flag === "!" ? "is-hot" : flag === "+" ? "is-ok" : undefined} style={{ animationDelay: `${i * 0.4}s` }}><time>{time}</time><i><Icon n={ic} /></i><span className="mk-two"><b>{a}</b><small>{b}</small></span></li>)}</ol>
          <p className="tr-verdict" key={`v${key}`} style={{ animationDelay: `${out.log.length * 0.4}s` }} aria-live="polite"><Icon n={out.tone === "ok" ? "check" : out.tone === "hold" ? "user" : "alert"} />{out.verdict}</p>
        </Panel>
      </Out>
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
      <Out>
        <Panel i="scale" t="Ranked for you" s="The order follows what you said matters" right={<Chip x="+Live" />} foot={<span className="is-wrap">Example scores. With you, we&apos;d replace them with evidence from your own systems.</span>}>
          <ul className="tr-rank" aria-live="polite">
            {scored.map((o) => {
              const at = order.indexOf(o.name);
              return (
                <li key={o.name} className={at === 0 ? "is-top" : undefined} style={{ transform: `translateY(${at * 100}%)` }}>
                  <div>
                    <i>{at + 1}</i>
                    <span className="mk-two"><b>{o.name}</b><small>{o.text}</small></span>
                    <ul aria-hidden="true">{o.scores.map((x, i) => <li key={s.weights[i]} title={s.weights[i]} style={{ opacity: 0.25 + (w[i] / 10) * 0.75 }}><u style={{ height: `${x * 10}%` }} /></li>)}</ul>
                    <strong>{(o.v * 10).toFixed(0)}</strong>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="tr-legend" aria-hidden="true">Bars, left to right: {s.weights.join(", ").toLowerCase()}</p>
        </Panel>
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

const Hub = ({ s }: { s: Of<"hub"> }) => {
  const [on, setOn] = useState(s.start);
  const [hub, setHub] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHub(true), 2600); return () => clearTimeout(t); }, []);
  const at = on.map((_, i) => { const r = (i / on.length) * Math.PI * 2 - Math.PI / 2; return [50 + Math.cos(r) * 37, 50 + Math.sin(r) * 38]; });
  const pairs = at.flatMap((a, i) => at.slice(i + 1).map((b) => [a, b]));
  return (
    <>
      <div className="try__in"><Toggles all={s.choices} on={on} set={setOn} max={8} />
        <div className="swt" role="group" aria-label="How they connect"><button type="button" aria-pressed={!hub} onClick={() => setHub(false)}>Each to each</button><button type="button" aria-pressed={hub} onClick={() => setHub(true)}>One hub</button></div>
      </div>
      <Out>
        <Panel i="network" t="Your systems" s={`${on.length} tools selected`} right={<Chip x={hub ? "+Tidy" : pairs.length > 6 ? "!Tangled" : "~Manageable"} />}>
          <div className={`tr-hub${hub ? " is-hub" : ""}`}>
            <div aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <g>{pairs.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}</g>
                <g>{at.map((a, i) => <line key={i} x1="50" y1="50" x2={a[0]} y2={a[1]} />)}</g>
              </svg>
              <b><Icon n="refresh" />Shared API</b>
              {on.map((n, i) => <span key={n} style={{ left: `${at[i][0]}%`, top: `${at[i][1]}%` }}><Logo name={n} /></span>)}
            </div>
          </div>
          <dl className="tr-facts" aria-live="polite"><div><dt>Connections to build</dt><dd>{hub ? on.length : pairs.length}</dd></div><div><dt>To fix when one tool changes</dt><dd>{hub ? Math.min(1, on.length) : Math.max(0, on.length - 1)}</dd></div><div><dt>Places to look for a fault</dt><dd>{hub ? 1 : pairs.length}</dd></div></dl>
        </Panel>
      </Out>
    </>
  );
};

const Plan = ({ s }: { s: Of<"plan"> }) => {
  const [on, setOn] = useState(s.start);
  const weeks = Object.fromEntries(s.choices);
  return (
    <>
      <Toggles all={s.choices.map(([c]) => c)} on={on} set={setOn} max={s.size * s.groups.length} />
      <Out>
        <Panel i="flag" t="Your plan" s="In the order you tapped" right={<Chip x={`=${on.length} chosen`} />} foot={<span className="is-wrap">Lengths are examples. We&apos;d estimate yours after a first look.</span>}>
          <div className="mk-kan tr-plan" aria-live="polite">
            {s.groups.map((g, n) => {
              const mine = on.slice(n * s.size, (n + 1) * s.size), sum = mine.reduce((a, x) => a + weeks[x], 0);
              return (
                <div key={g}>
                  <p>{g}<em>{mine.length ? `${sum} wk` : ""}</em></p>
                  {mine.map((x, i) => <div key={x} className="mk-kcard"><small>{n * s.size + i + 1}</small><b>{x}</b><span><i><u style={{ width: `${Math.min(100, weeks[x] * (s.size === 3 ? 16 : 6))}%` }} /></i><em>{weeks[x]} {weeks[x] === 1 ? "week" : "weeks"}</em></span></div>)}
                  {mine.length < s.size && <div className="tr-empty"><Icon n="plus" />Tap to add</div>}
                </div>
              );
            })}
          </div>
        </Panel>
      </Out>
    </>
  );
};

/** The result side: a working panel. The photo behind it comes from the page. */
const Out = ({ children, tone }: { children: ReactNode; tone?: string }) => <div className={`try__out mk${tone ? ` is-${tone}` : ""}`}>{children}</div>;

/** The interactive tool of a landing page. */
const Try = ({ id, back, children }: { id: string; back?: Backdrop; children?: ReactNode }) => {
  const s = trySpecs[id];
  if (!s) return null;
  return (
    <section className={`vx try try--${s.kind}`} id="try">
      <div className="try__card">
        <header><h2>{s.title}</h2><p>{s.text}</p></header>
        {back && <div className="try__back" aria-hidden="true"><Photo src={back.src} focus={back.focus} sizes="(max-width: 991px) 100vw, 50vw" /></div>}
        {s.kind === "calc" ? <Calc s={s} /> : s.kind === "check" ? <Check s={s} /> : s.kind === "sim" ? <Sim s={s} /> : s.kind === "rank" ? <Rank s={s} /> : s.kind === "hub" ? <Hub s={s} /> : <Plan s={s} />}
        {children}
      </div>
    </section>
  );
};

export default Try;

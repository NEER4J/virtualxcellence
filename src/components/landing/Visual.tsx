import { logos } from "@/content/logos";
import InView from "./InView";
import type { Visual as Spec } from "@/content/landing/types";

const Pill = ({ s }: { s: string }) => <i className={s[0] === "!" ? "pill is-hot" : "pill"}>{s.replace(/^!/, "")}</i>;
const Head = ({ t }: { t?: string }) => (t ? <p className="v-t">{t}</p> : null);
export const Logo = ({ name }: { name: string }) => {
  const l = logos[name];
  return l ? <img src={`/assets/imgs/logos/${l[0]}.webp`} alt={name} width={l[1]} height={l[2]} loading="lazy" /> : <b>{name}</b>;
};

const Line = ({ a, b, l }: { a: number[]; b?: number[]; l: [string, string?] }) => {
  const n = a.length + (b ? b.length - 1 : 0);
  const pt = (v: number, i: number) => `${((i / (n - 1)) * 300).toFixed(1)},${(120 - v * 1.1).toFixed(1)}`;
  const first = a.map(pt);
  const second = b?.map((v, i) => pt(v, i + a.length - 1));
  return (
    <>
      <svg viewBox="0 0 300 124" preserveAspectRatio="none" aria-hidden="true">
        <polygon points={`0,124 ${first.join(" ")} ${first[first.length - 1].split(",")[0]},124`} />
        <polyline points={first.join(" ")} />
        {second && <polyline className="is-next" points={second.join(" ")} />}
      </svg>
      <p className="v-key"><span>{l[0]}</span>{l[1] && <span className="is-next">{l[1]}</span>}</p>
    </>
  );
};

const Hub = ({ c, n }: { c: string; n: string[] }) => (
  <div className="v-hub">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {n.map((x, i) => { const p = spot(i, n.length); return <line key={x} x1="50" y1="50" x2={p.x} y2={p.y} />; })}
    </svg>
    <strong>{c}</strong>
    {n.map((x, i) => { const p = spot(i, n.length); return <span key={x} style={{ left: `${p.x}%`, top: `${p.y}%` }}><Logo name={x} /></span>; })}
  </div>
);
/** Places items around an ellipse. */
const spot = (i: number, n: number) => {
  const r = (i / n) * Math.PI * 2 - Math.PI / 2 + (n % 2 ? 0 : Math.PI / n);
  return { x: Math.round((50 + Math.cos(r) * 37) * 10) / 10, y: Math.round((50 + Math.sin(r) * 38) * 10) / 10 };
};

const body = (v: Spec) => {
  switch (v.k) {
    case "rows": return <><Head t={v.t} /><ul className="v-rows">{v.r.map((r) => <li key={r.join()}><span>{r[0]}</span>{r[1] && <em>{r[1]}</em>}{r[2] && <Pill s={r[2]} />}</li>)}</ul></>;
    case "bars": return <><Head t={v.t} /><ul className="v-bars">{v.r.map(([a, w, n]) => <li key={a}><p><span>{a}</span><span>{n}</span></p><b style={{ width: `${w}%` }} /></li>)}</ul></>;
    case "cols": return <><Head t={v.t} /><ul className="v-cols">{v.r.map(([a, h], i) => <li key={a} className={i === v.hi ? "is-hi" : v.from !== undefined && i >= v.from ? "is-next" : undefined}><b style={{ height: `${h}%` }} /><span>{a}</span></li>)}</ul></>;
    case "line": return <><Head t={v.t} /><Line {...v} /></>;
    case "chat": return <div className="v-chat">{v.m.map((m) => <p key={m} className={m[0] === "?" ? "is-me" : undefined}>{m.replace(/^\?/, "")}</p>)}{v.s && <small>{v.s}</small>}</div>;
    case "hub": return <Hub c={v.c} n={v.n} />;
    case "flow": return <ol className="v-flow">{v.r.map((x) => <li key={x} className={x[0] === "!" ? "is-hot" : undefined}>{x.replace(/^!/, "")}</li>)}</ol>;
    case "gantt": return <><Head t={v.t} /><div className="v-gantt" style={{ "--n": v.c.length } as React.CSSProperties}><p>{v.c.map((c) => <span key={c}>{c}</span>)}</p><ul>{v.r.map(([a, s, l], i) => <li key={a}><b className={i % 3 === 0 ? "is-ink" : undefined} style={{ gridColumn: `${s + 1} / span ${l}` }}>{a}</b></li>)}</ul></div></>;
    case "board": return <div className="v-board">{v.c.map(([t, items]) => <div key={t}><p>{t}</p>{items.map((x) => <span key={x} className={x[0] === "!" ? "is-hot" : undefined}>{x.replace(/^!/, "")}</span>)}</div>)}</div>;
    case "code": return <div className="v-code"><p>{v.t}</p><pre>{v.l.map((x) => <span key={x} className={x[0] === "+" ? "is-ok" : x[0] === "-" ? "is-bad" : undefined}>{x}</span>)}</pre></div>;
    case "gauge": return <div className="v-gauge"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 62a50 50 0 0 1 100 0" /><path className="is-on" pathLength={100} strokeDasharray={`${v.v} 100`} d="M10 62a50 50 0 0 1 100 0" /></svg><strong>{v.n}</strong><p>{v.t}</p></div>;
    case "layers": return <ol className="v-layers">{v.r.map((x) => <li key={x}>{x}</li>)}</ol>;
    case "compare": return <table className="v-compare"><thead><tr><td />{v.c.map((c, i) => <th key={c} className={i === v.hi ? "is-hi" : undefined}>{c}</th>)}</tr></thead><tbody>{v.r.map(([a, ...rest]) => <tr key={a}><th>{a}</th>{rest.map((x, i) => <td key={i} className={i === v.hi ? "is-hi" : undefined}>{x}</td>)}</tr>)}</tbody></table>;
    case "doc": return <div className="v-doc"><p>{v.t}</p><i /><i /><dl>{v.f.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><i /></div>;
    case "matrix": return <table className="v-matrix"><thead><tr><td />{v.c.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{v.r.map(([a, on]) => <tr key={a}><th>{a}</th>{on.map((x, i) => <td key={i}><b className={x ? "is-on" : undefined} /></td>)}</tr>)}</tbody></table>;
    case "week": return <div className="v-week"><p>{["M", "T", "W", "T", "F"].map((d, i) => <span key={i}>{d}</span>)}</p>{[0, 1, 2, 3].map((w) => <p key={w}>{v.d.map((d, i) => <b key={i} className={d ? "is-on" : undefined} />)}</p>)}<strong>{v.n}</strong></div>;
    case "feed": return <ol className="v-feed">{v.r.map(([t, x]) => <li key={t + x} className={x[0] === "!" ? "is-hot" : undefined}><time>{t}</time><span>{x.replace(/^!/, "")}</span></li>)}</ol>;
    case "phone": return <div className="v-phone"><p>{v.t}</p>{v.r.map((x) => <span key={x}>{x}</span>)}<b>{v.b}</b></div>;
  }
};

/** Decorative picture of an interface. The text beside it carries the meaning, so screen readers skip it. */
const Visual = ({ v, bare }: { v: Spec; bare?: boolean }) => (
  <InView className={`viz viz--${v.k}${bare ? " is-bare" : ""}`} hidden>{body(v)}</InView>
);

export default Visual;

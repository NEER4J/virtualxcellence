import { Icon } from "@/components/mock/kit";
import { Brand, MockBody } from "@/components/mock/Mocks";
import type { Mock } from "@/components/mock/types";
import type { Glance, Visual as Spec } from "@/content/landing/types";
import InView from "./InView";
import { logos } from "@/content/logos";

export const Logo = ({ name }: { name: string }) => {
  const l = logos[name];
  return l ? <img src={`/assets/imgs/logos/${l[0]}.webp`} alt={name} width={l[1]} height={l[2]} loading="lazy" /> : <b>{name}</b>;
};

const glances = ["rows", "bars", "cols", "trend", "chat", "hub", "flow", "gantt", "gauge", "compare", "matrix", "week", "feed"];
const isGlance = (v: Spec): v is Glance => glances.includes(v.k);
const hot = (x?: string) => (x?.[0] === "!" ? "is-hot" : undefined);
const plain = (x: string) => x.replace(/^!/, "");

const Trend = ({ a, b, l }: { a: number[]; b?: number[]; l: [string, string?] }) => {
  const all = a.concat(b?.slice(1) || []), lo = Math.min(...all) - 6, hi = Math.max(...all) + 4;
  const pt = (v: number, i: number) => `${((i / (all.length - 1)) * 100).toFixed(1)},${(100 - ((v - lo) / (hi - lo)) * 100).toFixed(1)}`;
  const p = all.map(pt), last = p[a.length - 1].split(",");
  return (
    <>
      <div className="g-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points={`0,100 ${p.slice(0, a.length).join(" ")} ${last[0]},100`} /><polyline points={p.slice(0, a.length).join(" ")} />{b && <polyline className="is-next" points={p.slice(a.length - 1).join(" ")} />}</svg>
        <i style={{ left: `${last[0]}%`, top: `${last[1]}%` }} />
      </div>
      <p className="g-key"><span>{l[0]}</span>{l[1] && <span className="is-next">{l[1]}</span>}</p>
    </>
  );
};

const body = (v: Glance) => {
  switch (v.k) {
    case "rows": return <ul className="g-rows">{v.r.map(([a, b, c]) => <li key={a + b} className={hot(c)}>{c && <i />}<span>{a}</span>{b && <em>{b}</em>}{c && <b>{plain(c)}</b>}</li>)}</ul>;
    case "bars": return <ul className="g-bars">{v.r.map(([a, w, n]) => <li key={a}><p><span>{a}</span><b>{n}</b></p><i><u style={{ width: `${w}%` }} /></i></li>)}</ul>;
    case "cols": return <ul className="g-cols">{v.r.map(([a, h], i) => <li key={a} className={i === v.hi ? "is-hi" : undefined}><div><b style={{ height: `${h}%` }} /></div><span>{a}</span></li>)}</ul>;
    case "trend": return <Trend {...v} />;
    case "chat": return <div className="g-chat">{v.m.map((m) => <p key={m} className={m[0] === "?" ? "is-me" : undefined}>{m.replace(/^\?/, "")}</p>)}{v.s && <small><Icon n="file" />{v.s}</small>}</div>;
    case "hub": return <div className="g-hub"><ul>{v.n.map((x) => <li key={x}><Brand name={x} /><i className="mk-tick"><Icon n="check" /></i></li>)}</ul><strong><Icon n="refresh" />{v.c}</strong></div>;
    case "flow": return <ol className="g-flow">{v.r.map((x) => <li key={x} className={hot(x)}><i><Icon n={x[0] === "!" ? "user" : "check"} /></i>{plain(x)}</li>)}</ol>;
    case "gantt": return <div className="g-gantt" style={{ "--n": v.c.length } as React.CSSProperties}><p>{v.c.map((c) => <span key={c}>{c}</span>)}</p><ul>{v.r.map(([a, s, l], i) => <li key={a}><b className={i === 0 ? "is-ink" : undefined} style={{ gridColumn: `${s + 1} / span ${l}` }}>{a}</b></li>)}</ul></div>;
    case "gauge": return <div className="g-gauge"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" /><circle className="is-on" cx="60" cy="60" r="50" pathLength={100} strokeDasharray={`${v.v} 100`} /></svg><p><strong>{v.n}</strong>{v.t && <small>{v.t}</small>}</p></div>;
    case "compare": return <table className="g-table"><thead><tr><td />{v.c.map((c, i) => <th key={c} className={i === v.hi ? "is-hi" : undefined}>{c}</th>)}</tr></thead><tbody>{v.r.map(([a, ...rest]) => <tr key={a}><th>{a}</th>{rest.map((x, i) => <td key={i} className={i === v.hi ? "is-hi" : undefined}>{x}</td>)}</tr>)}</tbody></table>;
    case "matrix": return <table className="g-table"><thead><tr><td />{v.c.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{v.r.map(([a, on]) => <tr key={a}><th>{a}</th>{on.map((x, i) => <td key={i}>{x ? <i className="mk-tick"><Icon n="check" /></i> : <i className="g-no" />}</td>)}</tr>)}</tbody></table>;
    case "week": return <div className="g-week">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => <span key={d} className={v.d[i] ? "is-on" : undefined}><small>{d}</small><b>{i + 2}</b></span>)}</div>;
    case "feed": return <ol className="g-feed">{v.r.map(([t, x]) => <li key={t + x} className={hot(x)}><time>{t}</time><i /><span>{plain(x)}</span></li>)}</ol>;
  }
};

/** Decorative picture of an interface. The text beside it carries the meaning, so screen readers skip it. */
const Visual = ({ v }: { v: Spec }) =>
  isGlance(v) ? <InView className={`glance glance--${v.k}`} hidden>{body(v)}</InView> : <InView className={`mk mk-one mk-one--${v.k}`} hidden><MockBody v={v as Mock} /></InView>;

export default Visual;

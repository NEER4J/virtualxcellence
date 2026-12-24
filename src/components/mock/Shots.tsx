import type { CSSProperties, ReactNode } from "react";
import Photo from "@/components/site/Photo";
import { isDark, isPlain, plains, sceneSrc, type SceneName } from "@/content/scenes";
import { Brand, Icon, type IconName } from "./kit";
import { phones } from "./Phones";
import type { Shot, Tone } from "./shot-types";

type Of<K extends Shot["k"]> = Extract<Shot, { k: K }>;
const vars = (v: Record<string, string | number>) => v as CSSProperties;
export const Ic = ({ n, tone = "sand" }: { n: IconName; tone?: Tone }) => <i className={`sh-ic is-${tone}`}><Icon n={n} /></i>;
export const Two = ({ a, b }: { a: string; b: string }) => <span className="sh-two"><b>{a}</b><small>{b}</small></span>;
export const Rows = ({ r }: { r: [string, string][] }) => <dl className="sh-rows">{r.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;

/** Joins points gently without overshooting. */
const path = (p: [number, number][]) => {
  const s = p.slice(1).map(([x, y], i) => (y - p[i][1]) / (x - p[i][0] || 1));
  const m = p.map((_, i) => { const l = s[i - 1] ?? s[i] ?? 0, r = s[i] ?? l; return l * r <= 0 ? 0 : (2 * l * r) / (l + r); });
  return p.map(([x, y], i) => { if (!i) return `M${x},${y}`; const [px, py] = p[i - 1], h = (x - px) / 3; return `C${(px + h).toFixed(2)},${(py + m[i - 1] * h).toFixed(2)} ${(x - h).toFixed(2)},${(y - m[i] * h).toFixed(2)} ${x},${y}`; }).join(" ");
};
/** One line. `b` continues it as a forecast, `range` fixes the scale and `at` marks a point. */
export const Line = ({ a, b, dot, range, at }: { a: number[]; b?: number[]; dot?: boolean; range?: [number, number]; at?: number }) => {
  const all = a.concat(b?.slice(1) || []), lo = range?.[0] ?? Math.min(...all), hi = range?.[1] ?? Math.max(...all), n = all.length - 1;
  const [base, tall] = range ? [100, 100] : [94, 86];
  const p = all.map((v, i) => [+((i / n) * 100).toFixed(2), +(base - ((v - lo) / (hi - lo || 1)) * tall).toFixed(2)] as [number, number]);
  const cut = a.length, [ex, ey] = p[at ?? (b ? cut - 1 : n)];
  return (
    <span className="sh-line">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="is-fill" d={`${path(p.slice(0, cut))} L${p[cut - 1][0]},100 L0,100Z`} /><path d={path(p.slice(0, cut))} />{b && <path className="is-next" d={path(p.slice(cut - 1))} />}</svg>
      {(dot || at !== undefined) && <i style={{ left: `${ex}%`, top: `${ey}%` }} />}
    </span>
  );
};

const draw: { [K in Shot["k"]]: (v: Of<K>) => ReactNode } = {
  pay: (v) => <><p className="sh-who"><Ic n={v.who[0]} tone={v.who[1]} /><Two a={v.who[2]} b={v.who[3]} /></p><p className="sh-box"><small>{v.box[0]}</small><b>{v.box[1]}</b><small>{v.box[2]}</small></p><div className="sh-pick">{v.pick.map(([ic, a, b], i) => <p key={a} className={i ? undefined : "is-on"}><Icon n={ic} /><b>{a}</b><small>{b}</small></p>)}</div></>,
  form: (v) => <>{v.seg && <p className="sh-seg"><span className="is-on">{v.seg[0]}</span><span>{v.seg[1]}</span></p>}{v.f.map(([a, b, ic]) => <p key={a} className="sh-field"><small>{a}</small><span className={b[0] === "?" ? "is-empty" : undefined}>{ic && <Icon n={ic} />}{b.replace(/^\?/, "")}</span></p>)}{v.go && <i className="sh-btn">{v.go}</i>}</>,
  bill: (v) => <><p className="sh-fig"><small>{v.t}</small><strong>{v.n}</strong><small>{v.s}</small></p>{v.act && <p className="sh-act"><Icon n={v.act[0]} />{v.act[1]}</p>}<Rows r={v.r} /></>,
  talk: (v) => <><p className="sh-bar"><Icon n={v.i} /><b>{v.t}</b></p><div className="sh-talk"><p>{v.p}</p><ul>{v.r.map(([a, b], i) => <li key={a}><i className={`is-${i}`}>{a}</i>{b}</li>)}</ul>{v.busy && <p className="sh-busy"><Icon n="spark" />{v.busy}</p>}</div><div className="sh-prompt"><span>{v.ask}</span><p>{v.pills?.map((x) => <i key={x}>{x}</i>)}<i className="sh-go"><Icon n="up" /></i></p></div></>,
  chat: (v) => <><p className="sh-q">{v.q}</p><div className="sh-a"><i><Icon n={v.by || "spark"} /></i><p>{v.a}</p></div>{v.src && <p className="sh-src"><Icon n="file" />{v.src}</p>}</>,
  find: (v) => <><ul className="sh-ghost">{v.r.map((x) => <li key={x}>{x}</li>)}</ul><p className="sh-find"><span>{v.q}</span><i><Icon n="search" /></i></p></>,
  sum: (v) => <><p className="sh-sum"><Two a={v.t} b={v.s} />{v.a && <Line a={v.a} />}<span><b>{v.v}</b>{v.d && <small className={v.hot ? "is-hot" : undefined}>{v.d}</small>}</span></p><Rows r={v.r} /></>,
  step: (v) => <><p className="sh-back"><i><Icon n="left" /></i><b>{v.t}</b></p><p className="sh-steps">{Array.from({ length: v.of }, (_, i) => <i key={i} className={i < v.at ? "is-on" : undefined} />)}</p><p className="sh-field"><small>{v.q}</small><span>{v.v}</span></p><p className="sh-chips">{v.pick.map((x, i) => <i key={x} className={i === 1 ? "is-on" : undefined}>{x}</i>)}</p><i className="sh-btn">{v.go}</i></>,
  note: (v) => <><p className="sh-who"><Ic n={v.i} tone={v.tone} /><Two a={v.t} b={v.s} /></p></>,
  seal: (v) => <><i className="sh-app"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="20" /><circle className="is-on" cx="30" cy="30" r="20" pathLength={100} strokeDasharray="78 100" /></svg><Icon n={v.i} /></i><p className="sh-say">{v.say}</p><p className="sh-mid"><b>{v.t}</b><small>{v.s}</small></p></>,
  duo: (v) => <><p className="sh-cap">{v.t}</p><div className="sh-duo">{[v.a, v.b].map(([n, t], i) => <p key={t} className={i ? "is-on" : undefined}><strong>{n}</strong><small>{t}</small></p>)}</div>{v.r && <Rows r={v.r} />}</>,
  trend: (v) => <><p className="sh-fig"><small>{v.t}</small><strong>{v.n}<em>{v.d}</em></strong></p><Line a={v.a} b={v.b} dot /><p className="sh-x">{v.x.map((x) => <span key={x}>{x}</span>)}</p></>,
  race: (v) => <><p className="sh-cap">{v.t}</p><ul className="sh-race">{v.r.map(([a, w, n]) => <li key={a}><i style={{ width: `${w * 0.78}%` }} /><b>{a}</b><span>{n}</span></li>)}</ul></>,
  bars: (v) => <><p className="sh-fig"><small>{v.t}</small><strong>{v.n}<em>{v.d}</em></strong></p><ul className="sh-cols">{v.r.map(([a, h], i) => <li key={a} className={i === v.hi ? "is-on" : undefined}><div><i style={{ height: `${h}%` }} /></div><span>{a}</span></li>)}</ul></>,
  apps: (v) => <><ul className="sh-apps">{v.n.map((x) => <li key={x}><Brand name={x} /></li>)}</ul><p className="sh-mid"><b>{v.t}</b><small>{v.s}</small></p>{v.r && <Rows r={v.r} />}</>,
  papers: (v) => <>{v.d.slice(1).reverse().map(([ic, a, b], i, all) => <div key={a} className="sh-card sh-sheet" style={vars({ "--i": all.length - i })}><p className="sh-who"><Ic n={ic} tone="sand" /><Two a={a} b={b} /></p></div>)}<div className="sh-card sh-sheet" style={vars({ "--i": 0 })}><p className="sh-who"><Ic n={v.d[0][0]} tone="mint" /><Two a={v.d[0][1]} b={v.d[0][2]} /></p><Rows r={v.r} /></div></>,
  code: (v) => <><p className="sh-dots"><i /><i /><i /><span>{v.t}</span></p><ol>{v.l.map((x) => <li key={x} className={x[0] === "+" ? "is-new" : x[0] === "#" ? "is-dim" : undefined}>{x.replace(/^[+#] ?/, "")}</li>)}</ol><p className="sh-ok"><Icon n="check" />{v.ok}</p></>,
  todo: (v) => <><p className="sh-cap">{v.t}</p><ul className="sh-todo">{v.r.map(([a, on]) => <li key={a} className={on ? "is-on" : undefined}><i>{on && <Icon n="check" />}</i>{a}</li>)}</ul></>,
  ask: (v) => <><Ic n={v.i} tone="rose" /><p className="sh-mid"><b>{v.t}</b><small>{v.s}</small></p>{v.n && <strong className="sh-sumup">{v.n}</strong>}<p className="sh-two-btn"><i>{v.no}</i><i className="is-on">{v.yes}</i></p></>,
  phone: (v) => { const { screen, note: [ic, tone, a, b, top] } = phones[v.v]; return <>{screen()}<p className="sh-beside" style={{ top: `${top}%` }}><Ic n={ic} tone={tone} /><Two a={a} b={b} /></p></>; },
  slots: (v) => <><p className="sh-who"><Ic n="calendar" tone="sky" /><Two a={v.t} b={v.s} /></p><p className="sh-days">{v.d.map(([a, b], i) => <span key={a} className={i === v.on ? "is-on" : undefined}><small>{a}</small><b>{b}</b></span>)}</p><p className="sh-chips">{v.h.map((x, i) => <i key={x} className={i === v.at ? "is-on" : undefined}>{x}</i>)}</p><i className="sh-btn">{v.go}</i></>,
  track: (v) => <><p className="sh-cap">{v.t}<small>{v.s}</small></p><ol className="sh-track">{v.r.map(([a, b, st]) => <li key={a} className={`is-${st}`}><i>{st === "done" && <Icon n="check" />}</i><Two a={a} b={b} /></li>)}</ol></>,
  versus: (v) => <table><thead><tr><td />{v.c.map((c, i) => <th key={c} className={i === v.hi ? "is-on" : undefined}>{c}</th>)}</tr></thead><tbody>{v.r.map(([a, on]) => <tr key={a}><th>{a}</th>{on.map((x, i) => <td key={i} className={i === v.hi ? "is-on" : undefined}><i className={x ? "is-yes" : undefined}>{x ? <Icon n="check" /> : null}</i></td>)}</tr>)}</tbody></table>,
  face: (v) => <><Photo src={v.src} focus={v.focus} sizes="420px" /><p className="sh-badge"><Icon n="badge" />{v.b}</p><p className="sh-plate"><b>{v.t}</b><small>{v.s}</small></p></>,
  meter: (v) => <><p className="sh-fig"><small>{v.t}</small><strong>{v.n}{v.of === "%" ? "%" : <em>{v.of}</em>}</strong></p><p className={v.up ? "sh-meter is-up" : "sh-meter"} style={vars({ "--v": `${v.n}%` })}><i /></p><p className="sh-x"><span>{v.ends[0]}</span><span>{v.ends[1]}</span></p><p className="sh-said">{v.say}</p></>,
  nest: (v) => v.r.reduceRight<ReactNode>((inner, [ic, a, b]) => <div className="sh-nest"><p><Icon n={ic} /><b>{a}</b><small>{b}</small></p>{inner}</div>, null),
};

const bare = ["find", "note", "papers", "phone", "versus", "face", "nest"];

export const Scene = ({ bg }: { bg: SceneName }) => (isPlain(bg) ? <span className="scene" style={{ background: plains[bg] }} /> : <img className={isDark(bg) ? "scene is-dim" : "scene"} src={sceneSrc(bg)} alt="" loading="lazy" decoding="async" width={1400} height={1000} />);

/** The card itself, without anything behind it. */
export const ShotCard = ({ v }: { v: Shot }) => {
  const body = (draw[v.k] as (x: Shot) => ReactNode)(v);
  const card = bare.includes(v.k) ? <div className={`sh-${v.k}`}>{body}</div> : <div className={`sh-card sh-${v.k}${v.k === "trend" && v.dark ? " is-dark" : ""}`}>{body}</div>;
  const shot = (
    <div className={`sh is-${v.k}${v.low ? " is-low" : ""}`}>
      {v.k === "note" ? (
        <div className="sh-stack">{v.more && <div className="sh-card is-behind"><p className="sh-who"><Ic n={v.more[0]} tone={v.more[1]} /><Two a={v.more[2]} b={v.more[3]} /></p></div>}<div className="sh-card">{body}</div><u /><u /></div>
      ) : v.glass ? <div className="sh-glass">{typeof v.glass === "string" && <p>{v.glass}</p>}{card}</div> : card}
      {v.tag && <p className={v.tag[0] === "alert" ? "sh-tag is-hot" : "sh-tag"}><Icon n={v.tag[0]} />{v.tag[1]}</p>}
    </div>
  );
  return isDark(v.bg) ? <div className="on-dark">{shot}</div> : shot;
};

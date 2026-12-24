import type { CSSProperties, ReactNode } from "react";
import Photo from "@/components/site/Photo";
import { logos } from "@/content/logos";
import { Cell, Chip, Face, Icon, isChip, Panel, type IconName } from "./kit";
import Phones from "./Phones";
import type { Mock } from "./types";

type Of<K extends Mock["k"]> = Extract<Mock, { k: K }>;
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const Right = ({ st }: { st?: string }) => (!st ? null : isChip(st) || st[0] === "+" ? <Chip x={st} /> : <i className="mk-btn">{st}</i>);

const Table = ({ v }: { v: Of<"table"> }) => {
  const num = v.c.map((_, n) => n > 0 && v.r.every((r) => /^[+-]?[$€]?[\d.,]+/.test(r[n] || "")));
  const cls = (n: number) => [num[n] && "is-num", v.c[n].startsWith("??") ? "is-extra is-wide" : v.c[n][0] === "?" && "is-extra"].filter(Boolean).join(" ") || undefined;
  return (
    <Panel i={v.i} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <><span>{v.f}</span><i>1</i><i>2</i><i>3</i><Icon n="right" /></>}>
      {v.tabs && <p className="mk-tabs">{v.tabs.map((x, n) => { const [a, b] = x.split("|"); return <span key={x} className={n ? undefined : "is-on"}>{a}{b && <em>{b}</em>}</span>; })}</p>}
      <table className="mk-table">
        <thead><tr>{v.c.map((c, n) => <th key={c} className={cls(n)}>{c.replace(/^\?+/, "")}</th>)}</tr></thead>
        <tbody>{v.r.map((r) => <tr key={r.join()} className={r.some((x) => x[0] === "!") ? "is-hot" : undefined}>{r.map((x, n) => <td key={n} className={cls(n)}><Cell x={x} /></td>)}</tr>)}</tbody>
      </table>
    </Panel>
  );
};

/** Joins points with a gentle curve that never overshoots, and keeps straight lines straight. */
const curve = (p: [number, number][]) => {
  const slope = p.slice(1).map(([x, y], i) => (y - p[i][1]) / (x - p[i][0] || 1));
  const m = p.map((_, i) => { const l = slope[i - 1] ?? slope[i] ?? 0, r = slope[i] ?? l; return l * r <= 0 ? 0 : (2 * l * r) / (l + r); });
  return p.reduce((d, [x, y], i) => {
    if (!i) return `M${x.toFixed(2)},${y.toFixed(2)}`;
    const [px, py] = p[i - 1], h = (x - px) / 3;
    return `${d} C${(px + h).toFixed(2)},${(py + m[i - 1] * h).toFixed(2)} ${(x - h).toFixed(2)},${(y - m[i] * h).toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`;
  }, "");
};

const Chart = ({ v }: { v: Of<"chart"> }) => {
  const [lo, hi] = v.y, [pre, suf] = v.u || ["", ""];
  const all = v.bars ? v.a : v.a.concat(v.b?.slice(1) || []);
  const top = (n: number) => 100 - ((n - lo) / (hi - lo)) * 100, left = (n: number) => (n / (all.length - 1)) * 100;
  const pts = all.map((n, i) => [left(i), top(n)] as [number, number]);
  const ticks = [hi, lo + ((hi - lo) * 2) / 3, lo + (hi - lo) / 3, lo], digits = hi - lo < 6 ? 1 : 0;
  const cut = v.a.length, at = v.mark?.[0] ?? -1;
  const next = v.b && !v.bars ? pts.slice(cut - 1) : [];
  return (
    <Panel i={v.i} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
      {v.big && <p className="mk-big"><b>{v.big}</b>{v.d && <Cell x={v.d} />}</p>}
      <div className="mk-chart">
        <div className="mk-y">{ticks.map((n) => <span key={n}>{pre}{n.toFixed(digits)}{suf}</span>)}</div>
        <div className={`mk-plot${v.bars ? " is-bars" : ""}`}>
          {ticks.map((n) => <u key={n} style={{ top: `${top(n)}%` }} />)}
          {v.lim && <s style={{ top: `${top(v.lim[0])}%` }}><em>{v.lim[1]}</em></s>}
          {v.bars ? v.a.map((n, i) => <span key={i} className={i === at ? "is-hi" : undefined}>{v.b && <i style={{ height: `${100 - top(v.b[i])}%` }} />}<b style={{ height: `${100 - top(n)}%` }} />{i === at && <em style={{ bottom: `${100 - top(n)}%` }}>{v.mark![1]}</em>}</span>) : (
            <>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path className="is-area" d={`${curve(pts.slice(0, cut))} L${left(cut - 1)},100 L0,100Z`} />
                {next.length > 0 && <path className="is-band" d={`${curve(next.map(([x, y], i) => [x, y - i * 4.5]))} L${next.slice().reverse().map(([x, y], i) => `${x},${y + (next.length - 1 - i) * 4.5}`).join(" L")}Z`} />}
                <path className="is-line" d={curve(pts.slice(0, cut))} />
                {next.length > 0 && <path className="is-next" d={curve(next)} />}
              </svg>
              {v.mark && <span className={`mk-mark${left(at) > 62 ? " is-left" : ""}${top(all[at]) < 30 ? " is-low" : ""}`} style={{ left: `${left(at)}%`, top: `${top(all[at])}%` }}><em>{v.mark[1]}</em></span>}
            </>
          )}
        </div>
        <div className={`mk-x${v.bars ? " is-bars" : ""}`}>{v.x.map((x, i) => <span key={x + i}>{x}</span>)}</div>
      </div>
      {v.l && <p className="mk-key"><span>{v.l[0]}</span>{v.l[1] && <span className={v.bars ? "is-past" : "is-next"}>{v.l[1]}</span>}</p>}
    </Panel>
  );
};

const Thread = ({ v }: { v: Of<"thread"> }) => (
  <Panel className="is-thread">
    <div className="mk-head"><Face name={v.t} /><span className="mk-two"><b>{v.t}</b><small>{v.s}</small></span><span className="mk-right"><Right st={v.st} /></span></div>
    <div className="mk-msgs">
      {v.m.map(([who, x, time], n) => {
        if (who === "e") return <p key={n} className="mk-event"><span>{x}</span></p>;
        const name = who === "c" ? v.t : who === "ai" ? "Assistant" : who.slice(2);
        return (
          <div key={n} className={who === "c" ? "mk-msg" : "mk-msg is-us"}>
            {who === "ai" ? <i className="mk-face is-ai"><Icon n="spark" /></i> : <Face name={name} />}
            <div><small>{name}{time && <em>{time}</em>}</small><p>{x}</p>{who === "ai" && v.src && n === v.m.findIndex((m) => m[0] === "ai") && <span className="mk-src"><Icon n="file" /><b>{v.src[0]}</b>{v.src[1]}</span>}</div>
          </div>
        );
      })}
    </div>
    <div className="mk-compose"><Icon n="clip" /><span>{v.ask || "Write a reply"}</span><i><Icon n="send" /></i></div>
  </Panel>
);

const Run = ({ v }: { v: Of<"run"> }) => (
  <Panel i={v.i || "workflow"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <ol className="mk-run">
      {v.r.map(([ic, a, b, time, state]) => (
        <li key={a} className={`is-${state}`}>
          <i className="mk-tile"><Icon n={ic} /></i>
          <span className="mk-two"><b>{a}</b><small>{b}</small></span>
          <span className="mk-right"><small>{time}</small><i className="mk-tick">{state === "ok" ? <Icon n="check" /> : state === "person" ? <Icon n="user" /> : null}</i></span>
          {state === "person" && v.act && <p><i className="mk-btn is-ink">{v.act[0]}</i><i className="mk-btn">{v.act[1]}</i></p>}
        </li>
      ))}
    </ol>
  </Panel>
);

const Plan = ({ v }: { v: Of<"plan"> }) => (
  <Panel i={v.i || "calendar"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-plan" style={vars({ "--n": v.c.length })}>
      <p>{v.c.map((c) => <span key={c}>{c}</span>)}</p>
      <ul>
        {v.r.map(([name, who, from, len, done, late]) => (
          <li key={name}>
            <span className="mk-two"><b>{name}</b><small>{who}</small></span>
            <div><i className={late ? "is-hot" : done === 100 ? "is-done" : undefined} style={{ left: `${(from / v.c.length) * 100}%`, width: `${(len / v.c.length) * 100}%` }}><u style={{ width: `${done}%` }} /><em>{done === 100 ? "Done" : done ? `${done}%` : "Next"}</em></i></div>
          </li>
        ))}
      </ul>
      {v.now !== undefined && <s style={vars({ "--at": v.now / v.c.length })}><em>Today</em></s>}
    </div>
  </Panel>
);

const Kanban = ({ v }: { v: Of<"kanban"> }) => (
  <Panel i={v.i || "grid"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-kan">
      {v.c.map(([name, cards]) => (
        <div key={name}>
          <p>{name}<em>{cards.length}</em></p>
          {cards.map(([tag, title, who, due]) => (
            <div key={title} className="mk-kcard">
              <small className={tag[0] === "!" ? "is-hot" : undefined}>{tag.replace("!", "")}</small>
              <b>{title}</b>
              <span><Face name={who} /><em>{due}</em></span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </Panel>
);

const paint = (line: string): ReactNode[] =>
  line.split(/("[^"]*"|#.*$|\/\/.*$|\b(?:resource|module|on|run|uses|def|return|if|not|and|for|in|import|from|const|await|export|async|function|true|false|none|None)\b|\b\d[\d.]*%?\b|^\s*-?\s*[\w-]+(?=:))/).map((x, i) => {
    if (!x || i % 2 === 0) return x;
    return <i key={i} className={x[0] === '"' ? "s" : x[0] === "#" || x.startsWith("//") ? "c" : /^\d/.test(x) ? "n" : /:?$/.test(x) && line.startsWith(x) && line[x.length] === ":" ? "p" : "k"}>{x}</i>;
  });

const Editor = ({ v }: { v: Of<"editor"> }) => (
  <div className="mk-panel mk-code">
    <p className="mk-files">{v.tabs.map((x, n) => <span key={x} className={n ? undefined : "is-on"}><Icon n="file" />{x}</span>)}</p>
    <ol>{v.l.map((x, n) => <li key={n} className={x[0] === "+" ? "is-new" : x[0] === "-" && x[1] !== " " ? "is-old" : undefined}>{x ? paint(x.replace(/^[+](?=.)/, "")) : " "}</li>)}</ol>
    {v.term && <div className="mk-term"><p>Terminal</p>{v.term.map((x) => <span key={x} className={x[0] === "+" ? "is-ok" : x[0] === "!" ? "is-bad" : undefined}>{x[0] === "+" ? <><Icon n="check" />{x.slice(1)}</> : x[0] === "!" ? <><Icon n="alert" />{x.slice(1)}</> : x}</span>)}</div>}
    <p className="mk-bar"><span><Icon n="branch" />main</span><span>{v.bar || "All checks passed"}</span></p>
  </div>
);

const Scan = ({ v }: { v: Of<"scan"> }) => (
  <Panel i={v.i || "scan"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-scan">
      <div className="mk-paper">
        <p><b>{v.doc.from}</b><em>{v.doc.kind}</em></p>
        <small>{v.doc.no}</small>
        <ul>{v.doc.rows.map(([a, b]) => <li key={a} className={v.r.some(([, x, c]) => x === b && c < 90) ? "is-hot" : v.r.some(([, x]) => x === b) ? "is-read" : undefined}><span>{a}</span><span>{b}</span></li>)}</ul>
        {v.doc.total && <p className="is-total"><span>{v.doc.total[0]}</span><b>{v.doc.total[1]}</b></p>}
        {v.doc.sign && <p className="is-sign"><i>{v.doc.sign}</i><small>Signature</small></p>}
      </div>
      <dl>
        {v.r.map(([a, b, c]) => <div key={a} className={c < 90 ? "is-hot" : undefined}><dt>{a}</dt><dd>{b}</dd><span><i style={{ width: `${c}%` }} /></span><em>{c}%</em></div>)}
        {v.note && <p><Icon n="alert" />{v.note}</p>}
      </dl>
    </div>
  </Panel>
);

const levels: Record<string, [string, IconName]> = { F: ["Full", "check"], E: ["Edit", "pen"], V: ["View", "eye"], "-": ["None", "x"] };
const Access = ({ v }: { v: Of<"access"> }) => (
  <Panel i={v.i || "key"} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
    <table className="mk-table mk-access">
      <thead><tr><th>Role</th>{v.c.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{v.r.map(([role, who, on]) => <tr key={role}><td><span className="mk-two"><b>{role}</b><small>{who}</small></span></td>{Array.from(on).map((x, i) => <td key={i}><i className={`mk-lv is-${x === "-" ? "none" : x}`}><Icon n={levels[x][1]} />{levels[x][0]}</i></td>)}</tr>)}</tbody>
    </table>
  </Panel>
);

const Ring = ({ v }: { v: Of<"ring"> }) => (
  <Panel i={v.i || "gauge"} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
    <div className="mk-ring">
      <div><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="51" /><circle className="is-on" cx="60" cy="60" r="51" pathLength={100} strokeDasharray={`${v.v} 100`} /></svg><p><b>{v.n}</b><small>{v.cap}</small></p></div>
      <ul>{v.r.map(([a, w, n]) => <li key={a}><span>{a}<b>{n.replace("!", "")}</b></span><i><u className={n[0] === "!" ? "is-hot" : undefined} style={{ width: `${w}%` }} /></i></li>)}</ul>
    </div>
  </Panel>
);

export const Brand = ({ name }: { name: string }) => {
  const l = logos[name];
  return l ? <img src={`/assets/imgs/logos/${l[0]}.webp`} alt="" width={l[1]} height={l[2]} loading="lazy" /> : <b>{name}</b>;
};
const Links = ({ v }: { v: Of<"links"> }) => {
  const half = Math.ceil(v.n.length / 2), sides = [v.n.slice(0, half), v.n.slice(half)];
  const y = (i: number, n: number) => ((i + 0.5) / n) * 100;
  return (
    <Panel i={v.i || "link"} t={v.t} s={v.s} right={<Right st={v.st} />}>
      <div className="mk-links">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{sides.flatMap((side, s) => side.map((x, i) => <path key={x[0]} d={s ? `M50,50 C66,50 60,${y(i, side.length)} 74,${y(i, side.length)}` : `M50,50 C34,50 40,${y(i, side.length)} 26,${y(i, side.length)}`} />))}</svg>
        {sides.map((side, s) => <ul key={s}>{side.map(([name, what]) => <li key={name}><Brand name={name} /><small>{what}</small></li>)}</ul>)}
        <strong><Icon n="refresh" />{v.c}</strong>
      </div>
      {v.r && <ol className="mk-mini">{v.r.map(([time, a, b]) => <li key={time + a}><time>{time}</time><b>{a}</b><span>{b}</span><i className="mk-tick"><Icon n="check" /></i></li>)}</ol>}
    </Panel>
  );
};

const Arch = ({ v }: { v: Of<"arch"> }) => (
  <Panel i={v.i || "layers"} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
    <div className="mk-arch">
      <p><Icon n="lock" />{v.edge}</p>
      <ol>{v.z.map(([name, ic, items]) => <li key={name}><i className="mk-tile"><Icon n={ic} /></i><b>{name}</b><span>{items.map((x) => <em key={x} className={x[0] === "*" ? "is-ink" : undefined}>{x.replace("*", "")}</em>)}</span></li>)}</ol>
    </div>
  </Panel>
);

const Options = ({ v }: { v: Of<"options"> }) => (
  <Panel i={v.i || "scale"} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
    <table className="mk-options">
      <thead><tr><td />{v.c.map(([a, b], i) => <th key={a} className={i === v.hi ? "is-hi" : undefined}><b>{a}</b><small>{b}</small></th>)}</tr></thead>
      <tbody>{v.r.map(([a, ...rest]) => <tr key={a}><th>{a}</th>{rest.map((x, i) => <td key={i} className={i === v.hi ? "is-hi" : undefined}>{x === "yes" ? <i className="mk-tick"><Icon n="check" /></i> : x === "no" ? <i className="mk-dash" /> : /^\d$/.test(x) ? <span className="mk-dots">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= +x ? "is-on" : undefined} />)}</span> : <Cell x={x} />}</td>)}</tr>)}</tbody>
    </table>
  </Panel>
);

const Log = ({ v }: { v: Of<"log"> }) => (
  <Panel i={v.i || "activity"} t={v.t} s={v.s} right={<Right st={v.st} />} foot={v.f && <span>{v.f}</span>}>
    <ol className="mk-log">{v.r.map(([time, ic, a, b, flag]) => <li key={time + a} className={flag === "!" ? "is-hot" : flag === "+" ? "is-ok" : undefined}><time>{time}</time><i><Icon n={ic} /></i><span className="mk-two"><b>{a}</b><small>{b}</small></span></li>)}</ol>
  </Panel>
);

const Cal = ({ v }: { v: Of<"cal"> }) => {
  const [from, to] = v.h, n = to - from, at = (h: number) => `${((h - from) / n) * 100}%`;
  return (
    <Panel i={v.i || "calendar"} t={v.t} s={v.s} right={<Right st={v.st} />}>
      <div className="mk-cal" style={vars({ "--n": v.d.length })}>
        <p>{v.d.map((d) => { const [a, b] = d.split(" "); return <span key={d}>{a}<b>{b}</b></span>; })}</p>
        <div className="mk-hours">{Array.from({ length: n }, (_, i) => <span key={i}>{String(from + i).padStart(2, "0")}:00</span>)}</div>
        <div className="mk-days" style={vars({ "--h": n })}>{v.e.map(([d, s, len, a, b, tone]) => <div key={d + a} className={tone ? `is-${tone}` : undefined} style={{ left: `${(d / v.d.length) * 100}%`, top: at(s), height: `${(len / n) * 100}%` }}><b>{a}</b>{len >= 1 && <small>{b}</small>}</div>)}</div>
      </div>
    </Panel>
  );
};

const Page = ({ v }: { v: Of<"page"> }) => (
  <Panel i={v.i || "file"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-page">
      <h6>{v.h}</h6>
      {v.p.map((x) => <p key={x}>{x.split(/\[|\]/).map((y, i) => (i % 2 ? <mark key={i}>{y}</mark> : y))}</p>)}
      {v.r && <dl>{v.r.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      {v.n && <div className="mk-note"><Face name={v.n[0]} /><span className="mk-two"><b>{v.n[0]}</b><small>{v.n[1]}</small></span></div>}
    </div>
  </Panel>
);

const Inspect = ({ v }: { v: Of<"inspect"> }) => (
  <Panel i={v.i || "camera"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-view"><Photo src={v.src} focus={v.focus} sizes="520px" />{v.b.map(([x, y, w, h, l, bad]) => <i key={l} className={bad ? "is-hot" : undefined} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}><em>{l}</em></i>)}</div>
    <ul className="mk-facts">{v.r.map(([a, b]) => <li key={a}><small>{a}</small><Cell x={b} /></li>)}</ul>
  </Panel>
);

const Call = ({ v }: { v: Of<"call"> }) => (
  <Panel i={v.i || "video"} t={v.t} s={v.s} right={<Right st={v.st} />}>
    <div className="mk-view is-call"><Photo src={v.src} focus={v.focus} sizes="520px" />{v.self ? <Photo src={v.self} focus={v.selfFocus} sizes="160px" /> : v.other && <span className="mk-self"><Face name={v.other} /></span>}<em>{v.name}</em><p><i><Icon n="mic" /></i><i><Icon n="video" /></i><i><Icon n="chat" /></i><i className="is-hot"><Icon n="phone" /></i></p></div>
    <ul className="mk-facts">{v.r.map(([a, b]) => <li key={a}><small>{a}</small><Cell x={b} /></li>)}</ul>
  </Panel>
);

export const MockBody = ({ v }: { v: Mock }) => {
  switch (v.k) {
    case "table": return <Table v={v} />;
    case "chart": return <Chart v={v} />;
    case "thread": return <Thread v={v} />;
    case "run": return <Run v={v} />;
    case "phones": return <Phones v={v.v} />;
    case "plan": return <Plan v={v} />;
    case "kanban": return <Kanban v={v} />;
    case "editor": return <Editor v={v} />;
    case "scan": return <Scan v={v} />;
    case "access": return <Access v={v} />;
    case "ring": return <Ring v={v} />;
    case "links": return <Links v={v} />;
    case "arch": return <Arch v={v} />;
    case "options": return <Options v={v} />;
    case "log": return <Log v={v} />;
    case "cal": return <Cal v={v} />;
    case "page": return <Page v={v} />;
    case "inspect": return <Inspect v={v} />;
    case "call": return <Call v={v} />;
  }
};

"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Chip, Face, Icon, type IconName } from "@/components/mock/kit";
import { Button } from "@/components/site/ui";
import type { Backdrop } from "@/content/landing/types";
import { industryPlans } from "@/content/landing/plans";
import Try from "./try/Try";
import Photo from "@/components/site/Photo";

/** Solutions overview: say what's going wrong, see where to start. */
export interface FinderAnswer { title: string; href: string; step: string; text: string; photo: Backdrop; links: { title: string; href: string }[] }
export const Finder = ({ asks, answers }: { asks: { text: string; to: number }[]; answers: FinderAnswer[] }) => {
  const [on, setOn] = useState(0);
  const a = answers[asks[on].to];
  return (
    <div className="fnd">
      <ul>
        {asks.map((q, i) => <li key={q.text}><button type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{q.text}</button></li>)}
      </ul>
      <div className="fnd__out" aria-live="polite">
        {answers.map((x, i) => <Photo key={x.title} src={x.photo.src} focus={x.photo.focus} className={i === asks[on].to ? "is-on" : undefined} sizes="(max-width: 991px) 100vw, 50vw" />)}
        <div key={a.title}>
          <span>Start with</span>
          <h3>{a.title}</h3>
          <p><strong>{a.step}.</strong> {a.text}</p>
          <p className="fnd__links">{a.links.map((l) => <Link key={l.href} href={l.href}>{l.title}</Link>)}</p>
          <Button href={a.href}>See how it works</Button>
        </div>
      </div>
    </div>
  );
};

/** Industries overview: the working tool of each sector, one at a time. */
export const SectorPlay = ({ items }: { items: { id: string; name: string }[] }) => {
  const [id, setId] = useState(items[0].id);
  return (
    <div className="spl">
      <div className="spl__tabs" role="group" aria-label="Choose a sector">
        {items.map((i) => <button key={i.id} type="button" aria-pressed={i.id === id} onClick={() => setId(i.id)}>{i.name}</button>)}
      </div>
      <Try key={id} id={id} back={industryPlans[id].stage[industryPlans[id].stage.length - 1]}><p className="spl__more"><Link className="vx-link" href={`/industries/${id}`}>More for {items.find((i) => i.id === id)!.name.toLowerCase()}</Link></p></Try>
    </div>
  );
};

/** Credentials: tick the documents, send the letter. */
export const RequestPack = ({ groups, email }: { groups: { title: string; items: string[] }[]; email: string }) => {
  const all = groups.flatMap((g) => g.items);
  const [on, setOn] = useState<string[]>([all[0], all[1], all[4]]);
  const picked = all.filter((x) => on.includes(x));
  const body = `Hello,\n\nWe're reviewing suppliers. Please send us:\n\n${picked.map((p) => `- ${p}`).join("\n")}\n\nKind regards,\n`;
  return (
    <div className="rqp">
      <div>
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend>{g.title}</legend>
            {g.items.map((x) => <label key={x}><input type="checkbox" checked={on.includes(x)} onChange={() => setOn(on.includes(x) ? on.filter((y) => y !== x) : on.concat(x))} /><span>{x}</span></label>)}
          </fieldset>
        ))}
      </div>
      <div className="rqp__letter">
        <div aria-live="polite">
          <p>To: {email}</p>
          <p>Hello,</p>
          <p>We&apos;re reviewing suppliers. Please send us:</p>
          <ul>{picked.map((x) => <li key={x}>{x}</li>)}{!picked.length && <li className="is-empty">Tick at least one document</li>}</ul>
          <p>Kind regards,</p>
          <p>Your name, your company</p>
        </div>
        {picked.length > 0 && <a className="vx-btn vx-btn--primary" href={`mailto:${email}?subject=${encodeURIComponent("Due diligence request")}&body=${encodeURIComponent(body)}`}>Open in your email</a>}
      </div>
    </div>
  );
};

/** Our work: what each part of a full case study has to prove, on an example page. */
export const Anatomy = ({ items }: { items: string[] }) => {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.4 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);
  // Reads through the page once.
  useEffect(() => {
    if (!auto || on === items.length - 1) return;
    const t = setTimeout(() => setOn((n) => n + 1), 2400);
    return () => clearTimeout(t);
  }, [auto, on, items.length]);
  const choose = (i: number) => { setAuto(false); setOn(i); };
  const part = (i: number, title: string, children: ReactNode, half?: boolean) => <section className={`${i === on ? "is-on" : ""}${half ? " is-half" : ""}`}><h6><i>{i + 1}</i>{title}</h6>{children}</section>;
  const phases: [string, string, number, number][] = [["Measure", "2 weeks", 0, 2], ["Build", "7 weeks", 2, 7], ["Side by side", "3 weeks", 9, 3]];
  const days: [string, number, number][] = [["Coats", 92, 38], ["Boots", 74, 33], ["Knitwear", 61, 24]];
  return (
    <div className="ana" ref={box}>
      <ol>{items.map((x, i) => <li key={x}><button type="button" aria-pressed={i === on} onClick={() => choose(i)} onMouseEnter={() => choose(i)}><i>{i + 1}</i>{x}</button></li>)}</ol>
      <div className="ana__page mk" aria-hidden="true">
        <header><span className="mk-two"><b>Fewer empty shelves in 14 stores</b><small>Retail, Canada. Example page with invented figures</small></span><Chip x="+Client approved" /></header>
        {part(0, "Challenge and scope", <p>Stores ordered by hand and ran out of winter stock in week three. <b>In scope:</b> 14 stores, 1,200 items. <b>Not in scope:</b> pricing.</p>)}
        {part(1, "Dates", <div className="ana__time">{phases.map(([a, b, from, len], i) => <span key={a} className={i === 1 ? "is-ink" : undefined} style={{ gridColumn: `${from + 1} / span ${len}` }}><b>{a}</b><small>{b}</small></span>)}<small>3 March</small><small>23 May</small></div>)}
        {part(2, "How it's built", <div className="ana__flow">{([["store", "Tills"], ["database", "Sales history"], ["brain", "Forecast"], ["user", "Buyer approves"], ["truck", "Order"]] as [IconName, string][]).map(([ic, t], i) => <span key={t} className={i === 3 ? "is-hot" : undefined}><i className="mk-tile"><Icon n={ic} /></i><small>{t}</small></span>)}</div>)}
        {part(3, "Baseline", <dl><div><dt>Days out of stock</dt><dd>227</dd></div><div><dt>Counted by</dt><dd>Client</dd></div><div><dt>Period</dt><dd>12 weeks</dd></div></dl>, true)}
        {part(4, "Outcome", <ul>{days.map(([a, x, y]) => <li key={a}><span>{a}</span><i><u style={{ width: `${x}%` }} /><u style={{ width: `${y}%` }} /></i><b>{y}</b></li>)}</ul>, true)}
        {part(5, "Reference", <div className="ana__ref"><Face name="Joan Pike" /><span className="mk-two"><b>Head of buying</b><small>Has agreed to take a call</small></span><i className="mk-btn"><Icon n="phone" />Arrange a call</i></div>)}
      </div>
    </div>
  );
};

/* Locations */
const DAY = 1440;
const zoneOffset = (zone: string, at: Date) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(at).map((x) => [x.type, +x.value]));
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(at.getTime() / 60000) * 60000) / 60000);
};
const clock = (m: number) => {
  const t = ((m % DAY) + DAY) % DAY, h = Math.floor(t / 60);
  return `${h % 12 || 12}:${String(t % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

/** Slide through a day and compare local times. The bars show nine to five, not confirmed opening hours. */
export const OfficeHours = ({ offices }: { offices: { city: string; zone: string; offset: number }[] }) => {
  const [rows, setRows] = useState(offices.map((o) => ({ ...o, you: false })));
  const [t, setT] = useState(11 * 60);
  useEffect(() => {
    const now = new Date(), base = zoneOffset(offices[0].zone, now), mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const next = offices.map((o) => ({ ...o, offset: zoneOffset(o.zone, now) - base, you: false }));
    if (mine && !next.some((n) => n.offset === zoneOffset(mine, now) - base)) next.push({ city: "Where you are", zone: mine, offset: zoneOffset(mine, now) - base, you: true });
    setRows(next);
  }, [offices]);
  const open = rows.filter((r) => { const l = (((t + r.offset) % DAY) + DAY) % DAY; return !r.you && l >= 540 && l < 1020; });
  return (
    <div className="ofh">
      <p className="ofh__say" aria-live="polite">At {clock(t)} in {offices[0].city}, {open.length ? <>it&apos;s daytime for <strong>{open.map((r) => r.city).join(" and ")}</strong>.</> : <><strong>it&apos;s after hours everywhere</strong>. Leave a message and we&apos;ll reply.</>}</p>
      <div className="ofh__rows">
        {rows.map((r) => {
          const start = (((540 - r.offset) % DAY) + DAY) % DAY, end = start + 480, l = (((t + r.offset) % DAY) + DAY) % DAY;
          const parts = end > DAY ? [[start, DAY], [0, end - DAY]] : [[start, end]];
          return (
            <div key={r.city} className={`${l >= 540 && l < 1020 ? "is-open" : ""}${r.you ? " is-you" : ""}`}>
              <b>{r.city}</b><strong>{clock(t + r.offset)}</strong>
              <span aria-hidden="true">{parts.map(([a, z]) => <i key={a} style={{ left: `${(a / DAY) * 100}%`, width: `${((z - a) / DAY) * 100}%` }} />)}</span>
            </div>
          );
        })}
        <u aria-hidden="true" style={{ "--t": t / DAY } as React.CSSProperties} />
        <input type="range" min={0} max={DAY - 15} step={15} value={t} onChange={(e) => setT(+e.target.value)} aria-label={`Time in ${offices[0].city}`} aria-valuetext={clock(t)} />
      </div>
      <p className="ld-sample">Drag across the day. The bars show nine to five in each city as a guide. Support hours are agreed in your contract.</p>
    </div>
  );
};

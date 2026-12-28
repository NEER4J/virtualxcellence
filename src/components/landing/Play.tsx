"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/i18n/Link";
import ShotTile from "@/components/mock/ShotTile";
import type { Shot } from "@/components/mock/shot-types";
import { Button } from "@/components/site/Button";
import type { credentials } from "@/content/en/pages/credentials";
import type { industries } from "@/content/en/pages/industries";
import type { locations } from "@/content/en/pages/locations";
import type { Backdrop } from "@/content/landing/types";
import { useUi } from "@/i18n/client";
import Rich from "@/i18n/Rich";
import { fill } from "@/i18n/text";
import Try from "./try/Try";
import Photo from "@/components/site/Photo";

/** Solutions overview: say what's going wrong, see where to start. */
export interface FinderAnswer { title: string; href: string; step: string; text: string; photo: Backdrop; links: { title: string; href: string }[] }
export const Finder = ({ asks, answers, start }: { asks: { text: string; to: number }[]; answers: FinderAnswer[]; /** "Start with" */ start: string }) => {
  const ui = useUi();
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
          <span>{start}</span>
          <h3>{a.title}</h3>
          <p><strong>{a.step}.</strong> {a.text}</p>
          <p className="fnd__links">{a.links.map((l) => <Link key={l.href} href={l.href}>{l.title}</Link>)}</p>
          <Button href={a.href}>{ui.seeHow}</Button>
        </div>
      </div>
    </div>
  );
};

/** Industries overview: the working tool of each sector, one at a time. */
export const SectorPlay = ({ items, t }: { items: { id: string; name: string }[]; t: Pick<typeof industries.play, "choose" | "more"> }) => {
  const [id, setId] = useState(items[0].id);
  return (
    <div className="spl">
      <div className="spl__tabs" role="group" aria-label={t.choose}>
        {items.map((i) => <button key={i.id} type="button" aria-pressed={i.id === id} onClick={() => setId(i.id)}>{i.name}</button>)}
      </div>
      <Try key={id} id={id}><p className="spl__more"><Link className="vx-link" href={`/industries/${id}`}>{fill(t.more, { name: items.find((i) => i.id === id)!.name.toLowerCase() })}</Link></p></Try>
    </div>
  );
};

/** Credentials: tick the documents, send the letter. */
export const RequestPack = ({ groups, email, t }: { groups: { title: string; items: string[] }[]; email: string; t: typeof credentials.request.letter }) => {
  const all = groups.flatMap((g) => g.items);
  const [on, setOn] = useState<string[]>([all[0], all[1], all[4]]);
  const picked = all.filter((x) => on.includes(x));
  const body = `${t.hello}\n\n${t.ask}\n\n${picked.map((p) => `- ${p}`).join("\n")}\n\n${t.regards}\n`;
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
          <p>{fill(t.to, { email })}</p>
          <p>{t.hello}</p>
          <p>{t.ask}</p>
          <ul>{picked.map((x) => <li key={x}>{x}</li>)}{!picked.length && <li className="is-empty">{t.empty}</li>}</ul>
          <p>{t.regards}</p>
          <p>{t.sign}</p>
        </div>
        {picked.length > 0 && <a className="vx-btn vx-btn--primary" href={`mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`}>{t.open}</a>}
      </div>
    </div>
  );
};

/** Our work: what each part of a full case study has to prove, with an example of each. */
export const Anatomy = ({ items, shots, note }: { items: string[]; shots: Shot[]; note: string }) => {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.4 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);
  // Goes through the parts once.
  useEffect(() => {
    if (!auto || on === items.length - 1) return;
    const t = setTimeout(() => setOn((n) => n + 1), 2800);
    return () => clearTimeout(t);
  }, [auto, on, items.length]);
  const choose = (i: number) => { setAuto(false); setOn(i); };
  return (
    <div className="ana" ref={box}>
      <ol>{items.map((x, i) => <li key={x}><button type="button" aria-pressed={i === on} onClick={() => choose(i)} onMouseEnter={() => choose(i)}><i>{i + 1}</i>{x}</button></li>)}</ol>
      <ShotTile key={on} v={shots[on]} />
      <p className="ld-sample">{note}</p>
    </div>
  );
};

/* Locations */
const DAY = 1440;
const zoneOffset = (zone: string, at: Date) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(at).map((x) => [x.type, +x.value]));
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(at.getTime() / 60000) * 60000) / 60000);
};
const clock = (m: number, t: { am: string; pm: string }) => {
  const at = ((m % DAY) + DAY) % DAY, h = Math.floor(at / 60);
  return fill(h < 12 ? t.am : t.pm, { time: `${h % 12 || 12}:${String(at % 60).padStart(2, "0")}` });
};

/** The time and day in a city now. Empty until the page has loaded, because the page itself may have been stored for a while. */
export const LocalTime = ({ zone, t, lang }: { zone: string; t: { am: string; pm: string }; lang: string }) => {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  if (!now) return <span className="now" aria-hidden="true"><strong>&nbsp;</strong><small>&nbsp;</small></span>;
  const minutes = Math.floor(now.getTime() / 60000) + zoneOffset(zone, now);
  return (
    <span className="now">
      <strong>{clock(minutes, t)}</strong>
      <small>{new Intl.DateTimeFormat(`${lang}-u-nu-latn-ca-gregory`, { timeZone: zone, weekday: "long", day: "numeric", month: "long" }).format(now)}</small>
    </span>
  );
};

/** Slide through a day and compare local times. The bars show nine to five, not confirmed opening hours. */
export const OfficeHours = ({ offices, t, and }: { offices: { city: string; zone: string; offset: number }[]; t: typeof locations.hours; /** "{a} and {b}" */ and: string }) => {
  const [rows, setRows] = useState(offices.map((o) => ({ ...o, you: false })));
  const [at, setAt] = useState(11 * 60);
  useEffect(() => {
    const now = new Date(), base = zoneOffset(offices[0].zone, now), mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const next = offices.map((o) => ({ ...o, offset: zoneOffset(o.zone, now) - base, you: false }));
    if (mine && !next.some((n) => n.offset === zoneOffset(mine, now) - base)) next.push({ city: t.you, zone: mine, offset: zoneOffset(mine, now) - base, you: true });
    setRows(next);
  }, [offices, t.you]);
  const open = rows.filter((r) => { const l = (((at + r.offset) % DAY) + DAY) % DAY; return !r.you && l >= 540 && l < 1020; });
  const now = { time: clock(at, t), city: offices[0].city };
  return (
    <div className="ofh">
      <p className="ofh__say" aria-live="polite">{open.length ? <Rich text={fill(t.open, now)} slots={{ cities: <strong>{open.map((r) => r.city).reduce((a, b) => fill(and, { a, b }))}</strong> }} /> : <Rich text={fill(t.shut, now)} slots={{ closed: <strong>{t.closed}</strong> }} />}</p>
      <div className="ofh__rows">
        {rows.map((r) => {
          const start = (((540 - r.offset) % DAY) + DAY) % DAY, end = start + 480, l = (((at + r.offset) % DAY) + DAY) % DAY;
          const parts = end > DAY ? [[start, DAY], [0, end - DAY]] : [[start, end]];
          return (
            <div key={r.city} className={`${l >= 540 && l < 1020 ? "is-open" : ""}${r.you ? " is-you" : ""}`}>
              <b>{r.city}</b><strong>{clock(at + r.offset, t)}</strong>
              <span aria-hidden="true">{parts.map(([a, z]) => <i key={a} style={{ insetInlineStart: `${(a / DAY) * 100}%`, width: `${((z - a) / DAY) * 100}%` }} />)}</span>
            </div>
          );
        })}
        <u aria-hidden="true" style={{ "--t": at / DAY } as React.CSSProperties} />
        <input type="range" min={0} max={DAY - 15} step={15} value={at} onChange={(e) => setAt(+e.target.value)} aria-label={fill(t.slider, { city: offices[0].city })} aria-valuetext={now.time} />
      </div>
      <p className="ld-sample">{t.note}</p>
    </div>
  );
};

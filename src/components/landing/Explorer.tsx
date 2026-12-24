"use client";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/site/Icons";
import type { Backdrop, ScreenFeature } from "@/content/landing/types";
import AppWindow from "@/components/mock/AppWindow";
import type { AppSpec } from "@/components/mock/types";
import Photo from "@/components/site/Photo";

const STEP = 7000;

/** Tabs across the top, one large screen below. Moves on by itself until someone takes over. */
const Explorer = ({ app, items, back }: { app: AppSpec; items: ScreenFeature[]; back: Backdrop }) => {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const f = items[on];

  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAuto(true); seen.disconnect(); } }, { threshold: 0.35 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setOn((n) => (n + 1) % items.length), STEP);
    return () => clearTimeout(t);
  }, [auto, on, items.length]);

  useEffect(() => {
    const tab = strip.current?.children[on] as HTMLElement | undefined;
    if (tab && strip.current) strip.current.scrollTo({ left: tab.offsetLeft - 24, behavior: "smooth" });
  }, [on]);

  const choose = (n: number) => { setAuto(false); setOn(n); };
  const keys = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (on + step + items.length) % items.length;
    choose(next);
    (strip.current?.children[next] as HTMLElement)?.focus();
  };

  return (
    <div className="xp" ref={box}>
      <div className="xp__top">
        <div className="xp__tabs" role="tablist" ref={strip} onKeyDown={keys}>
          {items.map((i, n) => (
            <button key={i.title} type="button" role="tab" id={`tab-${n}`} aria-selected={n === on} aria-controls="xp-panel" tabIndex={n === on ? 0 : -1} className={n === on && auto ? "is-timed" : undefined} onClick={() => choose(n)}>{i.title}</button>
          ))}
        </div>
        <button type="button" className="xp__play" aria-label={auto ? "Stop moving between tabs" : "Move between tabs automatically"} onClick={() => setAuto(!auto)}>{auto ? <PauseIcon /> : <PlayIcon />}</button>
      </div>
      <div className="xp__stage" role="tabpanel" id="xp-panel" aria-labelledby={`tab-${on}`}>
        <Photo src={back.src} focus={back.focus} />
        <div className="xp__text" key={`t${on}`}>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          {f.items && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}
        </div>
        <div className="xp__screen" key={`s${on}`}><AppWindow app={app} spec={f.win} main={f.main} /></div>
      </div>
    </div>
  );
};

export default Explorer;

"use client";
import { useEffect, useRef, useState } from "react";
import type { ScreenFeature } from "@/content/landing/types";
import Screen from "./Screen";
import Photo from "@/components/site/Photo";

/** The text scrolls past while one large screen stays put and changes with it. */
const Scrolly = ({ app, items, photos }: { app: string; items: ScreenFeature[]; photos: string[] }) => {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const nav = items.map((i) => i.title);

  useEffect(() => {
    const steps = Array.from(list.current?.children || []);
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(steps.indexOf(e.target))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="sc">
      <ol className="sc__text" ref={list}>
        {items.map((f, i) => (
          <li key={f.title} className={i === on ? "is-on" : undefined}>
            <i>{i + 1}</i>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            {f.items && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}
            <div className="sc__small"><Photo src={photos[i % photos.length]} /><Screen app={app} nav={nav} on={i} title={f.title} spec={f.screen} /></div>
          </li>
        ))}
      </ol>
      <div className="sc__stage" aria-hidden="true">
        {photos.map((p, i) => <Photo key={p} src={p} sizes="60vw" className={i === on % photos.length ? "is-on" : undefined} />)}
        <div key={on}><Screen app={app} nav={nav} on={on} title={items[on].title} spec={items[on].screen} /></div>
        <p>{items.map((f, i) => <b key={f.title} className={i <= on ? "is-on" : undefined} />)}</p>
      </div>
    </div>
  );
};

export default Scrolly;

"use client";
import { useEffect, useRef, useState } from "react";
import ShotTile from "@/components/mock/ShotTile";
import { Scene, ShotCard } from "@/components/mock/Shots";
import type { FeatureSpec } from "@/content/landing/types";

/** The text scrolls past while one mockup stays put and changes with it. */
const Scrolly = ({ items }: { items: FeatureSpec[] }) => {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);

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
            <ShotTile v={f.visual} className="sc__small" />
          </li>
        ))}
      </ol>
      <div className="sc__stage shot" aria-hidden="true">
        {items.map((f, i) => <span key={f.title} className={i === on ? "sc__scene is-on" : "sc__scene"}><Scene bg={f.visual.bg} /></span>)}
        <div key={on} className="sc__card"><ShotCard v={items[on].visual} /></div>
        <p>{items.map((f, i) => <b key={f.title} className={i <= on ? "is-on" : undefined} />)}</p>
      </div>
    </div>
  );
};

export default Scrolly;

"use client";
import { useState } from "react";
import { ArrowIcon } from "@/components/site/Icons";
import Visual from "./Visual";
import type { Backdrop, FeatureSpec } from "@/content/landing/types";

/** List of features beside one large picture. Choosing a feature swaps the picture. */
const Tabs = ({ items, back }: { items: FeatureSpec[]; back: Backdrop }) => {
  const [on, setOn] = useState(0);
  return (
    <div className="ld-tabs">
      <ul>
        {items.map((f, i) => (
          <li key={f.title} className={i === on ? "is-on" : undefined}>
            <h3><button type="button" aria-expanded={i === on} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>{f.title}<ArrowIcon /></button></h3>
            <div><p>{f.text}</p>{f.items && <ul>{f.items.map((x) => <li key={x}>{x}</li>)}</ul>}</div>
          </li>
        ))}
      </ul>
      <div className="ld-tabs__stage">
        <img src={back.src} alt="" loading="lazy" style={{ objectPosition: back.focus }} />
        <div key={on}><Visual v={items[on].visual} /></div>
      </div>
    </div>
  );
};

export default Tabs;

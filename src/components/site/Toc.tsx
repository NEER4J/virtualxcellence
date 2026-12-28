"use client";
import { useUi } from "@/i18n/client";
import { useEffect, useState } from "react";

/** Contents list beside a long page. Marks the section being read. */
const Toc = ({ items }: { items: { id: string; label: string }[] }) => {
  const [current, setCurrent] = useState(items[0]?.id);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-10% 0px -75% 0px" },
    );
    items.forEach((i) => {
      const heading = document.getElementById(i.id);
      if (heading) seen.observe(heading);
    });
    return () => seen.disconnect();
  }, [items]);
  return (
    <nav className="vx-toc" aria-labelledby="toc-title">
      <h2 id="toc-title">{useUi().onThisPage}</h2>
      {items.map((i) => <a key={i.id} href={`#${i.id}`} aria-current={i.id === current ? "true" : undefined}>{i.label}</a>)}
    </nav>
  );
};

export default Toc;

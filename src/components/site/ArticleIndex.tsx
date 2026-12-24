"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export interface IndexItem { slug: string; title: string; description: string; topic: string; label: string; minutes: number }

const FIRST = 12;

/** Every article with a search box and topic filter. All links stay in the page, so search engines see them too. */
const ArticleIndex = ({ items, topics }: { items: IndexItem[]; topics: { key: string; title: string }[] }) => {
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(items.filter((a) => (!topic || a.topic === topic) && words.every((w) => `${a.title} ${a.description} ${a.label}`.toLowerCase().includes(w))).map((a) => a.slug));
  }, [items, topic, query]);
  const open = all || Boolean(query);
  let place = 0;

  return (
    <div className="aix">
      <div className="aix__bar">
        <label><span className="sr-only">Search articles</span><input type="search" placeholder="Search, for example invoices or Law 25" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <div role="group" aria-label="Filter by topic">
          {[{ key: "", title: "All" }, ...topics].map((t) => <button key={t.key} type="button" aria-pressed={topic === t.key} onClick={() => { setTopic(t.key); setAll(false); }}>{t.title}</button>)}
        </div>
      </div>
      <p className="aix__count" aria-live="polite">{shown.size === 0 ? "Nothing matches. Try a shorter word." : `${shown.size} ${shown.size === 1 ? "article" : "articles"}`}</p>
      <ul>
        {items.map((a) => {
          const match = shown.has(a.slug);
          if (match) place += 1;
          return (
            <li key={a.slug} hidden={!match || (!open && place > FIRST)}>
              <Link href={`/insights/${a.slug}`}><small>{a.label} · {a.minutes} min</small><h3>{a.title}</h3><p>{a.description}</p></Link>
            </li>
          );
        })}
      </ul>
      {!open && shown.size > FIRST && <button type="button" className="vx-btn vx-btn--soft" onClick={() => setAll(true)}>Show all {shown.size}</button>}
    </div>
  );
};

export default ArticleIndex;

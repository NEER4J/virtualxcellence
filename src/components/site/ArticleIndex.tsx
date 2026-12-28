"use client";
import Link from "@/i18n/Link";
import { useMemo, useState } from "react";
import type { insights } from "@/content/en/pages/insights";
import { useLocale } from "@/i18n/client";
import { count, fill } from "@/i18n/text";

export interface IndexItem { slug: string; title: string; description: string; topic: string; label: string; /** "7 min" */ time: string }

const FIRST = 12;

/** Every article with a search box and topic filter. All links stay in the page, so search engines see them too. */
const ArticleIndex = ({ items, topics, t }: { items: IndexItem[]; topics: { key: string; title: string }[]; t: (typeof insights)["index"] }) => {
  const locale = useLocale();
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
        <label><span className="sr-only">{t.search}</span><input type="search" placeholder={t.hint} value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <div role="group" aria-label={t.filter}>
          {[{ key: "", title: t.all }, ...topics].map((x) => <button key={x.key} type="button" aria-pressed={topic === x.key} onClick={() => { setTopic(x.key); setAll(false); }}>{x.title}</button>)}
        </div>
      </div>
      <p className="aix__count" aria-live="polite">{shown.size === 0 ? t.none : count(locale, t.articles, shown.size)}</p>
      <ul>
        {items.map((a) => {
          const match = shown.has(a.slug);
          if (match) place += 1;
          return (
            <li key={a.slug} hidden={!match || (!open && place > FIRST)}>
              <Link href={`/insights/${a.slug}`}><small>{a.label} · {a.time}</small><h3>{a.title}</h3><p>{a.description}</p></Link>
            </li>
          );
        })}
      </ul>
      {!open && shown.size > FIRST && <button type="button" className="vx-btn vx-btn--soft" onClick={() => setAll(true)}>{fill(t.more, { n: shown.size })}</button>}
    </div>
  );
};

export default ArticleIndex;

"use client";
import { useMemo, useState } from "react";
import { Icon } from "@/components/mock/kit";
import { roles, search, type Library, type Role } from "@/components/site/lab/search";
import { useLocale, useUi } from "@/i18n/client";
import { count, fill } from "@/i18n/text";

/** A question box on a picture: who is asking, the question, and one answer with its source. */
const AskBox = ({ library: { examples, passages } }: { library: Library }) => {
  const locale = useLocale(), t = useUi().ask;
  const [draft, setDraft] = useState(examples[0]);
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("manager");
  const { hits, hidden } = useMemo(() => search(passages, query, role), [passages, query, role]);
  const top = hits[0]?.passage;
  const ask = (q: string) => { setDraft(q); setQuery(q); };

  return (
    <div className="ask">
      <div className="ask__role" role="group" aria-label={t.as}>{roles.map((x) => <button key={x} type="button" aria-pressed={x === role} onClick={() => setRole(x)}>{t.roles[x]}</button>)}</div>
      <form className="ask__find" onSubmit={(e) => { e.preventDefault(); setQuery(draft); }}>
        <input type="search" aria-label={t.question} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t.hint} />
        <button type="submit" aria-label={t.send}><Icon n="search" /></button>
      </form>
      <div className="ask__card" aria-live="polite">
        <p key={(top?.id || "none") + role}>{top ? top.text : t.none}</p>
        <small><Icon n={top ? "file" : "lock"} />{top ? fill(t.source, { source: top.source, section: top.section }) : hidden ? count(locale, t.hidden, hidden) : t.tryOne}</small>
      </div>
      <p className="ask__try">{examples.filter((x) => x !== query).map((x) => <button key={x} type="button" onClick={() => ask(x)}>{x}</button>)}</p>
    </div>
  );
};

export default AskBox;

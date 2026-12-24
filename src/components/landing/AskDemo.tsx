"use client";
import { useMemo, useState } from "react";
import { Icon } from "@/components/mock/kit";
import { search, type Role } from "@/components/site/lab/search";

const examples = ["How do salary increases work?", "What is the hotel limit?", "I lost my laptop"];
const roles: [Role, string][] = [["employee", "Employee"], ["manager", "Manager"], ["finance", "Finance"]];

/** A question box on a picture: who is asking, the question, and one answer with its source. */
const AskDemo = () => {
  const [draft, setDraft] = useState(examples[0]);
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("manager");
  const { hits, hidden } = useMemo(() => search(query, role), [query, role]);
  const top = hits[0]?.passage;
  const ask = (q: string) => { setDraft(q); setQuery(q); };

  return (
    <div className="ask">
      <div className="ask__role" role="group" aria-label="Ask as">{roles.map(([value, label]) => <button key={value} type="button" aria-pressed={value === role} onClick={() => setRole(value)}>{label}</button>)}</div>
      <form className="ask__find" onSubmit={(e) => { e.preventDefault(); setQuery(draft); }}>
        <input type="search" aria-label="Your question" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Travel, leave, pay or security" />
        <button type="submit" aria-label="Ask"><Icon n="search" /></button>
      </form>
      <div className="ask__card" aria-live="polite">
        <p key={(top?.id || "none") + role}>{top ? top.text : "Nothing you're allowed to see answers that."}</p>
        <small><Icon n={top ? "file" : "lock"} />{top ? `${top.source}, ${top.section}` : hidden ? `${hidden} passages are hidden from this role` : "Try one of the questions below"}</small>
      </div>
      <p className="ask__try">{examples.filter((x) => x !== query).map((x) => <button key={x} type="button" onClick={() => ask(x)}>{x}</button>)}</p>
    </div>
  );
};

export default AskDemo;

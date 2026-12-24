"use client";
import { useMemo, useState } from "react";
import { ArrowIcon } from "@/components/site/Icons";
import { search, type Role } from "@/components/site/lab/search";

const examples = ["How do salary increases work?", "What is the hotel limit?", "I lost my laptop"];
const roles: { value: Role; label: string }[] = [
  { value: "employee", label: "Employee" },
  { value: "manager", label: "Manager" },
  { value: "finance", label: "Finance" },
];

const AskDemo = () => {
  const [draft, setDraft] = useState(examples[0]);
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("manager");
  const { hits, hidden } = useMemo(() => search(query, role), [query, role]);
  const top = hits[0]?.passage;
  const ask = (q: string) => { setDraft(q); setQuery(q); };

  return (
    <div className="lp-ask">
      <form onSubmit={(e) => { e.preventDefault(); setQuery(draft); }}>
        <input type="search" aria-label="Your question" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about travel, leave, pay or security" />
        <button type="submit" aria-label="Ask"><ArrowIcon /></button>
      </form>
      <div className="lp-ask__role" role="group" aria-label="Signed in as">
        <span>Signed in as</span>
        {roles.map((r) => (
          <button key={r.value} type="button" aria-pressed={r.value === role} onClick={() => setRole(r.value)}>{r.label}</button>
        ))}
      </div>
      <div className="lp-ask__answer" aria-live="polite">
        {top ? (
          <>
            <p>{top.text}</p>
            <small>Source: {top.source}, section {top.section}</small>
          </>
        ) : (
          <>
            <p>Nothing you&apos;re allowed to see answers that.</p>
            <small>{hidden > 0 ? `${hidden} passages are hidden from this role. Try signing in as Manager.` : "Try one of the examples below."}</small>
          </>
        )}
      </div>
      <div className="lp-ask__try">
        {examples.map((x) => <button key={x} type="button" onClick={() => ask(x)}>{x}</button>)}
      </div>
    </div>
  );
};

export default AskDemo;

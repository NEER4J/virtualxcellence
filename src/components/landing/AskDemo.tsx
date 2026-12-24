"use client";
import { useMemo, useState } from "react";
import { Chip, Face, Icon } from "@/components/mock/kit";
import { Highlight } from "@/components/site/lab/KnowledgeSearch";
import { search, tokenize, type Role } from "@/components/site/lab/search";

const examples = ["How do salary increases work?", "What is the hotel limit?", "I lost my laptop"];
const roles: { value: Role; label: string; who: string }[] = [
  { value: "employee", label: "Employee", who: "Ines Duarte" },
  { value: "manager", label: "Manager", who: "Omar Haddad" },
  { value: "finance", label: "Finance", who: "Rina Shah" },
];

const AskDemo = () => {
  const [draft, setDraft] = useState(examples[0]);
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("manager");
  const { hits, hidden } = useMemo(() => search(query, role), [query, role]);
  const top = hits[0]?.passage, me = roles.find((r) => r.value === role)!;
  const ask = (q: string) => { setDraft(q); setQuery(q); };

  return (
    <div className="lp-ask mk">
      <div className="mk-panel">
        <div className="mk-head"><i className="mk-tile"><Icon n="book" /></i><span className="mk-two"><b>Policy library</b><small>Answers only from what you may read</small></span>
          <span className="lp-ask__role" role="group" aria-label="Signed in as">{roles.map((r) => <button key={r.value} type="button" aria-pressed={r.value === role} onClick={() => setRole(r.value)}>{r.label}</button>)}</span>
        </div>
        <div className="lp-ask__talk" aria-live="polite">
          <div className="lp-ask__q"><p>{query}</p><Face name={me.who} /></div>
          <div className="lp-ask__a">
            <i className="mk-face is-ai"><Icon n="spark" /></i>
            <div>
              {top ? (
                <>
                  <p><Highlight text={top.text} terms={tokenize(query)} /></p>
                  <span className="mk-src"><Icon n="file" /><b>{top.source}</b>Section {top.section}</span>
                </>
              ) : (
                <>
                  <p>Nothing you&apos;re allowed to see answers that.</p>
                  <span className="mk-src"><Icon n="lock" />{hidden > 0 ? `${hidden} passages are hidden from this role. Try Manager.` : "Try one of the examples below."}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="lp-ask__try">{examples.map((x) => <button key={x} type="button" onClick={() => ask(x)}>{x}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); setQuery(draft); }}>
          <input type="search" aria-label="Your question" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about travel, leave, pay or security" />
          <button type="submit" aria-label="Ask"><Icon n="send" /></button>
        </form>
        <p className="lp-ask__state"><Chip x={top ? "+Source found" : "!No access"} /><span>{hidden ? `${hidden} passages hidden from ${me.label.toLowerCase()}s` : "Nothing hidden from this role"}</span></p>
      </div>
    </div>
  );
};

export default AskDemo;

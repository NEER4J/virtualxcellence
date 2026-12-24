"use client";
import { useMemo, useState } from "react";
import { Chip, Face, Icon } from "@/components/mock/kit";
import { MIN_SCORE, passages, search, tokenize, type Role } from "./search";

const roles: { value: Role; label: string; who: string }[] = [
  { value: "employee", label: "Employee", who: "Ines Duarte" },
  { value: "manager", label: "Manager", who: "Omar Haddad" },
  { value: "finance", label: "Finance", who: "Rina Shah" },
];
const examples = ["What is the hotel limit?", "I lost my laptop", "How do salary increases work?", "Can I bring my dog to work?"];

export const Highlight = ({ text, terms }: { text: string; terms: string[] }) => (
  <>
    {text.split(/([A-Za-z0-9]+)/).map((part, i) => {
      const [t] = tokenize(part);
      return t && terms.includes(t) ? <mark key={i}>{part}</mark> : part;
    })}
  </>
);

const KnowledgeSearch = () => {
  const [query, setQuery] = useState(examples[2]);
  const [role, setRole] = useState<Role>("employee");
  const { hits, searched, hidden } = useMemo(() => search(query, role), [query, role]);
  const terms = useMemo(() => tokenize(query), [query]);
  const asked = query.trim().length > 0, me = roles.find((r) => r.value === role)!;
  const steps: [string, string][] = [
    [`Signed in as ${me.label.toLowerCase()}`, me.who],
    [`${searched} of ${passages.length} passages allowed`, hidden ? `${hidden} removed before the search` : "Nothing hidden from this role"],
    [`${asked ? hits.length : 0} above the pass mark`, `Relevance of at least ${MIN_SCORE}`],
  ];

  return (
    <div className="lab mk">
      <div className="mk-panel">
        <div className="mk-head"><i className="mk-tile"><Icon n="book" /></i><span className="mk-two"><b>Policy library</b><small>Fictional company, {passages.length} passages</small></span><span className="mk-right"><Chip x="+Running in your browser" /></span></div>
        <div className="lab__cols">
          <div className="lab__in">
            <label className="lab__search"><span>Ask the policy library</span><span><Icon n="search" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Travel, leave, pay or security" /></span></label>
            <fieldset><legend>Signed in as</legend>{roles.map((r) => <button key={r.value} type="button" aria-pressed={r.value === role} onClick={() => setRole(r.value)}><Face name={r.who} /><span className="mk-two"><b>{r.label}</b><small>{r.who}</small></span></button>)}</fieldset>
            <div className="lab__try" role="group" aria-label="Example questions"><p>Try one of these</p>{examples.map((x) => <button type="button" key={x} aria-pressed={x === query} onClick={() => setQuery(x)}>{x}<Icon n="right" /></button>)}</div>
          </div>
          <div className="lab__out" aria-live="polite">
            <h3>{!asked ? "Type a question to begin" : hits.length ? `${hits.length} ${hits.length === 1 ? "passage" : "passages"} found` : "No answer in documents you can see"}</h3>
            {hits.map(({ passage, score }, i) => (
              <article key={passage.id} className={i ? undefined : "is-top"}>
                <p className="lab__src"><i className="mk-tile"><Icon n="file" /></i><span className="mk-two"><b>{passage.source}</b><small>Section {passage.section}</small></span><span className="lab__score"><small>Relevance {score.toFixed(1)}</small><i><u style={{ width: `${Math.min(100, score * 14)}%` }} /></i></span></p>
                <p><Highlight text={passage.text} terms={terms} /></p>
              </article>
            ))}
            {asked && !hits.length && <article className="is-none"><p className="lab__src"><i className="mk-tile"><Icon n="search" /></i><span className="mk-two"><b>Nothing to answer from</b><small>So nothing is made up</small></span></p><p>No passage this person may read is relevant enough, so the assistant says so instead of guessing.</p><p className="lab__next">{hidden > 0 && role !== "manager" && <button type="button" onClick={() => setRole("manager")}><Icon n="user" />Ask again as a manager</button>}<button type="button" onClick={() => setQuery(examples[0])}><Icon n="search" />Ask about hotels instead</button></p></article>}
            {hidden > 0 && <p className="lab__lock"><Icon n="lock" /><span><b>{hidden} passages are hidden from this role.</b> They were removed before the search ran, so they can&apos;t leak into an answer.</span></p>}
            <ol className="lab__how" aria-label="How the answer was found">{steps.map(([a, b], i) => <li key={i}><i>{i + 1}</i><span className="mk-two"><b>{a}</b><small>{b}</small></span></li>)}</ol>
          </div>
        </div>
        <div className="mk-foot"><span className="is-wrap">This shows the search step only. In a full system, a language model writes the answer from these passages and cites them.</span></div>
      </div>
    </div>
  );
};

export default KnowledgeSearch;

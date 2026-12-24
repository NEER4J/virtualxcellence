"use client";
import { useMemo, useState } from "react";
import { search, tokenize, type Role } from "./search";

const roles: { value: Role; label: string }[] = [
  { value: "employee", label: "Employee" },
  { value: "manager", label: "Manager" },
  { value: "finance", label: "Finance" },
];
const examples = ["What is the hotel limit?", "I lost my laptop", "How do salary increases work?", "Can I bring my dog to work?"];

const Highlight = ({ text, terms }: { text: string; terms: string[] }) => (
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

  return (
    <div className="vx-demo">
      <div className="vx-demo__in">
        <label className="vx-field">
          <span>Ask the policy library</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="vx-field">
          <span>Signed in as</span>
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {roles.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
        </label>
        <div className="try" role="group" aria-label="Example questions">
          {examples.map((x) => <button type="button" key={x} onClick={() => setQuery(x)}>{x}</button>)}
        </div>
      </div>
      <div className="vx-demo__out" aria-live="polite">
        <h3>{!query.trim() ? "Type a question to begin" : hits.length ? "Passages found" : "No answer found in documents you can see"}</h3>
        {hits.map(({ passage, score }) => (
          <div className="vx-hit" key={passage.id}>
            <div className="src">{passage.source}, {passage.section}<span>Relevance {score.toFixed(1)}</span></div>
            <p><Highlight text={passage.text} terms={terms} /></p>
          </div>
        ))}
        {query.trim() && !hits.length && <p>The search returns nothing below a minimum relevance, so the assistant has no material to guess from.</p>}
        <p className="vx-note">
          Searched {searched} passages as {roles.find((r) => r.value === role)?.label}.{" "}
          {hidden > 0 ? `${hidden} more were excluded by access rules before the search ran.` : ""}
        </p>
      </div>
      <p className="vx-demo__about">Runs live in your browser on a fictional policy library. It shows the search step only. In a full system, a language model writes the answer from these passages and cites them.</p>
    </div>
  );
};

export default KnowledgeSearch;

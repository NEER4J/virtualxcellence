"use client";
import { useMemo, useState } from "react";
import Out from "@/components/landing/try/Out";
import { Icon } from "@/components/mock/kit";
import { Ic, Rows, Two } from "@/components/mock/Shots";
import { passages, search, type Role } from "./search";

const roles: [Role, string][] = [["employee", "Employee"], ["manager", "Manager"], ["finance", "Finance"]];
const examples = ["How do salary increases work?", "What is the hotel limit?", "I lost my laptop"];

const KnowledgeSearch = () => {
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("employee");
  const { hits, searched } = useMemo(() => search(query, role), [query, role]);
  const boss = useMemo(() => role !== "manager" && search(query, "manager").hits.length > 0, [query, role]);
  const top = hits[0]?.passage, asked = query.trim().length > 0;

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <label className="lab__find"><span>Your question</span><span><Icon n="search" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Travel, leave, pay or security" /></span></label>
          <div className="lab__try" role="group" aria-label="Example questions">{examples.map((x) => <button type="button" key={x} aria-pressed={x === query} onClick={() => setQuery(x)}>{x}</button>)}</div>
          <fieldset><legend>Signed in as</legend><div>{roles.map(([value, label]) => <button key={value} type="button" aria-pressed={value === role} onClick={() => setRole(value)}>{label}</button>)}</div></fieldset>
          <p className="try__note">This shows the search step only. In a full system, a language model writes the answer from these passages and cites them.</p>
        </div>
        <Out bg="haze">
          <div className="lab__result" aria-live="polite">
            {top ? (
              <><div className="sh-who"><Ic n="file" tone="mint" /><Two a={top.source} b={`Section ${top.section}`} /></div><p className="lab__quote">{top.text}</p></>
            ) : (
              <><div className="sh-who"><Ic n={asked ? "lock" : "search"} tone="rose" /><Two a={asked ? "No answer" : "Ask a question"} b={asked ? "So nothing is made up" : "Or choose an example"} /></div><p className="lab__quote">{asked ? "Nothing this person may read answers that." : "The answer and its source appear here."}</p></>
            )}
            <Rows r={[["Passages this person may read", `${searched} of ${passages.length}`]]} />
            {asked && !top && boss && <button type="button" className="sh-btn" onClick={() => setRole("manager")}>Ask as a manager</button>}
          </div>
        </Out>
      </div>
    </div>
  );
};

export default KnowledgeSearch;

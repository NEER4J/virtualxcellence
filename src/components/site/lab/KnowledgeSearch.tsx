"use client";
import { useMemo, useState } from "react";
import Out from "@/components/landing/try/Out";
import { Icon } from "@/components/mock/kit";
import { Ic, Rows, Two } from "@/components/mock/Shots";
import { useUi } from "@/i18n/client";
import { fill } from "@/i18n/text";
import { roles, search, type Library, type Role } from "./search";

const KnowledgeSearch = ({ library: { examples, passages } }: { library: Library }) => {
  const { ask, tool, lab: { search: t } } = useUi();
  const [query, setQuery] = useState(examples[0]);
  const [role, setRole] = useState<Role>("employee");
  const { hits, searched } = useMemo(() => search(passages, query, role), [passages, query, role]);
  const boss = useMemo(() => role !== "manager" && search(passages, query, "manager").hits.length > 0, [passages, query, role]);
  const top = hits[0]?.passage, asked = query.trim().length > 0, no = asked ? t.none : t.empty;

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <label className="lab__find"><span>{ask.question}</span><span><Icon n="search" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ask.hint} /></span></label>
          <div className="lab__try" role="group" aria-label={t.examples}>{examples.map((x) => <button type="button" key={x} aria-pressed={x === query} onClick={() => setQuery(x)}>{x}</button>)}</div>
          <fieldset><legend>{ask.signedIn}</legend><div>{roles.map((x) => <button key={x} type="button" aria-pressed={x === role} onClick={() => setRole(x)}>{ask.roles[x]}</button>)}</div></fieldset>
          <p className="try__note">{t.note}</p>
        </div>
        <Out bg="haze">
          <div className="lab__result" aria-live="polite">
            {top ? (
              <><div className="sh-who"><Ic n="file" tone="mint" /><Two a={top.source} b={fill(t.section, { section: top.section })} /></div><p className="lab__quote">{top.text}</p></>
            ) : (
              <><div className="sh-who"><Ic n={asked ? "lock" : "search"} tone="rose" /><Two a={no.title} b={no.small} /></div><p className="lab__quote">{no.text}</p></>
            )}
            <Rows r={[[t.readable, fill(tool.score, { n: searched, total: passages.length })]]} />
            {asked && !top && boss && <button type="button" className="sh-btn" onClick={() => setRole("manager")}>{t.asManager}</button>}
          </div>
        </Out>
      </div>
    </div>
  );
};

export default KnowledgeSearch;

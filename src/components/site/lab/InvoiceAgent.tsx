"use client";
import { useState } from "react";
import Out from "@/components/landing/try/Out";
import { Icon } from "@/components/mock/kit";
import { brief, decide, invoices, money } from "./invoices";

const InvoiceAgent = () => {
  const [limit, setLimit] = useState(5000);
  const [confidence, setConfidence] = useState(90);
  const rules = { limit, confidence };
  const results = invoices.map((i) => ({ i, why: brief(i, rules), ok: !decide(i, rules).length }));
  const posted = results.filter((r) => r.ok), sum = posted.reduce((a, r) => a + r.i.amount, 0);

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <label className="rng" style={{ "--p": `${(limit / 20000) * 100}%` } as React.CSSProperties}><span>Post automatically up to<output>{money(limit)}</output></span><input type="range" min={0} max={20000} step={500} value={limit} onChange={(e) => setLimit(+e.target.value)} /></label>
          <label className="rng" style={{ "--p": `${((confidence - 70) / 29) * 100}%` } as React.CSSProperties}><span>How sure the reading must be<output>{confidence}%</output></span><input type="range" min={70} max={99} value={confidence} onChange={(e) => setConfidence(+e.target.value)} /></label>
          <p className="try__note">New bank details, duplicates and prices that differ from the order always go to a person. The rules are real code. The invoices are sample data.</p>
        </div>
        <Out bg="grass">
          <p className="sh-fig" aria-live="polite"><small>Posted by the agent</small><strong>{posted.length} of {invoices.length}</strong><small>{money(sum)}. A person decides the rest.</small></p>
          <ul className="lab__rows">{results.map(({ i, why, ok }) => <li key={i.id} className={ok ? "is-ok" : undefined}><i><Icon n={ok ? "check" : "user"} /></i><b>{i.supplier}</b><span>{ok ? money(i.amount) : why}</span></li>)}</ul>
        </Out>
      </div>
    </div>
  );
};

export default InvoiceAgent;

"use client";
import { useState } from "react";
import Out from "@/components/landing/try/Out";
import { Icon } from "@/components/mock/kit";
import { useUi } from "@/i18n/client";
import { fill, money, type Currency } from "@/i18n/text";
import { decide, type Invoice, type Reason } from "./invoices";

/** Sample invoices and the slider for the limit, in the currency of the version. */
export interface InvoiceDemo { invoices: Invoice[]; limit: { start: number; max: number; step: number } }

const InvoiceAgent = ({ demo: { invoices, limit: range }, currency }: { demo: InvoiceDemo; currency: Currency }) => {
  const { tool, lab: { invoices: t } } = useUi();
  const [limit, setLimit] = useState(range.start);
  const [confidence, setConfidence] = useState(90);
  const cash = (n: number) => money(currency, n);
  const say = ({ why, amount = 0, percent = 0 }: Reason) => fill(t.reasons[why], { amount: cash(amount), percent });
  const results = invoices.map((i) => ({ i, why: decide(i, invoices, { limit, confidence })[0] }));
  const posted = results.filter((r) => !r.why), sum = posted.reduce((a, r) => a + r.i.amount, 0);

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <label className="rng" style={{ "--p": `${(limit / range.max) * 100}%` } as React.CSSProperties}><span>{t.limit}<output>{cash(limit)}</output></span><input type="range" min={0} max={range.max} step={range.step} value={limit} onChange={(e) => setLimit(+e.target.value)} /></label>
          <label className="rng" style={{ "--p": `${((confidence - 70) / 29) * 100}%` } as React.CSSProperties}><span>{t.confidence}<output>{confidence}%</output></span><input type="range" min={70} max={99} value={confidence} onChange={(e) => setConfidence(+e.target.value)} /></label>
          <p className="try__note">{t.note}</p>
        </div>
        <Out bg="grass">
          <p className="sh-fig" aria-live="polite"><small>{t.posted}</small><strong>{fill(tool.score, { n: posted.length, total: invoices.length })}</strong><small>{fill(t.sum, { amount: cash(sum) })}</small></p>
          <ul className="lab__rows">{results.map(({ i, why }) => <li key={i.id} className={why ? undefined : "is-ok"}><i><Icon n={why ? "user" : "check"} /></i><b>{i.supplier}</b><span>{why ? say(why) : cash(i.amount)}</span></li>)}</ul>
        </Out>
      </div>
    </div>
  );
};

export default InvoiceAgent;

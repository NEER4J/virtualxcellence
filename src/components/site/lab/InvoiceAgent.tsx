"use client";
import { useState } from "react";
import { Chip, Face, Icon } from "@/components/mock/kit";
import { decide, invoices, money } from "./invoices";

const InvoiceAgent = () => {
  const [limit, setLimit] = useState(5000);
  const [confidence, setConfidence] = useState(90);
  const results = invoices.map((i) => ({ invoice: i, reasons: decide(i, { limit, confidence }) }));
  const posted = results.filter((r) => !r.reasons.length), waiting = results.filter((r) => r.reasons.length);
  const sum = (list: typeof results) => money(list.reduce((a, r) => a + r.invoice.amount, 0));

  return (
    <div className="lab mk">
      <div className="mk-panel">
        <div className="mk-head"><i className="mk-tile"><Icon n="receipt" /></i><span className="mk-two"><b>Supplier invoices</b><small>Six fictional invoices, this morning</small></span><span className="mk-right"><Chip x="+Rules running live" /></span></div>
        <div className="lab__cols">
          <div className="lab__in">
            <p className="lab__label">Rules you set</p>
            <label className="rng" style={{ "--p": `${(limit / 20000) * 100}%` } as React.CSSProperties}><span>Post automatically up to<output>{money(limit)}</output></span><input type="range" min={0} max={20000} step={500} value={limit} onChange={(e) => setLimit(+e.target.value)} /></label>
            <label className="rng" style={{ "--p": `${((confidence - 70) / 29) * 100}%` } as React.CSSProperties}><span>Minimum reading confidence<output>{confidence}%</output></span><input type="range" min={70} max={99} value={confidence} onChange={(e) => setConfidence(+e.target.value)} /></label>
            <p className="lab__label">Always sent to a person</p>
            <ul className="lab__fixed"><li><Icon n="lock" />Supplier bank details changed</li><li><Icon n="lock" />Possible duplicate</li><li><Icon n="lock" />Price differs from the order</li></ul>
          </div>
          <div className="lab__out is-flush">
            <ul className="mk-kpi" aria-live="polite"><li><small>Posted by the agent</small><p><b>{posted.length} of {invoices.length}</b><span className="mk-delta">{sum(posted)}</span></p></li><li><small>Waiting for a person</small><p><b>{waiting.length}</b><span className="mk-delta">{sum(waiting)}</span></p></li></ul>
            <ul className="lab__rows">
              {results.map(({ invoice, reasons }) => (
                <li key={invoice.id} className={reasons.length ? "is-hot" : undefined}>
                  <Face name={invoice.supplier} />
                  <span><b>{invoice.supplier}</b><small>{reasons.length ? reasons.join(" ") : "Matches its purchase order and passes every rule."}</small></span>
                  <span className="lab__conf"><small>Read</small><i><u className={invoice.confidence < confidence ? "is-hot" : undefined} style={{ width: `${(invoice.confidence - 60) * 2.5}%` }} /></i><small>{invoice.confidence}%</small></span>
                  <strong>{money(invoice.amount)}</strong>
                  <Chip x={reasons.length ? "!Ask a person" : "+Posted"} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mk-foot"><span className="is-wrap">The rules are real code. The amounts and confidence scores are sample data standing in for a document-reading model.</span></div>
      </div>
    </div>
  );
};

export default InvoiceAgent;

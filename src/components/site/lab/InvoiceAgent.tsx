"use client";
import { useState } from "react";
import { decide, invoices, money } from "./invoices";

const InvoiceAgent = () => {
  const [limit, setLimit] = useState(5000);
  const [confidence, setConfidence] = useState(90);
  const results = invoices.map((i) => ({ invoice: i, reasons: decide(i, { limit, confidence }) }));
  const auto = results.filter((r) => !r.reasons.length).length;

  return (
    <div className="vx-demo">
      <div className="vx-demo__in">
        <label className="vx-field">
          <span>Post automatically up to {money(limit)}</span>
          <input type="range" min={0} max={20000} step={500} value={limit} onChange={(e) => setLimit(+e.target.value)} />
        </label>
        <label className="vx-field">
          <span>Minimum reading confidence: {confidence}%</span>
          <input type="range" min={70} max={99} value={confidence} onChange={(e) => setConfidence(+e.target.value)} />
        </label>
        <p style={{ fontSize: 16 }}>Bank detail changes, duplicates and purchase-order mismatches always go to a person, whatever you set here.</p>
      </div>
      <div className="vx-demo__out">
        <h4 aria-live="polite">{auto} of {invoices.length} posted automatically, {invoices.length - auto} sent for approval</h4>
        {results.map(({ invoice, reasons }) => (
          <div className="vx-hit" key={invoice.id}>
            <div className="src">
              {invoice.supplier}, {money(invoice.amount)}
              <em className={`vx-status vx-status--${reasons.length ? "human" : "auto"}`} style={{ fontStyle: "normal" }}>{reasons.length ? "Needs approval" : "Posted"}</em>
            </div>
            <p>{reasons.length ? reasons.join(" ") : "Matches its purchase order and passes every rule."}</p>
          </div>
        ))}
      </div>
      <p className="vx-demo__about">The approval rules run live on six fictional invoices. The amounts and confidence scores are sample data standing in for a document-reading model.</p>
    </div>
  );
};

export default InvoiceAgent;

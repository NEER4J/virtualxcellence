"use client";
import { useState } from "react";
import { decide, invoices, money } from "@/components/site/lab/invoices";

const rules = { limit: 5000, confidence: 90 };
type Choice = "Approved" | "Sent back";

/** Working sample of an approval queue: routine cases are done, exceptions wait for a person. */
const ApprovalPanel = () => {
  const [selected, setSelected] = useState("A-1046");
  const [choices, setChoices] = useState<Record<string, Choice>>({});
  const rows = invoices.map((i) => ({ ...i, reasons: decide(i, rules) }));
  const waiting = rows.filter((r) => r.reasons.length && !choices[r.id]).length;
  const current = rows.find((r) => r.id === selected)!;
  const state = (r: (typeof rows)[number]) => choices[r.id] || (r.reasons.length ? "Waiting for you" : "Posted by agent");

  return (
    <div className="h1-panel">
      <div className="h1-panel__bar">
        <strong>Supplier invoices</strong>
        <span aria-live="polite">{waiting ? `${waiting} waiting for you` : "All done"}</span>
      </div>
      <div className="h1-panel__body">
        <ul>
          {rows.map((r) => (
            <li key={r.id}>
              <button type="button" aria-pressed={r.id === selected} onClick={() => setSelected(r.id)}>
                <span>{r.supplier}</span>
                <span className="num">{money(r.amount)}</span>
                <small className={r.reasons.length && !choices[r.id] ? "wait" : ""}>{state(r)}</small>
              </button>
            </li>
          ))}
        </ul>
        <div className="h1-panel__detail">
          <p className="amount">{money(current.amount)}</p>
          <p>{current.supplier}, invoice {current.id}</p>
          <dl>
            <div><dt>Purchase order</dt><dd>{current.order === current.amount ? "Matches" : money(current.order || 0)}</dd></div>
            <div><dt>Reading confidence</dt><dd>{current.confidence}%</dd></div>
            <div><dt>Bank details</dt><dd>{current.bankChanged ? "Changed" : "On file"}</dd></div>
          </dl>
          <p className="why">{current.reasons.length ? `Stopped because: ${current.reasons.join(" ")}` : "Passed every rule, so the agent posted it."}</p>
          {current.reasons.length > 0 &&
            (choices[current.id] ? (
              <button type="button" className="undo" onClick={() => setChoices((c) => { const next = { ...c }; delete next[current.id]; return next; })}>
                {choices[current.id]}. Undo
              </button>
            ) : (
              <div className="acts">
                <button type="button" className="yes" onClick={() => setChoices((c) => ({ ...c, [current.id]: "Approved" }))}>Approve</button>
                <button type="button" onClick={() => setChoices((c) => ({ ...c, [current.id]: "Sent back" }))}>Send back</button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ApprovalPanel;

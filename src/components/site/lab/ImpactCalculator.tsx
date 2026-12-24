"use client";
import { useState } from "react";
import Out from "@/components/landing/try/Out";
import { Rows } from "@/components/mock/Shots";
import { impact, type ImpactInput } from "./impact";

const fields: { key: keyof ImpactInput; label: string; unit: string; max?: number }[] = [
  { key: "volume", label: "Cases each month", unit: "cases" },
  { key: "before", label: "Time per case", unit: "minutes" },
  { key: "exceptions", label: "Still done by a person", unit: "%", max: 100 },
  { key: "review", label: "Checking an automated case", unit: "minutes" },
  { key: "rate", label: "Staff cost", unit: "$ an hour" },
  { key: "running", label: "Running the system", unit: "$ a month" },
];
const num = (n: number) => Math.round(n).toLocaleString("en-CA");
const cash = (n: number) => `$${num(n)}`;

const ImpactCalculator = () => {
  const [input, setInput] = useState<ImpactInput>({ volume: 2000, before: 12, exceptions: 30, review: 1, rate: 40, running: 3000 });
  const r = impact(input), top = Math.max(r.costBefore, r.costAfter, 1);
  const set = (key: keyof ImpactInput, raw: string, max = 1e7) => setInput((v) => ({ ...v, [key]: Math.min(max, Math.max(0, Number(raw) || 0)) }));
  const bars: [string, number][] = [["Today", r.costBefore], ["With automation", r.costAfter]];

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <div className="lab__nums">{fields.map((f) => <label key={f.key}><span>{f.label}</span><span><input type="number" inputMode="decimal" min={0} max={f.max} value={input[f.key]} onChange={(e) => set(f.key, e.target.value, f.max)} /><small>{f.unit}</small></span></label>)}</div>
          <p className="try__note">Starting values are placeholders, not results we&apos;ve achieved. Build cost isn&apos;t included: divide it by the monthly difference to see how long it takes to recover.</p>
        </div>
        <Out bg="sky">
          <p className="sh-fig" aria-live="polite"><small>Each month</small><strong>{cash(Math.abs(r.saving))} {r.saving > 0 ? "less" : "more"}</strong><small>{r.saving > 0 ? "Worth testing with a pilot" : "On these figures, leave it as it is"}</small></p>
          <ul className="tr-bars">{bars.map(([a, v], i) => <li key={a} className={i ? "is-on" : undefined}><p><span>{a}</span><b>{cash(v)}</b></p><i><u style={{ width: `${Math.max(2, (v / top) * 100)}%` }} /></i></li>)}</ul>
          <Rows r={[["Hours freed", num(r.hoursBefore - r.hoursAfter)], ["Cost per case", `$${(r.costBefore / (input.volume || 1)).toFixed(2)} to $${(r.costAfter / (input.volume || 1)).toFixed(2)}`]]} />
        </Out>
      </div>
    </div>
  );
};

export default ImpactCalculator;

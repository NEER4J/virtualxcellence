"use client";
import { useState } from "react";
import { impact, type ImpactInput } from "./impact";

const fields: { key: keyof ImpactInput; label: string; max?: number }[] = [
  { key: "volume", label: "Cases per month" },
  { key: "before", label: "Minutes per case today" },
  { key: "exceptions", label: "Share still handled by a person (%)", max: 100 },
  { key: "review", label: "Minutes to check an automated case" },
  { key: "rate", label: "Staff cost per hour ($)" },
  { key: "running", label: "Monthly running cost of the system ($)" },
];
const num = (n: number) => Math.round(n).toLocaleString("en-CA");
const cash = (n: number) => `${n < 0 ? "−" : ""}$${num(Math.abs(n))}`;

const ImpactCalculator = () => {
  const [input, setInput] = useState<ImpactInput>({ volume: 2000, before: 12, exceptions: 30, review: 1, rate: 40, running: 3000 });
  const r = impact(input);
  const set = (key: keyof ImpactInput, raw: string, max = 1e7) =>
    setInput((v) => ({ ...v, [key]: Math.min(max, Math.max(0, Number(raw) || 0)) }));

  return (
    <div className="vx-demo">
      <div className="vx-demo__in">
        {fields.map((f) => (
          <label className="vx-field" key={f.key}>
            <span>{f.label}</span>
            <input type="number" inputMode="decimal" min={0} max={f.max} value={input[f.key]} onChange={(e) => set(f.key, e.target.value, f.max)} />
          </label>
        ))}
      </div>
      <div className="vx-demo__out" aria-live="polite">
        <h3>Before and after, per month</h3>
        <dl className="vx-kpis">
          <div><dt>Hours today</dt><dd>{num(r.hoursBefore)}</dd></div>
          <div><dt>Hours after</dt><dd>{num(r.hoursAfter)}</dd></div>
          <div><dt>Cost today</dt><dd>{cash(r.costBefore)}</dd></div>
          <div><dt>Cost after, including the system</dt><dd>{cash(r.costAfter)}</dd></div>
        </dl>
        <p>
          {r.saving > 0
            ? `On these figures the process would cost ${cash(r.saving)} less each month.`
            : `On these figures automation wouldn't pay for itself. It would cost ${cash(-r.saving)} more each month.`}
        </p>
        <p className="vx-note">Build cost isn&apos;t included. Divide it by the monthly difference to see how long it takes to recover.</p>
      </div>
      <p className="vx-demo__about">The starting values are placeholders, not results we&apos;ve achieved. Replace them with your own figures.</p>
    </div>
  );
};

export default ImpactCalculator;

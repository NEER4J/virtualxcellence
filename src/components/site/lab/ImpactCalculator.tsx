"use client";
import { useState } from "react";
import { Chip, Icon, type IconName } from "@/components/mock/kit";
import { impact, type ImpactInput } from "./impact";

const fields: { key: keyof ImpactInput; label: string; icon: IconName; unit: string; max?: number }[] = [
  { key: "volume", label: "Cases per month", icon: "inbox", unit: "cases" },
  { key: "before", label: "Time per case today", icon: "clock", unit: "min" },
  { key: "exceptions", label: "Still handled by a person", icon: "user", unit: "%", max: 100 },
  { key: "review", label: "Time to check an automated case", icon: "eye", unit: "min" },
  { key: "rate", label: "Staff cost", icon: "users", unit: "$ per hour" },
  { key: "running", label: "Running cost of the system", icon: "server", unit: "$ per month" },
];
const num = (n: number) => Math.round(n).toLocaleString("en-CA");
const cash = (n: number) => `${n < 0 ? "−" : ""}$${num(Math.abs(n))}`;

const ImpactCalculator = () => {
  const [input, setInput] = useState<ImpactInput>({ volume: 2000, before: 12, exceptions: 30, review: 1, rate: 40, running: 3000 });
  const r = impact(input);
  const set = (key: keyof ImpactInput, raw: string, max = 1e7) => setInput((v) => ({ ...v, [key]: Math.min(max, Math.max(0, Number(raw) || 0)) }));
  const top = Math.max(r.costBefore, r.costAfter, 1), staff = r.costAfter - input.running;
  const bar = (n: number) => ({ "--h": `${(n / top) * 100}%` }) as React.CSSProperties;

  return (
    <div className="lab mk">
      <div className="mk-panel">
        <div className="mk-head"><i className="mk-tile"><Icon n="bars" /></i><span className="mk-two"><b>One process, before and after</b><small>Replace every figure with your own</small></span><span className="mk-right"><Chip x={r.saving > 0 ? "+Worth a pilot" : "!Doesn't pay"} /></span></div>
        <div className="lab__cols">
          <div className="lab__in">
            {fields.map((f) => (
              <label className="lab__num" key={f.key}>
                <span><Icon n={f.icon} />{f.label}</span>
                <span><input type="number" inputMode="decimal" min={0} max={f.max} value={input[f.key]} onChange={(e) => set(f.key, e.target.value, f.max)} /><small>{f.unit}</small></span>
              </label>
            ))}
          </div>
          <div className="lab__out" aria-live="polite">
            <p className="tr-big"><strong>{r.saving > 0 ? cash(r.saving) : cash(-r.saving)}</strong><span>{r.saving > 0 ? "less each month, on these figures" : "more each month. On these figures, leave it as it is"}</span></p>
            <div className="lab__chart" aria-hidden="true">
              <div><div style={bar(r.costBefore)}><p>{cash(r.costBefore)}</p><span><i className="is-old" style={{ height: "100%" }} /></span></div><b>Today</b><small>{num(r.hoursBefore)} hours of work</small></div>
              <div><div style={bar(r.costAfter)}><p>{cash(r.costAfter)}</p><span><i className="is-sys" style={{ height: `${(input.running / (r.costAfter || 1)) * 100}%` }} /><i style={{ height: `${(staff / (r.costAfter || 1)) * 100}%` }} /></span></div><b>With automation</b><small>{num(r.hoursAfter)} hours of work</small></div>
              <ul><li><i />Staff time, after</li><li><i className="is-sys" />Running the system</li><li><i className="is-old" />Staff time, today</li></ul>
            </div>
            <dl className="tr-facts"><div><dt>Hours freed</dt><dd>{num(r.hoursBefore - r.hoursAfter)}</dd></div><div><dt>Cost per case today</dt><dd>${(r.costBefore / (input.volume || 1)).toFixed(2)}</dd></div><div><dt>Cost per case after</dt><dd>${(r.costAfter / (input.volume || 1)).toFixed(2)}</dd></div></dl>
          </div>
        </div>
        <div className="mk-foot"><span className="is-wrap">Starting values are placeholders, not results we&apos;ve achieved. Build cost isn&apos;t included: divide it by the monthly difference to see how long it takes to recover.</span></div>
      </div>
    </div>
  );
};

export default ImpactCalculator;

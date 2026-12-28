"use client";
import { useState } from "react";
import Out from "@/components/landing/try/Out";
import { Rows } from "@/components/mock/Shots";
import { useUi } from "@/i18n/client";
import { fill, money, whole, type Currency } from "@/i18n/text";
import { impact, type ImpactInput } from "./impact";

const fields: { key: keyof ImpactInput; max?: number }[] = [{ key: "volume" }, { key: "before" }, { key: "exceptions", max: 100 }, { key: "review" }, { key: "rate" }, { key: "running" }];

/** `start` holds the values it opens with, in the currency of the version. */
const ImpactCalculator = ({ start, currency }: { start: ImpactInput; currency: Currency }) => {
  const t = useUi().lab.impact;
  const [input, setInput] = useState<ImpactInput>(start);
  const r = impact(input), top = Math.max(r.costBefore, r.costAfter, 1), less = r.saving > 0;
  const set = (key: keyof ImpactInput, raw: string, max = 1e7) => setInput((v) => ({ ...v, [key]: Math.min(max, Math.max(0, Number(raw) || 0)) }));
  const each = (cost: number) => money(currency, cost / (input.volume || 1), 2);
  const bars: [string, number][] = [[t.today, r.costBefore], [t.after, r.costAfter]];

  return (
    <div className="try lab">
      <div className="try__card">
        <div className="try__in">
          <div className="lab__nums">{fields.map(({ key, max }) => <label key={key}><span>{t.fields[key].label}</span><span><input type="number" inputMode="decimal" min={0} max={max} value={input[key]} onChange={(e) => set(key, e.target.value, max)} /><small>{t.fields[key].unit}</small></span></label>)}</div>
          <p className="try__note">{t.note}</p>
        </div>
        <Out bg="sky">
          <p className="sh-fig" aria-live="polite"><small>{t.month}</small><strong>{fill(less ? t.less : t.more, { amount: money(currency, Math.abs(r.saving)) })}</strong><small>{less ? t.good : t.bad}</small></p>
          <ul className="tr-bars">{bars.map(([a, v], i) => <li key={a} className={i ? "is-on" : undefined}><p><span>{a}</span><b>{money(currency, v)}</b></p><i><u style={{ width: `${Math.max(2, (v / top) * 100)}%` }} /></i></li>)}</ul>
          <Rows r={[[t.hours, whole(currency, r.hoursBefore - r.hoursAfter)], [t.perCase, fill(t.change, { from: each(r.costBefore), to: each(r.costAfter) })]]} />
        </Out>
      </div>
    </div>
  );
};

export default ImpactCalculator;

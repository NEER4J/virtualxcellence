"use client";
import { useUi } from "@/i18n/client";

/** The five working days, with the chosen ones marked. */
const Week = ({ on }: { on: number[] }) => <div className="g-week">{useUi().weekdays.map((d, i) => <span key={d} className={on[i] ? "is-on" : undefined}><small>{d}</small><b>{i + 2}</b></span>)}</div>;

export default Week;

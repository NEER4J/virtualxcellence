export interface Invoice {
  id: string;
  supplier: string;
  amount: number;
  /** Amount on the matching purchase order, or null if none was found. */
  order: number | null;
  confidence: number;
  bankChanged?: boolean;
}

export interface Rules { limit: number; confidence: number }

/** Why a person must approve. The words for each reason are in ui.lab.invoices.reasons. */
export interface Reason {
  why: "bank" | "duplicate" | "noOrder" | "price" | "limit" | "reading";
  /** The amount on the order, or the limit. */
  amount?: number;
  /** How sure the reading is. */
  percent?: number;
}

/** Returns the reasons a person must approve, the most important first. Empty means the agent may post it. */
export function decide(i: Invoice, all: Invoice[], rules: Rules): Reason[] {
  const reasons: Reason[] = [];
  if (i.bankChanged) reasons.push({ why: "bank" });
  if (all.some((x) => x.id !== i.id && x.supplier === i.supplier && x.amount === i.amount)) reasons.push({ why: "duplicate" });
  if (i.order === null) reasons.push({ why: "noOrder" });
  else if (i.order !== i.amount) reasons.push({ why: "price", amount: i.order });
  if (i.amount > rules.limit) reasons.push({ why: "limit", amount: rules.limit });
  if (i.confidence < rules.confidence) reasons.push({ why: "reading", percent: i.confidence });
  return reasons;
}

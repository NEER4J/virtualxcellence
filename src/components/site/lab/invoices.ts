export interface Invoice {
  id: string;
  supplier: string;
  amount: number;
  /** Amount on the matching purchase order, or null if none was found. */
  order: number | null;
  confidence: number;
  bankChanged?: boolean;
}

export const invoices: Invoice[] = [
  { id: "A-1041", supplier: "Northfield Office Supply", amount: 640, order: 640, confidence: 98 },
  { id: "A-1042", supplier: "Harbour Lines", amount: 4200, order: 4200, confidence: 94 },
  { id: "A-1043", supplier: "Maple Cloud Hosting", amount: 11800, order: 11800, confidence: 97 },
  { id: "A-1044", supplier: "Cedar Print Works", amount: 1350, order: 1100, confidence: 96 },
  { id: "A-1045", supplier: "Lakeview Cleaning", amount: 900, order: 900, confidence: 83 },
  { id: "A-1046", supplier: "Orion Components", amount: 2750, order: 2750, confidence: 99, bankChanged: true },
];

export const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

/** Returns the reasons a person must approve. Empty means the agent may post it. */
export function decide(i: Invoice, rules: { limit: number; confidence: number }): string[] {
  const reasons: string[] = [];
  if (i.bankChanged) reasons.push("Supplier bank details changed.");
  if (invoices.some((x) => x.id !== i.id && x.supplier === i.supplier && x.amount === i.amount)) reasons.push("Possible duplicate.");
  if (i.order === null) reasons.push("No purchase order found.");
  else if (i.order !== i.amount) reasons.push(`Purchase order is for ${money(i.order)}.`);
  if (i.amount > rules.limit) reasons.push(`Above the ${money(rules.limit)} limit.`);
  if (i.confidence < rules.confidence) reasons.push(`Reading confidence is ${i.confidence}%.`);
  return reasons;
}

/** The first reason from `decide`, in a few words. */
export function brief(i: Invoice, rules: { limit: number; confidence: number }): string {
  const [why] = decide(i, rules);
  if (!why) return "";
  if (why.startsWith("Supplier")) return "New bank details";
  if (why.startsWith("Possible")) return "Possible duplicate";
  if (why.startsWith("No purchase")) return "No order found";
  if (why.startsWith("Purchase")) return "Price differs";
  return why.startsWith("Above") ? "Above the limit" : `Read at ${i.confidence}%`;
}

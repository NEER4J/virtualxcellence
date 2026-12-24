/** Small BM25 search with permission filtering. Runs entirely in the browser. */
export type Role = "employee" | "manager" | "finance";

export interface Passage {
  id: string;
  source: string;
  section: string;
  roles: Role[];
  text: string;
}

const everyone: Role[] = ["employee", "manager", "finance"];

/** Sample policy library for a fictional company. */
export const passages: Passage[] = [
  { id: "1", source: "Travel policy", section: "2.1 Flights", roles: everyone, text: "Book economy class for flights under six hours. Premium economy is allowed on longer flights with your manager's approval." },
  { id: "2", source: "Travel policy", section: "3.2 Hotels", roles: everyone, text: "The hotel limit is 220 dollars per night in major cities and 160 dollars elsewhere. Breakfast can be claimed if it isn't included in the room rate." },
  { id: "3", source: "Travel policy", section: "4.1 Expense claims", roles: everyone, text: "Submit expense claims within 30 days of the trip and attach a receipt for anything above 25 dollars. Late claims need a written explanation." },
  { id: "4", source: "Leave policy", section: "1.3 Annual leave", roles: everyone, text: "Full-time staff receive 20 days of annual leave. Up to five unused days carry over and expire at the end of March." },
  { id: "5", source: "Leave policy", section: "2.2 Parental leave", roles: everyone, text: "Parental leave can be taken in up to three blocks during the first 18 months. Tell HR at least eight weeks before the first block." },
  { id: "6", source: "Security standard", section: "5.1 Lost devices", roles: everyone, text: "Report a lost or stolen laptop or phone to the service desk within one hour. The security team will lock and wipe the device remotely." },
  { id: "7", source: "Security standard", section: "3.4 Passwords", roles: everyone, text: "Use the company password manager and multi-factor authentication for every account. Never share a password by email or chat." },
  { id: "8", source: "Manager handbook", section: "6.2 Salary reviews", roles: ["manager", "finance"], text: "Salary reviews take place in April. Managers may recommend an increase of up to four percent; anything higher needs director approval." },
  { id: "9", source: "Manager handbook", section: "7.1 Hiring", roles: ["manager"], text: "A new hire needs an approved headcount request and two interviewers. Offers go out only after HR has confirmed the salary band." },
  { id: "10", source: "Finance manual", section: "2.5 Payment approval", roles: ["finance"], text: "Supplier payments above 50,000 dollars need two approvers from finance. Bank detail changes must be confirmed by phone using a number already on file." },
  { id: "11", source: "Finance manual", section: "4.3 Month end", roles: ["finance"], text: "Close the ledger by the fourth working day of the month. Post accruals above 5,000 dollars with supporting documents." },
];

const STOP = new Set("a an and are as at be by can do does for from get got has have how i if in is it its me my need of on or our should the their there to up we what when where which who will with you your much many long".split(" "));

const stem = (w: string) => {
  let s = w;
  if (s.length > 4 && s.endsWith("ies")) s = `${s.slice(0, -3)}y`;
  else if (s.length > 5 && s.endsWith("ing")) s = s.slice(0, -3);
  else if (s.length > 4 && s.endsWith("ed")) s = s.slice(0, -2);
  else if (s.length > 3 && s.endsWith("s") && !s.endsWith("ss")) s = s.slice(0, -1);
  return s.length > 4 && s.endsWith("e") ? s.slice(0, -1) : s;
};

export const tokenize = (text: string) =>
  text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)).map(stem);

export interface Hit { passage: Passage; score: number }

const K1 = 1.4;
const B = 0.7;
/** Below this relevance the search declines to answer. */
export const MIN_SCORE = 1.6;

export function search(query: string, role: Role): { hits: Hit[]; searched: number; hidden: number } {
  // Permissions are applied before scoring, so restricted text never enters the results.
  const allowed = passages.filter((p) => p.roles.includes(role));
  const terms = tokenize(query).filter((t, i, all) => all.indexOf(t) === i);
  const docs = allowed.map((p) => tokenize(`${p.source} ${p.section} ${p.text}`));
  const avg = docs.reduce((n, d) => n + d.length, 0) / docs.length;

  const hits = allowed
    .map((passage, i) => {
      const doc = docs[i];
      const score = terms.reduce((sum, t) => {
        const tf = doc.filter((w) => w === t).length;
        if (!tf) return sum;
        const df = docs.filter((d) => d.includes(t)).length;
        const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
        return sum + (idf * tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * doc.length) / avg));
      }, 0);
      return { passage, score };
    })
    .filter((h) => h.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return { hits, searched: allowed.length, hidden: passages.length - allowed.length };
}

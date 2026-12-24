import type { Shot } from "@/components/mock/shot-types";
import { media } from "@/content/media";

/** Small mockups for the pages about the company. Names and figures in them are invented samples. */

/** The six rules on the About page, in order. */
export const principleShots: Shot[] = [
  { k: "face", bg: "sand", src: media.advisor.src, focus: "22% 20%", t: "Your lead", s: "First meeting to handover", b: "Chosen by you" },
  { k: "duo", bg: "sage", t: "Time per case", a: ["12 min", "Before we start"], b: ["5 min", "After the pilot"], r: [["Measured by", "Your team"]] },
  { k: "ask", bg: "desk", i: "alert", t: "New bank details", s: "Only a person can approve this", yes: "Call supplier", no: "Reject" },
  { k: "todo", bg: "lilac", t: "In your name", r: [["Code", true], ["Data", true], ["Documents", true], ["Every account", true]] },
  { k: "seal", bg: "mist", i: "lock", say: "Before anyone signs in", t: "Rules, logs and reviews", s: "Part of the first release" },
  { k: "chat", bg: "clay", q: "Should we build our own model?", a: "Not for this. A simple rule does the job and costs less.", by: "user" },
];

/** Safeguards on the Credentials page, in order. */
export const safeguardShots: Shot[] = [
  { k: "todo", bg: "mist", t: "Release 14", r: [["Reviewed by two people", true], ["No secrets in the code", true], ["Tested on sample data", true], ["Your approval", false]], tag: ["user", "Waiting for you"] },
  { k: "papers", bg: "sand", d: [["badge", "Ownership schedule", "Signed on day one"], ["code", "Code and models", ""], ["database", "Your data", ""]], r: [["Yours", "38 of 38"], ["Copies we hold", "Deleted in 30 days"]] },
  { k: "ask", bg: "hall", i: "users", t: "New subcontractor", s: "Translation, Oman. No work starts without you.", yes: "Approve", no: "Refuse" },
  { k: "track", bg: "sage", t: "Before day one", s: "Analyst", r: [["CV shared with you", "2 June", "done"], ["You said yes", "3 June", "done"], ["Background check", "Still running", "now"], ["Access opened", "Test system only", "next"]] },
  { k: "seal", bg: "pine", i: "key", say: "25 minutes, then closed", t: "Live system, one person", s: "Reason: ticket 88" },
  { k: "nest", bg: "haze", r: [["building", "Work", "Canada, India"], ["database", "Data", "Canada only"], ["lock", "Outside access", "Off"]] },
];

/** Selected engagements on the Work page, in order. Example screens, not the clients' own data. */
export const workShots: Shot[] = [
  { k: "trend", bg: "shop", t: "Example: coats, next 8 weeks", n: "840", d: "a week", a: [30, 38, 34, 47, 52], b: [52, 58, 54], x: ["Now", "Week 4", "Week 8"] },
  { k: "chat", bg: "warehouse", q: "Where is my delivery?", a: "It left Hamilton at 07:40 and should reach you before noon.", src: "Example, carrier record" },
  { k: "track", bg: "bank", t: "Example: one customer", s: "Three days", r: [["Asked in the app", "Monday", "done"], ["Called the branch", "Staff knew already", "done"], ["Signed online", "Wednesday", "now"]] },
];

/** What matters most to each sector, on the Industries page. */
export const sectorShot: Shot = { k: "race", bg: "ink", t: "What each sector asks first", r: [["Finance", 92, "Can we audit it?"], ["Healthcare", 80, "Who can see it?"], ["Manufacturing", 66, "What if it stops?"], ["Retail", 54, "Is it fast?"]] };

/** The three demos in the Innovation Lab. */
export const demoShots: Shot[] = [
  { k: "chat", bg: "dawn", q: "How do salary increases work?", a: "Reviews take place in April. You may recommend up to four percent.", src: "Manager handbook, 6.2" },
  { k: "ask", bg: "sage", i: "alert", t: "New bank details", s: "Orion Components", n: "$2,750", yes: "Call supplier", no: "Reject" },
  { k: "duo", bg: "clay", t: "One process, each month", a: ["$16,000", "Today"], b: ["$8,733", "After"] },
];

/** The parts of a full case study, in the order of CASE_STUDY_EVIDENCE. One invented example. */
export const caseShots: Shot[] = [
  { k: "duo", bg: "clay", t: "Empty shelves, 14 stores", a: ["227", "Days out of stock"], b: ["95", "The target"], r: [["Not in scope", "Pricing"]] },
  { k: "track", bg: "sky", t: "3 March to 23 May", s: "12 weeks", r: [["Measure", "2 weeks", "done"], ["Build", "7 weeks", "done"], ["Run side by side", "3 weeks", "now"]] },
  { k: "nest", bg: "haze", r: [["store", "Tills", "Every sale"], ["brain", "Forecast", "Each night"], ["user", "Buyer approves", "Each morning"]] },
  { k: "bill", bg: "sage", t: "Before we started", n: "227 days", s: "out of stock in 12 weeks", r: [["Counted by", "The client"], ["Source", "Till records"]] },
  { k: "bars", bg: "lilac", t: "Days out of stock", n: "95", d: "-58%", r: [["Before", 96], ["Week 4", 74], ["Week 8", 52], ["Week 12", 40]], hi: 3 },
  { k: "ask", bg: "sand", i: "phone", t: "Head of buying", s: "Has agreed to take your call", yes: "Arrange a call", no: "Email first" },
];

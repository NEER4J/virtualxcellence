import type { Mock } from "@/components/mock/types";

/** Pictures for the pages about the company itself. Names and figures in them are invented samples. */

/** The six rules on the About page, in order. */
export const principlePictures: Mock[] = [
  { k: "plan", i: "user", t: "Who leads your project", s: "One name, from start to handover", st: "+Your lead", c: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"], now: 2.4, r: [["Priya Nair", "Your lead", 0, 6, 45], ["Leo Park", "Engineer", 0.8, 4, 40], ["Mia Novak", "Data", 1.6, 2.4, 25], ["Handover", "To your team", 5, 1, 0]] },
  { k: "chart", bars: true, i: "clock", t: "Minutes per case", s: "Baseline recorded first", st: "Signed off", big: "5 min", d: "-7 min", x: ["Before", "Wk 2", "Wk 4", "Wk 6"], a: [12, 9, 6, 5], y: [0, 15], mark: [3, "5 min"], f: "Measured by your team, not by ours" },
  { k: "run", t: "Three requests, one morning", s: "Rules set by you", st: "Live", act: ["Call supplier", "Reject"], r: [["check", "Invoice 1041", "Matches its order, posted", "09:04", "ok"], ["pin", "Address change", "Confirmed by email, updated", "09:10", "ok"], ["alert", "New bank details", "A person decides", "09:12", "person"]] },
  { k: "arch", t: "Where everything lives", s: "Named in the contract", st: "+Yours", edge: "Your accounts", z: [["Code", "code", ["*Your repository", "Tests", "Documents"]], ["Data", "database", ["Your database", "Your backups"]], ["Access", "key", ["You're the owner", "We're guests"]]], f: "If we stop tomorrow, nothing stops with us" },
  { k: "access", t: "First release", s: "Rules set before anyone signs in", st: "+Reviewed", c: ["Read", "Change", "Approve"], r: [["Team", "14 people", "V--"], ["Lead", "2 people", "VE-"], ["Owner", "Your side", "VEF"]], f: "Every sign-in and change is logged" },
  { k: "thread", t: "Helen Marsh", s: "First meeting, notes", st: "=Not a fit", ask: "Add a note", m: [["c", "Should we build our own AI model for this?", "10:20"], ["p:Priya Nair", "Not for this one. A simple rule does the job and costs far less.", "10:21"], ["c", "So you'd turn the project down?", "10:22"], ["p:Priya Nair", "Yes. Here's the rule. Your team can add it this week.", "10:23"]] },
];

/** Safeguards on the Credentials page, in order. */
export const safeguardPictures: Mock[] = [
  { k: "table", i: "code", t: "Release evidence", s: "Version 14, kept with the code", st: "Export", c: ["Check", "??Tool", "?By", "State"], r: [["Code reviewed", "Pull request 212", "@Leo Park", "+Passed"], ["Secret scan", "Every change", "@Mia Novak", "+None found"], ["Packages", "1 update made", "@Leo Park", "+Passed"], ["Test copy", "Sample data only", "@Mia Novak", "+Passed"], ["Go live", "Needs your yes", "@Rina Shah", "~Waiting"]] },
  { k: "table", i: "badge", t: "When the contract ends", s: "Agreed on day one", st: "Clause 9", c: ["Item", "??Where it is", "Becomes"], r: [["Code and tests", "Your repository", "+Yours"], ["Models and prompts", "Your repository", "+Yours"], ["Your data", "Your cloud account", "+Yours"], ["Copies we hold", "Test system", "~Deleted in 30 days"], ["Open-source parts", "Listed, 41 items", "=Own licence"]] },
  { k: "run", i: "users", t: "Adding a subcontractor", s: "Translation, Oman", st: "~Your call", act: ["Approve", "Refuse"], r: [["file", "We name the company", "What they do, where, which data", "2 Jun", "ok"], ["search", "Checks shared with you", "Ownership, security, references", "4 Jun", "ok"], ["user", "You approve in writing", "No work starts before this", "You", "person"], ["scale", "Same terms signed", "Secrecy, security, audit rights", "Next", "next"]] },
  { k: "table", i: "usercheck", t: "Project team", s: "6 people, all named", st: "CVs", c: ["Person", "?Role", "Check", "Access"], r: [["@Priya Nair", "Lead", "+Cleared", "+Open"], ["@Leo Park", "Engineer", "+Cleared", "+Open"], ["@Mia Novak", "Data", "+Cleared", "+Open"], ["@Omar Haddad", "Analyst", "~Running", "!None yet"]] },
  { k: "access", t: "Who can open what", s: "Accounts end after 30 days", st: "+Current", c: ["Test", "Live", "Data"], r: [["Engineer", "4 people", "E--"], ["Lead", "1 person", "EV-"], ["Your admin", "Your side", "FFF"], ["Support", "On request", "V--"]], f: "Every session is logged, and you can read the log" },
  { k: "arch", t: "Where it all happens", s: "Written into the contract", st: "+Agreed", edge: "Agreed countries only", z: [["Work", "building", ["Mississauga", "Delhi NCR"]], ["Data", "database", ["*Canada only", "Encrypted"]], ["Outside", "globe", ["Remote access off", "No copies abroad"]]], f: "Any change needs your signature" },
];

/** Selected engagements on the Work page, in order. Example screens, not the clients' own data. */
export const workPictures: Mock[] = [
  { k: "chart", i: "line", t: "Demand forecast", s: "Example: units per week", st: "8 weeks", x: ["W1", "W3", "W5", "W7", "W9"], a: [480, 620, 540, 760, 840], b: [840, 900, 860, 790], y: [300, 1100], mark: [5, "Order by Tuesday"], l: ["Sold", "Forecast with range"] },
  { k: "thread", t: "Ana Ruiz", s: "Example chat, order 5521", st: "+Resolved", src: ["Carrier record", "08:14"], ask: "Sam is replying", m: [["c", "Where is my delivery?", "08:15"], ["ai", "It left Hamilton at 07:40 and should reach you before noon.", "08:15"], ["c", "Can I change the address?", "08:16"], ["e", "Passed to Sam with the full conversation"]] },
  { k: "log", i: "user", t: "Joan Pike", s: "Example: one customer, every channel", st: "+One record", r: [["Mon", "mobile", "Asked about a loan", "In the app, 3 minutes"], ["Tue", "phone", "Called the branch", "Staff saw Monday's question"], ["Wed", "file", "Offer sent", "By email, no form to repeat"], ["Wed", "check", "Signed online", "Branch told automatically", "+"]] },
];

/** What matters most to each sector, on the Industries page. */
export const sectorPicture: Mock = {
  k: "table", i: "target", t: "What matters most", s: "Where projects in each sector succeed or fail", st: "Guide", c: ["Sector", "First question", "??Then", "Weight"], r: [["^landmark:Finance", "Can we audit it?", "Fraud, privacy", "=Audit"], ["^store:Retail", "Is it fast on a phone?", "Stock accuracy", "=Speed"], ["^factory:Manufacturing", "What if it stops?", "Older machines", "=Uptime"], ["^heart:Healthcare", "Who can see it?", "Clinician decides", "=Privacy"], ["^building:Government", "Where is the data?", "Access for everyone", "=Location"], ["^cap:Education", "Can anyone use it?", "Student data", "=Access"]],
};

import type { Shot } from "@/components/mock/shot-types";

/** One small mockup per capability in solutions.ts, in the same order. Invented sample data. */
export const solutionShots: Record<string, Shot[]> = {
  "ai-automation": [
    { k: "find", bg: "pine", q: "What's the warranty on model 40?", r: ["Warranty terms 2026", "Model 40, parts list", "Service handbook", "Returns policy", "Price list, March", "Installation guide"] },
    { k: "ask", bg: "dawn", i: "refresh", t: "Refund is above the limit", s: "Order 2291, unopened, 9 days old", n: "$640", yes: "Approve", no: "Decline" },
    { k: "trend", bg: "stone", t: "Orders next month", n: "6,240", d: "+9%", a: [30, 36, 33, 44, 50], b: [50, 62, 71, 66], x: ["March", "May", "July"] },
    { k: "nest", bg: "racks", r: [["users", "Your staff", "Single sign-on"], ["brain", "Private model", "Four servers"], ["database", "Your data", "Never leaves"]] },
    { k: "apps", bg: "sky", t: "Works with what you have", s: "9 systems, 3 errors in 12,040 calls", n: ["SAP", "Salesforce", "Zendesk", "Slack"] },
    { k: "duo", bg: "lilac", t: "Release 3, before it goes live", a: ["240", "Test questions"], b: ["97%", "Correct"], r: [["Waiting for", "Rina's signature"]] },
  ],
  "digital-engineering-cloud": [
    { k: "phone", bg: "office", v: "approve" },
    { k: "track", bg: "sand", t: "Replacing the order system", s: "On track", r: [["Orders", "Live since May", "done"], ["Stock", "Running side by side", "now"], ["Billing", "Autumn", "next"], ["Old system off", "December", "next"]] },
    { k: "apps", bg: "haze", t: "One order, four systems", s: "Nobody types it twice", n: ["Shopify", "SAP", "Salesforce", "Power BI"] },
    { k: "bars", bg: "clay", t: "Monthly cloud bill", n: "$26k", d: "-38%", r: [["Feb", 98], ["Mar", 86], ["Apr", 74], ["May", 67], ["Jun", 61]], hi: 4 },
    { k: "code", bg: "racks", t: "release.yml", l: ["# every change", "test: all", "+ rollout: 5% first", "+ undo: one click"], ok: "214 tests passed" },
    { k: "sum", bg: "sage", t: "Checkout", s: "Last 30 days", v: "99.98%", d: "Healthy", r: [["Patches", "Applied"], ["Backups", "Restored"], ["On call", "Mia"]] },
  ],
  "cybersecurity-resilience": [
    { k: "race", bg: "dawn", t: "Fix these first", r: [["Shared admin login", 94, "2 days"], ["Untested backups", 82, "1 week"], ["Supplier access", 54, "3 days"], ["Guest Wi-Fi", 24, "Later"]] },
    { k: "nest", bg: "pine", r: [["finger", "Identity", "Two steps"], ["network", "Network", "Separate zones"], ["lock", "Data", "Encrypted"]] },
    { k: "papers", bg: "sand", d: [["filecheck", "Evidence pack", "Ready for your assessor"], ["shield", "Risk register", ""], ["users", "Access review", ""]], r: [["Controls covered", "86 of 93"], ["Last backup test", "2 h 50"]] },
    { k: "code", bg: "mist", t: "security checks", l: ["secrets in code: none", "access rules: ok", "+ 1 package updated", "release: allowed"], ok: "Checked on every change" },
    { k: "note", bg: "city", i: "phone", tone: "ink", t: "Incident lead answered", s: "02:20, in 40 seconds", more: ["alert", "rose", "Rehearsal: stolen laptop", "02:14"] },
    { k: "bill", bg: "grass", t: "Last recovery test", n: "2 h 50", s: "against a 4-hour target", r: [["First rehearsal", "26 hours"], ["Data lost", "None"]] },
  ],
  "advisory-managed-services": [
    { k: "slots", bg: "sky", t: "Your CTO", s: "Two days a week", d: [["Mon", "2"], ["Tue", "3"], ["Wed", "4"], ["Thu", "5"]], on: 1, h: ["Roadmap", "Vendors", "Team"], at: 0, go: "Book Tuesday" },
    { k: "sum", bg: "meadow", glass: "Finance", t: "Cash", s: "Closed on day 6", v: "$600k", d: "+3 months", a: [44, 40, 47, 42, 40, 52, 60], r: [["Late invoices", "6"], ["Lasts", "14 months"], ["If sales drop 10%", "11 months"]] },
    { k: "race", bg: "stone", t: "In this order", r: [["Clean up data", 88, "Now"], ["New CRM", 66, "May"], ["Mobile ordering", 42, "Autumn"], ["AI for service", 24, "Later"]] },
    { k: "duo", bg: "clay", t: "One expense claim", a: ["3 days", "Before"], b: ["5 hours", "After"], r: [["Forms", "One, not three"]] },
    { k: "meter", bg: "office", t: "Answered inside the target", n: 94, of: "%", say: "The agreed level is 90%.", ends: ["0%", "100%"], up: true },
    { k: "versus", bg: "pine", c: ["Keep", "Upgrade", "Replace"], hi: 1, r: [["Fits the plan", [0, 1, 1]], ["Low risk", [0, 1, 0]], ["Ready this year", [1, 1, 0]], ["Easy to leave", [0, 1, 1]]] },
  ],
};

/** The four things a client keeps, for each solution. Same order as `deliverables`. */
export const deliverableShots: Record<string, Shot[]> = {
  "ai-automation": [
    { k: "code", bg: "mist", t: "your-repository", l: ["agent.py", "rules.py", "tests/", "handover.md"], ok: "Yours from week 1" },
    { k: "duo", bg: "sand", t: "Your 240 cases", a: ["71%", "First run"], b: ["96%", "Final run"] },
    { k: "nest", bg: "sage", r: [["users", "Staff", ""], ["brain", "Model", ""], ["database", "Data", ""]] },
    { k: "todo", bg: "clay", t: "Operating guide", r: [["Start and stop", true], ["Add a rule", true], ["Who to call", true]] },
  ],
  "digital-engineering-cloud": [
    { k: "code", bg: "sand", t: "week 1", l: ["login works", "first screen", "+ 48 tests", "first release"], ok: "In your account" },
    { k: "track", bg: "mist", t: "Every release", s: "", r: [["Test", "214 checks", "done"], ["5% of users", "30 minutes", "done"], ["Everyone", "Or undo it", "now"]] },
    { k: "bill", bg: "lilac", t: "Decision 12", n: "A queue", s: "not polling", r: [["Why", "Copes with peaks"], ["Review", "In a year"]] },
    { k: "todo", bg: "sage", t: "If checkout is slow", r: [["Check the alert", true], ["Restart the service", true], ["Tell the team", false]] },
  ],
  "cybersecurity-resilience": [
    { k: "race", bg: "clay", t: "Risk register", r: [["Shared logins", 92, "Now"], ["Backups", 80, "Now"], ["Old laptops", 44, "Soon"]] },
    { k: "nest", bg: "mist", r: [["finger", "Identity", ""], ["network", "Network", ""], ["lock", "Data", ""]] },
    { k: "papers", bg: "sand", d: [["filecheck", "Evidence", "For your assessor"], ["shield", "Policies", ""], ["users", "Reviews", ""]], r: [["Current", "86 of 93"]] },
    { k: "track", bg: "sage", t: "Incident plan", s: "", r: [["Alarm", "Who picks it up", "done"], ["Decide", "Within 20 minutes", "now"], ["Restore", "Within 4 hours", "next"]] },
  ],
  "advisory-managed-services": [
    { k: "todo", bg: "sage", t: "Choosing your lead", r: [["Read the CV", true], ["Interview them", true], ["Call two references", true]] },
    { k: "track", bg: "sand", t: "Roadmap", s: "", r: [["Data", "First quarter", "done"], ["CRM", "Second quarter", "now"], ["Mobile", "Later", "next"]] },
    { k: "bars", bg: "mist", t: "Service level", n: "95%", d: "+5%", r: [["Mar", 78], ["Apr", 86], ["May", 95]], hi: 2 },
    { k: "todo", bg: "lilac", t: "Exit plan", r: [["Notes handed over", true], ["Accounts in your name", true], ["You sign off", false]] },
  ],
};

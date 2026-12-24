/**
 * One small tool per landing page. Calculators use plain arithmetic on the visitor's own numbers.
 * Simulators play back a scripted example. Nothing is sent anywhere.
 */
export interface Field { k: string; label: string; min: number; max: number; step: number; v: number; show: (n: number) => string }
export interface CalcOut { big: string; line: string; bars?: [string, number, string][]; curve?: number[]; mark?: number; note: string }
export interface SimOut { log: [string, string][]; verdict: string; tone: "ok" | "hold" | "stop" }

export type TrySpec =
  | { kind: "calc"; title: string; text: string; fields: Field[]; run: (v: Record<string, number>) => CalcOut }
  | { kind: "check"; title: string; text: string; ask: [string, string][]; done: string; unit: string }
  | { kind: "sim"; title: string; text: string; picks: { k: string; label: string; options: string[] }[]; run: (s: Record<string, number>) => SimOut }
  | { kind: "rank"; title: string; text: string; weights: string[]; options: { name: string; text: string; scores: number[] }[] }
  | { kind: "hub"; title: string; text: string; choices: string[]; start: string[] }
  | { kind: "plan"; title: string; text: string; choices: string[]; start: string[]; groups: string[]; size: number };

const num = (n: number) => Math.round(n).toLocaleString("en-CA");
const cash = (n: number) => `$${num(n)}`;
const pct = (n: number) => `${n}%`;
const field = (k: string, label: string, min: number, max: number, step: number, v: number, show: (n: number) => string = num): Field => ({ k, label, min, max, step, v, show });

export const trySpecs: Record<string, TrySpec> = {
  /* Services */
  "ai-automation": {
    kind: "calc", title: "How many hours could you get back?", text: "Move the sliders to match one process in your team.",
    fields: [field("c", "Cases each month", 100, 10000, 100, 2000), field("m", "Minutes per case today", 2, 45, 1, 12), field("s", "Share the system could handle", 10, 90, 5, 65, pct)],
    run: ({ c, m, s }) => {
      const now = (c * m) / 60, then = (c * (1 - s / 100) * m + (c * s) / 100) / 60;
      return { big: `${num(now - then)} hours`, line: "freed every month", bars: [["Today", 100, `${num(now)} h`], ["After", (then / now) * 100, `${num(then)} h`]], note: "Allows one minute to check each automated case. Build and running costs aren't included." };
    },
  },
  "integration-and-professional-services": {
    kind: "hub", title: "Pick the tools you use. Watch the wiring", text: "Joining every tool to every other one gets out of hand fast. A shared hub keeps it simple.",
    choices: ["Zoho CRM", "SAP", "Shopify", "Slack", "Salesforce", "Stripe", "QuickBooks", "Power BI", "Zendesk", "HubSpot"], start: ["Zoho CRM", "SAP", "Shopify", "Slack", "Stripe"],
  },
  development: {
    kind: "plan", title: "Plan your first release", text: "Tap what matters most, in order. The first three go live first, so you learn from real use early.",
    choices: ["Sign in", "Search", "Online payment", "Mobile app", "Approvals", "Reports", "Notifications", "File upload", "Admin area"], start: ["Sign in", "Search", "Approvals", "Reports"],
    groups: ["Release 1", "Release 2", "Release 3"], size: 3,
  },
  "cloud-infrastructure": {
    kind: "calc", title: "What do idle servers cost you?", text: "Test and office systems rarely need to run at night or on weekends.",
    fields: [field("n", "Servers that could sleep", 2, 200, 2, 30), field("c", "Cost per server, per hour", 5, 300, 5, 40, (v) => `$${(v / 100).toFixed(2)}`), field("h", "Hours needed each week", 20, 168, 4, 60)],
    run: ({ n, c, h }) => {
      const full = (n * c * 730) / 100, need = (full * h) / 168;
      return { big: cash(full - need), line: "a month you could stop paying", bars: [["Always on", 100, cash(full)], ["On a schedule", (need / full) * 100, cash(need)]], note: "Based on 730 hours in a month. Storage and licences aren't included." };
    },
  },
  cybersecurity: {
    kind: "check", title: "Seven questions to ask today", text: "Switch on the ones you can answer yes to, with proof.", unit: "covered", done: "Strong start. The next question is whether you could show the evidence.",
    ask: [["Everyone uses multi-factor sign-in", "Turn on multi-factor sign-in, starting with administrators."], ["We restored a backup in the last six months", "Restore one real backup this month and time it."], ["Access ends the day someone leaves", "Match your account list against the staff list."], ["We know which systems face the internet", "List every system that can be reached from outside."], ["Someone owns each security alert", "Name one person per alert type."], ["Suppliers' access is reviewed", "Ask who outside the company can sign in, and why."], ["We've rehearsed an incident", "Walk through one incident with the people who'd handle it."]],
  },
  consultation: {
    kind: "rank", title: "Weigh up a real decision", text: "Say what matters most to you. The order changes as you do.",
    weights: ["Low cost", "Low risk", "Speed", "Easy to leave later"],
    options: [{ name: "Keep and fix", text: "Repair what you have", scores: [9, 4, 7, 4] }, { name: "Upgrade in stages", text: "Replace one part at a time", scores: [6, 8, 6, 7] }, { name: "Replace it all", text: "Move to a new product", scores: [3, 3, 4, 5] }, { name: "Build your own", text: "Custom, fully yours", scores: [2, 4, 2, 10] }],
  },
  "fractional-cto": {
    kind: "check", title: "Who owns these decisions?", text: "Switch on each one that has a named owner today.", unit: "have an owner", done: "Every decision has an owner. You may only need a second opinion now and then.",
    ask: [["Which technology we build on", "Architecture has no owner. That gets expensive to change later."], ["Which vendors we sign with", "Nobody is comparing vendors. Look at the renewals due this year."], ["What the team works on next", "Priorities have no owner. Start with one ranked list."], ["Security and data risk", "Security has no owner. Name one before anything else."], ["Hiring engineers", "Nobody owns technical hiring. Agree what good looks like."], ["Explaining technology to the board", "The board has no technical voice. Start with one page a month."]],
  },
  "fractional-cfo": {
    kind: "calc", title: "How long does your cash last?", text: "Three numbers are enough for a first look.",
    fields: [field("cash", "Cash in the bank", 50, 5000, 50, 600, (v) => `$${num(v)}k`), field("i", "Income each month", 0, 1000, 10, 80, (v) => `$${num(v)}k`), field("o", "Costs each month", 10, 1000, 10, 130, (v) => `$${num(v)}k`)],
    run: ({ cash: b, i, o }) => {
      const gap = o - i, months = gap > 0 ? b / gap : Infinity, top = Math.max(b, b - gap * 12, 1);
      const curve = Array.from({ length: 13 }, (_, n) => (Math.max(0, b - gap * n) / top) * 100);
      return months === Infinity
        ? { big: "Growing", line: `by $${num(-gap)}k a month`, curve, note: "Income covers costs on these figures. A forecast would test how long that holds." }
        : { big: `${months > 60 ? "60+" : months.toFixed(1)} months`, line: "of cash at this pace", curve, mark: months < 12 ? months / 12 : undefined, note: "Assumes income and costs stay flat. A real forecast adds seasons, tax and late payers." };
    },
  },
  "business-transformation": {
    kind: "rank", title: "Which project goes first?", text: "Set what matters to you this year and see the order change.",
    weights: ["Saves money", "Quick to do", "Customers notice", "Staff want it"],
    options: [{ name: "Automate billing", text: "Fewer errors, faster payment", scores: [9, 6, 4, 6] }, { name: "Customer portal", text: "Self-service, any time", scores: [5, 3, 10, 6] }, { name: "One staff directory", text: "Joiners and leavers in one place", scores: [3, 9, 1, 8] }, { name: "Replace the ERP", text: "Everything on one system", scores: [7, 1, 3, 3] }],
  },
  "business-process-outsourcing": {
    kind: "calc", title: "How many people does your queue need?", text: "Compare a normal day with your busiest one.",
    fields: [field("c", "Contacts on a normal day", 50, 5000, 50, 600), field("m", "Minutes per contact", 1, 30, 1, 6), field("p", "Extra on the busiest day", 0, 200, 10, 60, pct)],
    run: ({ c, m, p }) => {
      const need = (n: number) => Math.ceil((n * m) / (8 * 60 * 0.8)), a = need(c), b = need(c * (1 + p / 100));
      return { big: `${a} to ${b} people`, line: "depending on the day", bars: [["Normal day", (a / b) * 100, `${a}`], ["Busiest day", 100, `${b}`]], note: "Assumes eight-hour shifts with 80% of the time spent on contacts. The gap between the two is what flexible cover is for." };
    },
  },
  /* Solutions */
  "digital-engineering-cloud": {
    kind: "sim", title: "Ship a release", text: "Break something on purpose and see what your customers notice.",
    picks: [{ k: "t", label: "Automated tests", options: ["All pass", "One fails"] }, { k: "l", label: "First hour live", options: ["Runs well", "Errors rise"] }],
    run: ({ t, l }) => t
      ? { log: [["09:00", "New version built"], ["09:03", "214 tests start"], ["09:06", "One test fails: checkout total"], ["09:06", "Release stopped"], ["09:07", "Developer told, with the failing line"]], verdict: "Customers saw nothing. The fault never left the building.", tone: "stop" }
      : l
        ? { log: [["09:00", "New version built"], ["09:06", "214 tests pass"], ["09:10", "Live for 5% of users"], ["09:22", "Errors rise above the limit"], ["09:23", "Previous version restored"]], verdict: "A few people saw it for 13 minutes. Then the old version came back by itself.", tone: "hold" }
        : { log: [["09:00", "New version built"], ["09:06", "214 tests pass"], ["09:10", "Live for 5% of users"], ["09:40", "Errors normal"], ["09:41", "Live for everyone"]], verdict: "Released before the morning meeting.", tone: "ok" },
  },
  "cybersecurity-resilience": {
    kind: "sim", title: "A password has just been stolen", text: "Change the controls and watch how far the attacker gets.",
    picks: [{ k: "m", label: "Multi-factor sign-in", options: ["On", "Off"] }, { k: "a", label: "Access", options: ["Only what's needed", "Everything"] }, { k: "b", label: "Backups", options: ["Tested", "Never tested"] }],
    run: ({ m, a, b }) => !m
      ? { log: [["02:14", "Sign-in from a new country"], ["02:14", "Second check requested"], ["02:15", "No answer. Sign-in refused"], ["02:16", "Password reset, owner told"]], verdict: "Stopped at the door.", tone: "ok" }
      : !a
        ? { log: [["02:14", "Sign-in from a new country"], ["02:15", "Attacker opens one mailbox"], ["02:31", "Tries the finance system: refused"], ["02:32", "Alert raised, session closed"]], verdict: "One mailbox exposed. The damage stopped there.", tone: "hold" }
        : { log: [["02:14", "Sign-in from a new country"], ["02:20", "Finance, HR and files opened"], ["03:05", "Files locked for ransom"], b ? ["09:00", "Backup won't restore"] : ["09:00", "Backup restored by noon"]], verdict: b ? "Days offline, and data that may not come back." : "A bad morning. But you're running again the same day.", tone: "stop" },
  },
  "advisory-managed-services": {
    kind: "plan", title: "Put your year in order", text: "Tap the projects on your list, most important first. We'd challenge the order, then plan it properly.",
    choices: ["New CRM", "Clean up data", "Cut software costs", "Security review", "Hire a tech lead", "Automate billing", "Open a new market", "Raise funding", "Move to the cloud"], start: ["Clean up data", "New CRM", "Automate billing", "Security review"],
    groups: ["First quarter", "Second quarter", "Later"], size: 2,
  },
  /* Industries */
  finance: {
    kind: "sim", title: "Be the payment", text: "Change the details and see what gets through.",
    picks: [{ k: "a", label: "Amount", options: ["$84", "$2,900"] }, { k: "w", label: "Where", options: ["Home city", "Abroad"] }, { k: "d", label: "Device", options: ["Known phone", "New phone"] }],
    run: ({ a, w, d }) => {
      const s = 8 + a * 26 + w * 24 + d * 30, log: [string, string][] = [["0.0 s", "Card tapped"], ["0.1 s", `Risk score ${s} out of 100`]];
      if (s < 40) return { log: [...log, ["0.2 s", "Below the limit"], ["0.3 s", "Payment cleared"]], verdict: "Cleared before the receipt prints.", tone: "ok" };
      if (s < 70) return { log: [...log, ["0.2 s", "Unusual for this customer"], ["0.4 s", "App asks: was this you?"], ["9.0 s", "Customer confirms. Cleared"]], verdict: "One question, then it goes through.", tone: "hold" };
      return { log: [...log, ["0.2 s", "Several warnings at once"], ["0.3 s", "Payment held"], ["0.4 s", "Passed to an analyst with the reasons"]], verdict: "Held. A person looks before any money moves.", tone: "stop" };
    },
  },
  retail: {
    kind: "calc", title: "When will this item run out?", text: "Try your bestseller.",
    fields: [field("s", "In stock now", 10, 2000, 10, 240), field("d", "Sold each day", 1, 200, 1, 22), field("l", "Days for a delivery", 1, 60, 1, 7)],
    run: ({ s, d, l }) => {
      const left = s / d, order = Math.floor(left - l);
      return { big: order > 0 ? `Order in ${order} days` : "Order today", line: order > 0 ? `You run out in ${Math.floor(left)} days` : `You run out in ${Math.floor(left)} days and delivery takes ${l}`, bars: [["Stock lasts", Math.min(100, (left / Math.max(left, l)) * 100), `${Math.floor(left)} days`], ["Delivery takes", Math.min(100, (l / Math.max(left, l)) * 100), `${l} days`]], note: "Assumes steady sales. A forecast also uses season, weather and promotions." };
    },
  },
  manufacturing: {
    kind: "calc", title: "How long until this bearing fails?", text: "Set the readings from one machine.",
    fields: [field("t", "Temperature now", 40, 95, 1, 68, (v) => `${v} °C`), field("r", "Rise per shift", 1, 40, 1, 8, (v) => `${(v / 10).toFixed(1)} °C`), field("m", "Limit for the part", 60, 120, 1, 85, (v) => `${v} °C`)],
    run: ({ t, r, m }) => {
      const left = Math.max(0, Math.floor((m - t) / (r / 10)));
      const curve = Array.from({ length: 13 }, (_, i) => Math.min(100, ((t + ((r / 10) * left * i) / 12) / m) * 100 - 40) * 1.6);
      return { big: left ? `${left} shifts` : "Stop now", line: left ? `left before the limit, about ${Math.max(1, Math.round(left / 3))} days on three shifts` : "The part is already at its limit", curve, note: "A straight-line estimate. A trained model also uses vibration, load and past failures." };
    },
  },
  government: {
    kind: "sim", title: "Process an application", text: "Most go straight through. Make this one difficult.",
    picks: [{ k: "s", label: "The scan", options: ["Clear", "Blurred"] }, { k: "a", label: "The address", options: ["Matches", "Different"] }],
    run: ({ s, a }) => !s && !a
      ? { log: [["10:02", "Form received"], ["10:02", "Name, date and address read"], ["10:03", "Matches the register"], ["10:03", "Ready for sign-off"]], verdict: "On an officer's desk in a minute, with nothing left to type.", tone: "ok" }
      : { log: [["10:02", "Form received"], ["10:02", s ? "Signature can't be read" : "All fields read"], ["10:03", a ? "Address differs from the register" : "Address matches"], ["10:03", "Sent to an officer, with the doubt marked"]], verdict: s && a ? "Two doubts, both marked. The officer sees exactly where to look." : "One doubt, marked in red. Nothing is guessed.", tone: "hold" },
  },
  healthcare: {
    kind: "sim", title: "Who can open the record?", text: "Choose a person and what they're trying to see.",
    picks: [{ k: "w", label: "Who's asking", options: ["Doctor", "Nurse", "Billing", "Visitor"] }, { k: "p", label: "What they open", options: ["Clinical notes", "Lab results", "Invoice"] }],
    run: ({ w, p }) => {
      const ok = [[1, 1, 1], [1, 1, 0], [0, 0, 1], [0, 0, 0]][w][p], who = ["Doctor", "Nurse", "Billing", "Visitor"][w], what = ["clinical notes", "lab results", "invoice"][p];
      return ok
        ? { log: [["10:18", `${who} asks for the ${what}`], ["10:18", "Role checked"], ["10:18", "Opened"], ["10:18", "Name and time written to the log"]], verdict: "Opened, and on the record.", tone: "ok" }
        : { log: [["10:18", `${who} asks for the ${what}`], ["10:18", "Role checked"], ["10:18", "Refused"], ["10:18", "Attempt written to the log"]], verdict: "Refused. The attempt is logged too.", tone: "stop" };
    },
  },
  education: {
    kind: "sim", title: "Spot who needs help", text: "Change one student's week and see what the teacher sees.",
    picks: [{ k: "m", label: "Lessons missed", options: ["None", "One", "Three"] }, { k: "q", label: "Last quiz", options: ["82%", "61%", "38%"] }],
    run: ({ m, q }) => {
      const s = m + q;
      if (!s) return { log: [["Mon", "Attended"], ["Wed", "Quiz: 82%"], ["Fri", "Unit complete"]], verdict: "On track. No message needed.", tone: "ok" };
      if (s < 3) return { log: [["Mon", m ? "Missed a lesson" : "Attended"], ["Wed", `Quiz: ${["82%", "61%", "38%"][q]}`], ["Wed", "Recap and practice quiz offered"], ["Fri", "Teacher sees the result"]], verdict: "A short recap goes out by itself. The teacher stays informed.", tone: "hold" };
      return { log: [["Mon", m > 1 ? "Third lesson missed" : "Missed a lesson"], ["Wed", `Quiz: ${["82%", "61%", "38%"][q]}`], ["Wed", "Moved to the top of the teacher's list"], ["Thu", "Teacher calls home"]], verdict: "This one needs a person. The teacher knows by Wednesday.", tone: "stop" };
    },
  },
};

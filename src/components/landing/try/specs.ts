import type { IconName } from "@/components/mock/kit";

/**
 * One small tool per landing page. Calculators use plain arithmetic on the visitor's own numbers.
 * Simulators play back a scripted example. Nothing is sent anywhere.
 */
export interface Field { k: string; label: string; min: number; max: number; step: number; v: number; show: (n: number) => string }
/** `rows` shows the working. `chart` draws values over time, with an optional limit and marked point. */
export interface CalcOut { big: string; line: string; bars?: [string, number, string][]; chart?: { x: string[]; a: number[]; y: [number, number]; u?: [string, string]; lim?: [number, string]; mark?: [number, string] }; rows: [string, string][]; note: string }
/** log: [time, icon, what happened, detail, "!" when urgent or "+" when settled]. facts: [icon, label, value]. */
export interface SimOut { state: string; facts: [IconName, string, string][]; score?: [string, number, number]; log: [string, IconName, string, string, string?][]; verdict: string; tone: "ok" | "hold" | "stop" }

export type TrySpec =
  | { kind: "calc"; title: string; text: string; icon: IconName; name: string; fields: Field[]; run: (v: Record<string, number>) => CalcOut }
  | { kind: "check"; title: string; text: string; ask: [string, string][]; done: string; unit: string }
  | { kind: "sim"; title: string; text: string; icon: IconName; name: string; sub: string; picks: { k: string; label: string; options: string[] }[]; run: (s: Record<string, number>) => SimOut }
  | { kind: "rank"; title: string; text: string; weights: string[]; options: { name: string; text: string; scores: number[] }[] }
  | { kind: "hub"; title: string; text: string; choices: string[]; start: string[] }
  /** Weeks are examples, to show how size affects the order. */
  | { kind: "plan"; title: string; text: string; choices: [string, number][]; start: string[]; groups: string[]; size: number };

const num = (n: number) => Math.round(n).toLocaleString("en-CA");
const cash = (n: number) => `$${num(n)}`;
const pct = (n: number) => `${n}%`;
const field = (k: string, label: string, min: number, max: number, step: number, v: number, show: (n: number) => string = num): Field => ({ k, label, min, max, step, v, show });

export const trySpecs: Record<string, TrySpec> = {
  /* Services */
  "ai-automation": {
    kind: "calc", icon: "clock", name: "Time estimate", title: "How many hours could you get back?", text: "Move the sliders to match one process in your team.",
    fields: [field("c", "Cases each month", 100, 10000, 100, 2000), field("m", "Minutes per case today", 2, 45, 1, 12), field("s", "Share the system could handle", 10, 90, 5, 65, pct)],
    run: ({ c, m, s }) => {
      const now = (c * m) / 60, then = (c * (1 - s / 100) * m + (c * s) / 100) / 60;
      return { big: `${num(now - then)} hours`, line: "freed every month", bars: [["Today", 100, `${num(now)} h`], ["After", (then / now) * 100, `${num(then)} h`]], rows: [["Handled by the system", `${num((c * s) / 100)} cases`], ["Left for people", `${num(c * (1 - s / 100))} cases`], ["Working days freed", num((now - then) / 7.5)]], note: "Allows one minute to check each automated case. Build and running costs aren't included." };
    },
  },
  "integration-and-professional-services": {
    kind: "hub", title: "Pick the tools you use. Watch the wiring", text: "Joining every tool to every other one gets out of hand fast. A shared hub keeps it simple.",
    choices: ["Zoho CRM", "SAP", "Shopify", "Slack", "Salesforce", "Stripe", "QuickBooks", "Power BI", "Zendesk", "HubSpot"], start: ["Zoho CRM", "SAP", "Shopify", "Slack", "Stripe"],
  },
  development: {
    kind: "plan", title: "Plan your first release", text: "Tap what matters most, in order. The first three go live first, so you learn from real use early.",
    choices: [["Sign in", 1], ["Search", 2], ["Online payment", 3], ["Mobile app", 6], ["Approvals", 2], ["Reports", 2], ["Notifications", 1], ["File upload", 1], ["Admin area", 2]], start: ["Sign in", "Search", "Approvals", "Reports"],
    groups: ["Release 1", "Release 2", "Release 3"], size: 3,
  },
  "cloud-infrastructure": {
    kind: "calc", icon: "server", name: "Server schedule", title: "What do idle servers cost you?", text: "Test and office systems rarely need to run at night or on weekends.",
    fields: [field("n", "Servers that could sleep", 2, 200, 2, 30), field("c", "Cost per server, per hour", 5, 300, 5, 40, (v) => `$${(v / 100).toFixed(2)}`), field("h", "Hours needed each week", 20, 168, 4, 60)],
    run: ({ n, c, h }) => {
      const full = (n * c * 730) / 100, need = (full * h) / 168;
      return { big: cash(full - need), line: "a month you could stop paying", bars: [["Always on", 100, cash(full)], ["On a schedule", (need / full) * 100, cash(need)]], rows: [["Hours running each week", `${h} of 168`], ["Hours switched off", `${168 - h}`], ["Saved in a year", cash((full - need) * 12)]], note: "Based on 730 hours in a month. Storage and licences aren't included." };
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
    kind: "calc", icon: "coins", name: "Cash runway", title: "How long does your cash last?", text: "Three numbers are enough for a first look.",
    fields: [field("cash", "Cash in the bank", 50, 5000, 50, 600, (v) => `$${num(v)}k`), field("i", "Income each month", 0, 1000, 10, 80, (v) => `$${num(v)}k`), field("o", "Costs each month", 10, 1000, 10, 130, (v) => `$${num(v)}k`)],
    run: ({ cash: b, i, o }) => {
      const gap = o - i, months = gap > 0 ? b / gap : Infinity;
      const a = Array.from({ length: 13 }, (_, n) => Math.max(0, b - gap * n)), top = Math.max(...a) * 1.15;
      const chart = { x: ["Now", "3 mo", "6 mo", "9 mo", "12 mo"], a, y: [0, Math.max(top, 1)] as [number, number], u: ["$", "k"] as [string, string] };
      const rows: [string, string][] = [["Each month", `${gap > 0 ? "-" : "+"}$${num(Math.abs(gap))}k`], ["In six months", `$${num(Math.max(0, b - gap * 6))}k`], ["In a year", `$${num(Math.max(0, b - gap * 12))}k`]];
      return months === Infinity
        ? { big: "Growing", line: `by $${num(-gap)}k a month`, chart, rows, note: "Income covers costs on these figures. A forecast would test how long that holds." }
        : { big: `${months > 60 ? "60+" : months.toFixed(1).replace(/\.0$/, "")} months`, line: "of cash at this pace", chart: months <= 12 ? { ...chart, mark: [Math.min(12, Math.ceil(months)), "Runs out"] as [number, string] } : chart, rows, note: "Assumes income and costs stay flat. A real forecast adds seasons, tax and late payers." };
    },
  },
  "business-transformation": {
    kind: "rank", title: "Which project goes first?", text: "Set what matters to you this year and see the order change.",
    weights: ["Saves money", "Quick to do", "Customers notice", "Staff want it"],
    options: [{ name: "Automate billing", text: "Fewer errors, faster payment", scores: [9, 6, 4, 6] }, { name: "Customer portal", text: "Self-service, any time", scores: [5, 3, 10, 6] }, { name: "One staff directory", text: "Joiners and leavers in one place", scores: [3, 9, 1, 8] }, { name: "Replace the ERP", text: "Everything on one system", scores: [7, 1, 3, 3] }],
  },
  "business-process-outsourcing": {
    kind: "calc", icon: "headphones", name: "Staffing plan", title: "How many people does your queue need?", text: "Compare a normal day with your busiest one.",
    fields: [field("c", "Contacts on a normal day", 50, 5000, 50, 600), field("m", "Minutes per contact", 1, 30, 1, 6), field("p", "Extra on the busiest day", 0, 200, 10, 60, pct)],
    run: ({ c, m, p }) => {
      const need = (n: number) => Math.ceil((n * m) / (8 * 60 * 0.8)), a = need(c), b = need(c * (1 + p / 100));
      return { big: `${a} to ${b} people`, line: "depending on the day", bars: [["Normal day", (a / b) * 100, `${a}`], ["Busiest day", 100, `${b}`]], rows: [["Contacts, normal day", num(c)], ["Contacts, busiest day", num(c * (1 + p / 100))], ["Extra people for the peak", `${b - a}`]], note: "Assumes eight-hour shifts with 80% of the time spent on contacts. The gap between the two is what flexible cover is for." };
    },
  },
  /* Solutions */
  "digital-engineering-cloud": {
    kind: "sim", icon: "rocket", name: "Release 41", sub: "Merged by Leo at 09:00", title: "Ship a release", text: "Break something on purpose and see what your customers notice.",
    picks: [{ k: "t", label: "Automated tests", options: ["All pass", "One fails"] }, { k: "l", label: "First hour live", options: ["Runs well", "Errors rise"] }],
    run: ({ t, l }) => {
      const facts = (users: string, live: string, back: string): SimOut["facts"] => [["clipboard", "Tests", t ? "213 of 214" : "214 of 214"], ["users", "Saw the new version", users], ["globe", "Live now", live], ["undo", "Way back", back]];
      return t
        ? { state: "!Stopped", facts: facts("Nobody", "Version 40", "Not needed"), log: [["09:00", "code", "New version built", "From the main branch"], ["09:06", "alert", "One test fails", "Checkout total is wrong", "!"], ["09:06", "lock", "Release stopped", "By rule, no one had to decide"], ["09:07", "user", "Leo told", "With the failing line of code"]], verdict: "Customers saw nothing. The fault never left the building.", tone: "stop" }
        : l
          ? { state: "~Undone", facts: facts("5%, for 13 min", "Version 40", "Used at 09:23"), log: [["09:06", "clipboard", "214 tests pass", "Plus security scan"], ["09:10", "users", "Live for 5% of users", "Watching errors and speed"], ["09:22", "alert", "Errors above the limit", "2.1%, the limit is 1%", "!"], ["09:23", "undo", "Version 40 restored", "Automatically", "+"]], verdict: "A few people saw it for 13 minutes. Then the old version came back by itself.", tone: "hold" }
          : { state: "+Live", facts: facts("Everyone", "Version 41", "One click"), log: [["09:06", "clipboard", "214 tests pass", "Plus security scan"], ["09:10", "users", "Live for 5% of users", "Watching errors and speed"], ["09:40", "activity", "Errors normal", "0.2%, the limit is 1%"], ["09:41", "globe", "Live for everyone", "Release notes sent", "+"]], verdict: "Released before the morning meeting.", tone: "ok" };
    },
  },
  "cybersecurity-resilience": {
    kind: "sim", icon: "shieldalert", name: "Incident 0091", sub: "Tuesday, 02:14", title: "A password has just been stolen", text: "Change the controls and watch how far the attacker gets.",
    picks: [{ k: "m", label: "Multi-factor sign-in", options: ["On", "Off"] }, { k: "a", label: "Access", options: ["Only what's needed", "Everything"] }, { k: "b", label: "Backups", options: ["Tested", "Never tested"] }],
    run: ({ m, a, b }) => !m
      ? { state: "+Blocked", facts: [["key", "Password", "Stolen"], ["mail", "Mailboxes opened", "0"], ["folder", "Files reached", "0"], ["clock", "Time offline", "None"]], log: [["02:14", "globe", "Sign-in from a new country", "Correct password", "!"], ["02:14", "mobile", "Second check requested", "Sent to the owner's phone"], ["02:15", "lock", "Sign-in refused", "Nobody answered"], ["02:16", "refresh", "Password reset", "Owner told by phone", "+"]], verdict: "Stopped at the door.", tone: "ok" }
      : !a
        ? { state: "~Contained", facts: [["key", "Password", "Stolen"], ["mail", "Mailboxes opened", "1"], ["folder", "Files reached", "0"], ["clock", "Time offline", "None"]], log: [["02:15", "mail", "One mailbox opened", "Nothing asked for a second check", "!"], ["02:31", "bank", "Tries the finance system", "Refused, not part of the role"], ["02:32", "bell", "Alert raised", "On-call team notified"], ["02:34", "lock", "Session closed", "Password reset", "+"]], verdict: "One mailbox exposed. The damage stopped there.", tone: "hold" }
        : { state: "!Offline", facts: [["key", "Password", "Stolen"], ["mail", "Mailboxes opened", "61"], ["folder", "Files reached", "All"], ["clock", "Time offline", b ? "Days" : "10 hours"]], log: [["02:20", "folder", "Finance, HR and files opened", "One account could reach it all", "!"], ["03:05", "lock", "Files locked for ransom", "Every shared drive", "!"], ["08:10", "users", "Staff arrive", "Nothing opens"], b ? ["09:00", "x", "Backup won't restore", "Nobody had ever tried it", "!"] : ["12:00", "undo", "Backup restored", "Rehearsed in May", "+"]], verdict: b ? "Days offline, and data that may not come back." : "A bad morning. But you're running again the same day.", tone: "stop" },
  },
  "advisory-managed-services": {
    kind: "plan", title: "Put your year in order", text: "Tap the projects on your list, most important first. We'd challenge the order, then plan it properly.",
    choices: [["New CRM", 12], ["Clean up data", 6], ["Cut software costs", 4], ["Security review", 3], ["Hire a tech lead", 8], ["Automate billing", 8], ["Open a new market", 16], ["Raise funding", 14], ["Move to the cloud", 14]], start: ["Clean up data", "New CRM", "Automate billing", "Security review"],
    groups: ["First quarter", "Second quarter", "Later"], size: 2,
  },
  /* Industries */
  finance: {
    kind: "sim", icon: "card", name: "Payment 77120", sub: "Card ending 4417", title: "Be the payment", text: "Change the details and see what gets through.",
    picks: [{ k: "a", label: "Amount", options: ["$84", "$2,900"] }, { k: "w", label: "Where", options: ["Home city", "Abroad"] }, { k: "d", label: "Device", options: ["Known phone", "New phone"] }],
    run: ({ a, w, d }) => {
      const s = 8 + a * 26 + w * 24 + d * 30;
      const facts: SimOut["facts"] = [["bank", "Amount", a ? "$2,900.00" : "$84.20"], ["store", "Merchant", a ? "Lumen Travel" : "Greenfield Grocery"], ["pin", "Where", w ? "Lisbon, Portugal" : "Toronto, Canada"], ["mobile", "Device", d ? "First time seen" : "Used for 14 months"]];
      const score: SimOut["score"] = ["Risk score", s, 40], tap: SimOut["log"][number] = ["0.0 s", "card", "Card tapped", `${a ? "Lumen Travel" : "Greenfield Grocery"}, contactless`];
      const why = [a && "amount", w && "country", d && "device"].filter(Boolean).join(", ");
      if (s < 40) return { state: "+Cleared", facts, score, log: [tap, ["0.1 s", "gauge", `Scored ${s} out of 100`, why ? `Only one thing is unusual: ${why}` : "Matches her usual pattern"], ["0.2 s", "shieldcheck", "Below the limit of 40", "No question needed"], ["0.3 s", "check", "Payment cleared", "Receipt printed", "+"]], verdict: "Cleared before the receipt prints.", tone: "ok" };
      if (s < 70) return { state: "~Confirmed", facts, score, log: [tap, ["0.1 s", "gauge", `Scored ${s} out of 100`, `Unusual: ${why}`, "!"], ["0.4 s", "mobile", "App asks: was this you?", "No money has moved"], ["9.0 s", "check", "Customer confirms", "Payment cleared", "+"]], verdict: "One question, then it goes through.", tone: "hold" };
      return { state: "!Held", facts, score, log: [tap, ["0.1 s", "gauge", `Scored ${s} out of 100`, `Unusual: ${why}`, "!"], ["0.3 s", "lock", "Payment held", "No money has moved"], ["0.4 s", "user", "Passed to an analyst", "With the reasons listed"]], verdict: "Held. A person looks before any money moves.", tone: "stop" };
    },
  },
  retail: {
    kind: "calc", icon: "boxes", name: "Reorder point", title: "When will this item run out?", text: "Try your bestseller.",
    fields: [field("s", "In stock now", 10, 2000, 10, 240), field("d", "Sold each day", 1, 200, 1, 22), field("l", "Days for a delivery", 1, 60, 1, 7)],
    run: ({ s, d, l }) => {
      const left = s / d, order = Math.floor(left - l), days = Math.max(left, l) * 1.1;
      const a = Array.from({ length: 13 }, (_, n) => Math.max(0, s - (d * days * n) / 12));
      return {
        big: order > 0 ? `Order in ${order} days` : "Order today", line: order > 0 ? `You run out in ${Math.floor(left)} days` : `You run out in ${Math.floor(left)} days and delivery takes ${l}`,
        chart: { x: ["Today", `${Math.round(days / 2)} days`, `${Math.round(days)} days`], a, y: [0, s * 1.15], lim: [Math.min(s, d * l), "Order here"], mark: order > 0 ? [Math.min(12, Math.round((order / days) * 12)), "Place the order"] : [0, "Place the order"] },
        rows: [["Sold during delivery", `${num(d * l)} units`], ["Stock lasts", `${Math.floor(left)} days`], ["Delivery takes", `${l} days`]], note: "Assumes steady sales. A forecast also uses season, weather and promotions.",
      };
    },
  },
  manufacturing: {
    kind: "calc", icon: "temp", name: "Press 4, bearing", title: "How long until this bearing fails?", text: "Set the readings from one machine.",
    fields: [field("t", "Temperature now", 40, 95, 1, 68, (v) => `${v} °C`), field("r", "Rise per shift", 1, 40, 1, 8, (v) => `${(v / 10).toFixed(1)} °C`), field("m", "Limit for the part", 60, 120, 1, 85, (v) => `${v} °C`)],
    run: ({ t, r, m }) => {
      const left = Math.max(0, Math.floor((m - t) / (r / 10))), span = Math.max(left * 1.15, 3);
      const a = Array.from({ length: 13 }, (_, i) => t + ((r / 10) * span * i) / 12), lo = Math.floor((t - 6) / 5) * 5;
      return {
        big: left ? `${left} shifts` : "Stop now", line: left ? `left before the limit, about ${Math.max(1, Math.round(left / 3))} days on three shifts` : "The part is already at its limit",
        chart: { x: ["Now", `${Math.round(span / 2)} shifts`, `${Math.round(span)} shifts`], a, y: [lo, Math.max(m, a[12]) + 5], u: ["", "°"], lim: [m, `Limit ${m} °C`], mark: left ? [Math.min(12, Math.round((left / span) * 12)), "Replace before this"] : [0, "At the limit"] },
        rows: [["Now", `${t} °C`], ["Rise per shift", `${(r / 10).toFixed(1)} °C`], ["Room left", `${Math.max(0, m - t)} °C`]], note: "A straight-line estimate. A trained model also uses vibration, load and past failures.",
      };
    },
  },
  government: {
    kind: "sim", icon: "file", name: "Application 3307", sub: "Business permit, form B-12", title: "Process an application", text: "Most go straight through. Make this one difficult.",
    picks: [{ k: "s", label: "The scan", options: ["Clear", "Blurred"] }, { k: "a", label: "The address", options: ["Matches", "Different"] }],
    run: ({ s, a }) => {
      const facts: SimOut["facts"] = [["user", "Name", "A. Rahman"], ["store", "Activity", "Home bakery"], ["pin", "Address", a ? "41 Elm Street" : "14 Elm Street"], ["pen", "Signature", s ? "Can't be read" : "Read"]];
      return !s && !a
        ? { state: "+Ready", facts, log: [["10:02", "mail", "Form received", "From a phone, 2 pages"], ["10:02", "scan", "All fields read", "Name, activity, address, date"], ["10:03", "database", "Matches the register", "Same person, same address"], ["10:03", "check", "Ready for sign-off", "On the officer's list", "+"]], verdict: "On an officer's desk in a minute, with nothing left to type.", tone: "ok" }
        : { state: "~With an officer", facts, log: [["10:02", "mail", "Form received", "From a phone, 2 pages"], ["10:02", s ? "alert" : "scan", s ? "Signature can't be read" : "All fields read", s ? "Page 2 is blurred" : "Name, activity, address, date", s ? "!" : undefined], ["10:03", a ? "alert" : "database", a ? "Address differs" : "Address matches", a ? "The register says 14 Elm Street" : "Same as the register", a ? "!" : undefined], ["10:03", "user", "Sent to an officer", "With the doubt marked"]], verdict: s && a ? "Two doubts, both marked. The officer sees exactly where to look." : "One doubt, marked in red. Nothing is guessed.", tone: "hold" };
    },
  },
  healthcare: {
    kind: "sim", icon: "lock", name: "Record 44817", sub: "Every request is checked", title: "Who can open the record?", text: "Choose a person and what they're trying to see.",
    picks: [{ k: "w", label: "Who's asking", options: ["Doctor", "Nurse", "Billing", "Visitor"] }, { k: "p", label: "What they open", options: ["Clinical notes", "Lab results", "Invoice"] }],
    run: ({ w, p }) => {
      const ok = [[1, 1, 1], [1, 1, 0], [0, 0, 1], [0, 0, 0]][w][p], who = ["Doctor", "Nurse", "Billing", "Visitor"][w], what = ["clinical notes", "lab results", "invoice"][p];
      const person = ["Dr. Lena Osei", "Sara Lind", "Tom Becker", "Unknown"][w];
      const facts: SimOut["facts"] = [["user", "Person", person], ["badge", "Role", who], ["file", "Asking for", what[0].toUpperCase() + what.slice(1)], ["key", "Role allows it", ok ? "Yes" : "No"]];
      return ok
        ? { state: "+Opened", facts, log: [["10:18", "user", `${who} asks for the ${what}`, "Signed in with two steps"], ["10:18", "key", "Role checked", `${who}s may read this`.replace("Billings", "Billing staff")], ["10:18", "eye", "Opened", "Read only", "+"], ["10:18", "history", "Written to the log", `${person}, reason, time`]], verdict: "Opened, and on the record.", tone: "ok" }
        : { state: "!Refused", facts, log: [["10:18", "user", `${who} asks for the ${what}`, w === 3 ? "Not signed in" : "Signed in with two steps"], ["10:18", "key", "Role checked", "Not part of this role", "!"], ["10:18", "lock", "Refused", "Nothing was shown"], ["10:18", "history", "Written to the log", "Reviewed every week"]], verdict: "Refused. The attempt is logged too.", tone: "stop" };
    },
  },
  education: {
    kind: "sim", icon: "cap", name: "Liam, Biology 11", sub: "Week 6 of 18", title: "Spot who needs help", text: "Change one student's week and see what the teacher sees.",
    picks: [{ k: "m", label: "Lessons missed", options: ["None", "One", "Three"] }, { k: "q", label: "Last quiz", options: ["82%", "61%", "38%"] }],
    run: ({ m, q }) => {
      const s = m + q, mark = ["82%", "61%", "38%"][q];
      const facts: SimOut["facts"] = [["calendar", "Attendance", ["100%", "92%", "75%"][m]], ["clipboard", "Last quiz", mark], ["users", "Class average", "74%"], ["flag", "On the teacher's list", s < 1 ? "No" : s < 3 ? "Watch" : "First"]];
      if (!s) return { state: "+On track", facts, log: [["Mon", "check", "Attended", "Handed in the lab report"], ["Wed", "clipboard", "Quiz: 82%", "Above the class average"], ["Thu", "book", "Reading finished", "Two pages ahead"], ["Fri", "check", "Unit complete", "Next unit opens on Monday", "+"]], verdict: "On track. No message needed.", tone: "ok" };
      if (s < 3) return { state: "~Watch", facts, log: [["Mon", m ? "calendar" : "check", m ? "Missed a lesson" : "Attended", m ? "Slides and recording sent" : "All lessons this week", m ? "!" : undefined], ["Wed", "clipboard", `Quiz: ${mark}`, q ? "Below the class average" : "Above the class average", q ? "!" : undefined], ["Wed", "idea", "Short recap offered", "Five minutes, plus a practice quiz"], ["Fri", "user", "Teacher sees the result", "Before the next unit", "+"]], verdict: "A short recap goes out by itself. The teacher stays informed.", tone: "hold" };
      return { state: "!Needs help", facts, log: [["Mon", "calendar", m > 1 ? "Third lesson missed" : "Missed a lesson", "Slides and recording sent", "!"], ["Wed", "clipboard", `Quiz: ${mark}`, "Well below the class average", "!"], ["Wed", "flag", "Top of the teacher's list", "With both reasons shown"], ["Thu", "phone", "Teacher calls home", "Meeting agreed for Monday", "+"]], verdict: "This one needs a person. The teacher knows by Wednesday.", tone: "stop" };
    },
  },
};

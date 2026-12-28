import type { Field, SimOut, Tools } from "@/components/landing/try/types";
import { money, whole } from "@/i18n/text";
import { currency } from "./currency";

/**
 * The interactive tools of the India site: texts, sums and sample data in rupees.
 * Written out in full, because only the visitor's own version is downloaded.
 */
const num = (n: number) => whole(currency, n);
const cash = (n: number) => money(currency, n);
/** Large amounts the way people say them: ₹84,500, ₹4.2 lakh, ₹1.85 crore. */
const rupees = (n: number) => {
  const a = Math.abs(n), short = (x: number) => String(Number(x.toFixed(2)));
  return a < 99999.5 ? cash(n) : a < 9999500 ? `₹${short(n / 1e5)} lakh` : `₹${short(n / 1e7)} crore`;
};
/** The runway tool counts in lakhs. */
const lakh = (n: number) => rupees(n * 1e5);
const pct = (n: number) => `${n}%`;
const field = (k: string, label: string, min: number, max: number, step: number, v: number, show: (n: number) => string = num): Field => ({ k, label, min, max, step, v, show });

export const tools: Tools = {
  /* Services */
  "ai-automation": {
    kind: "calc", name: "Time estimate", title: "How many hours could you get back?", text: "Think of one process, such as entering supplier bills, and move the sliders to match it.",
    fields: [field("c", "Cases each month", 100, 20000, 100, 3000), field("m", "Minutes per case today", 2, 45, 1, 10), field("s", "Share the system could handle", 10, 90, 5, 65, pct)],
    run: ({ c, m, s }) => {
      const now = (c * m) / 60, then = (c * (1 - s / 100) * m + (c * s) / 100) / 60;
      return { big: `${num(now - then)} hours`, line: "freed every month", bars: [["Today", 100, `${num(now)} h`], ["After", (then / now) * 100, `${num(then)} h`]], rows: [["Handled by the system", `${num((c * s) / 100)} cases`], ["Left for people", `${num(c * (1 - s / 100))} cases`], ["Working days freed", num((now - then) / 8)]], note: "Allows one minute to check each automated case and counts eight hours in a working day. Build and running costs aren't included." };
    },
  },
  "integration-and-professional-services": {
    kind: "hub", title: "Pick the tools you use. Watch the wiring", text: "Joining every tool to every other one gets out of hand fast. A shared hub keeps it simple.",
    choices: ["Zoho CRM", "SAP", "Tally", "Shopify", "Slack", "Salesforce", "Freshdesk", "Power BI", "Google Workspace", "HubSpot"], start: ["Zoho CRM", "SAP", "Tally", "Shopify", "Freshdesk"],
  },
  development: {
    kind: "plan", title: "Plan your first release", text: "Tap what matters most, in order. The first three go live first, so you learn from real use early.",
    choices: [["Sign in with OTP", 1], ["Search", 2], ["UPI payment", 3], ["Mobile app", 6], ["Approvals", 2], ["GST invoices", 2], ["Hindi and English", 2], ["Reports", 2], ["Admin area", 2]], start: ["Sign in with OTP", "Search", "UPI payment", "GST invoices"],
    groups: ["Release 1", "Release 2", "Release 3"], size: 3,
  },
  "cloud-infrastructure": {
    kind: "calc", name: "Server schedule", title: "What do idle servers cost you?", text: "Test and office systems rarely need to run at night or on Sundays.",
    fields: [field("n", "Servers that could sleep", 2, 200, 2, 30), field("c", "Cost per server, per hour", 2, 150, 1, 14, cash), field("h", "Hours needed each week", 20, 168, 4, 72)],
    run: ({ n, c, h }) => {
      const full = n * c * 730, need = (full * h) / 168;
      return { big: rupees(full - need), line: "a month you could stop paying", bars: [["Always on", 100, rupees(full)], ["On a schedule", (need / full) * 100, rupees(need)]], rows: [["Hours running each week", `${h} of 168`], ["Hours switched off", `${168 - h}`], ["Saved in a year", rupees((full - need) * 12)]], note: "Based on 730 hours in a month. Storage, licences and GST aren't included." };
    },
  },
  cybersecurity: {
    kind: "check", title: "Seven questions to ask today", text: "Switch on the ones you can answer yes to, with proof.", unit: "covered", done: "Strong start. The next question is whether you could show the evidence.",
    ask: [["Everyone uses multi-factor sign-in", "Turn on multi-factor sign-in, starting with administrators."], ["We restored a backup in the last six months", "Restore one real backup this month and time it."], ["Access ends the day someone leaves", "Match your account list against the staff list."], ["We keep system logs for 180 days, in India", "Switch on logs and check where they're stored. CERT-In asks for 180 days."], ["Someone owns each security alert", "Name one person per alert type."], ["Suppliers' access is reviewed", "Ask who outside the company can sign in, and why."], ["We could report an incident within six hours", "Write down who tells CERT-In, what they send and who covers at night."]],
  },
  consultation: {
    kind: "rank", title: "Weigh up a real decision", text: "Say what matters most to you. The order changes as you do.",
    weights: ["Low cost", "Low risk", "Speed", "Easy to leave later"],
    options: [{ name: "Keep and fix", text: "Repair the ERP you have", scores: [9, 4, 7, 4] }, { name: "Upgrade in stages", text: "One plant or branch at a time", scores: [6, 8, 6, 7] }, { name: "Replace it all", text: "Move to a new product", scores: [3, 3, 4, 5] }, { name: "Build your own", text: "Custom, fully yours", scores: [2, 4, 2, 10] }],
  },
  "fractional-cto": {
    kind: "check", title: "Who owns these decisions?", text: "Switch on each one that has a named owner today.", unit: "have an owner", done: "Every decision has an owner. You may only need a second opinion now and then.",
    ask: [["Which technology we build on", "Architecture has no owner. That gets expensive to change later."], ["Which vendors we sign with", "Nobody is comparing vendors. Look at the renewals due this financial year."], ["What the team works on next", "Priorities have no owner. Start with one ranked list."], ["Personal data and security risk", "Security has no owner. Name one now, before the DPDP duties start in May 2027."], ["Hiring engineers", "Nobody owns technical hiring. Agree what good looks like."], ["Explaining technology to the board", "The board has no technical voice. Start with one page a month."]],
  },
  "fractional-cfo": {
    kind: "calc", name: "Cash runway", title: "How long does your cash last?", text: "Three numbers are enough for a first look.",
    fields: [field("cash", "Cash in the bank", 5, 2000, 5, 240, lakh), field("i", "Income each month", 0, 500, 1, 22, lakh), field("o", "Costs each month", 1, 500, 1, 40, lakh)],
    run: ({ cash: b, i, o }) => {
      const gap = o - i, months = gap > 0 ? b / gap : Infinity;
      const a = Array.from({ length: 13 }, (_, n) => Math.max(0, b - gap * n)), top = Math.max(...a) * 1.15;
      const chart = { x: ["Now", "3 mo", "6 mo", "9 mo", "12 mo"], a, y: [0, Math.max(top, 1)] as [number, number] };
      const rows: [string, string][] = [["Each month", gap ? `${gap > 0 ? "-" : "+"}${lakh(Math.abs(gap))}` : cash(0)], ["In six months", lakh(Math.max(0, b - gap * 6))], ["In a year", lakh(Math.max(0, b - gap * 12))]];
      if (!gap) return { big: "Break-even", line: "Income just covers costs", chart, rows, note: "One late payment tips this either way. A forecast shows which month it could happen." };
      return months === Infinity
        ? { big: "Growing", line: `by ${lakh(-gap)} a month`, chart, rows, note: "Income covers costs on these figures. A forecast would test how long that holds." }
        : { big: months < 1 ? "Under a month" : months > 60 ? "Over 5 years" : `${months.toFixed(1).replace(/\.0$/, "")} months`, line: "of cash at this pace", chart: months <= 12 ? { ...chart, mark: Math.min(12, Math.ceil(months)) } : chart, rows, note: "Assumes income and costs stay flat. A real forecast adds festive seasons, GST, advance tax and late payers." };
    },
  },
  "business-transformation": {
    kind: "rank", title: "Which project goes first?", text: "Set what matters to you this year and see the order change.",
    weights: ["Saves money", "Quick to do", "Customers notice", "Staff want it"],
    options: [{ name: "Automate GST billing", text: "Fewer errors, faster payment", scores: [9, 6, 4, 6] }, { name: "Dealer and customer portal", text: "Self-service, any time", scores: [5, 3, 10, 6] }, { name: "One staff directory", text: "Joiners and leavers in one place", scores: [3, 9, 1, 8] }, { name: "Replace the ERP", text: "Every plant on one system", scores: [7, 1, 3, 3] }],
  },
  "business-process-outsourcing": {
    kind: "calc", name: "Staffing plan", title: "How many people does your queue need?", text: "Compare a normal day with your busiest one, such as the week before Diwali.",
    fields: [field("c", "Contacts on a normal day", 50, 10000, 50, 1200), field("m", "Minutes per contact", 1, 30, 1, 5), field("p", "Extra on the busiest day", 0, 200, 10, 80, pct)],
    run: ({ c, m, p }) => {
      const need = (n: number) => Math.ceil((n * m) / (8 * 60 * 0.8)), a = need(c), b = need(c * (1 + p / 100));
      return { big: a === b ? `${num(a)} ${a === 1 ? "person" : "people"}` : `${num(a)} to ${num(b)} people`, line: a === b ? "on any day" : "depending on the day", bars: [["Normal day", (a / b) * 100, num(a)], ["Busiest day", 100, num(b)]], rows: [["Contacts, normal day", num(c)], ["Contacts, busiest day", num(c * (1 + p / 100))], ["Extra people for the peak", num(b - a)]], note: "Assumes eight-hour shifts with 80% of the time spent on contacts. Weekly offs and leave need extra people. The gap between the two days is what flexible cover is for." };
    },
  },
  /* Solutions */
  "digital-engineering-cloud": {
    kind: "sim", icon: "rocket", name: "Release 41", sub: "Merged by Arjun at 09:00", title: "Ship a release", text: "Break something on purpose and see what your customers notice.",
    picks: [{ k: "t", label: "Automated tests", options: ["All pass", "One fails"] }, { k: "l", label: "First hour live", options: ["Runs well", "Errors rise"] }],
    run: ({ t, l }) => t
      ? { state: "!Stopped", log: [["09:00", "New version built"], ["09:06", "UPI refund test fails", "!"], ["09:06", "Release stopped"], ["09:07", "Arjun told"]], verdict: "Customers saw nothing. The fault never left the building.", tone: "stop" }
      : l
        ? { state: "~Undone", log: [["09:06", "214 tests pass"], ["09:10", "Live for 5% of users"], ["09:22", "Errors above the limit", "!"], ["09:23", "Version 40 restored", "+"]], verdict: "A few people saw it for 13 minutes. Then the old version came back by itself.", tone: "hold" }
        : { state: "+Live", log: [["09:06", "214 tests pass"], ["09:10", "Live for 5% of users"], ["09:40", "Errors normal"], ["09:41", "Live for everyone", "+"]], verdict: "Released before the shops open.", tone: "ok" },
  },
  "cybersecurity-resilience": {
    kind: "sim", icon: "shieldalert", name: "Incident 0091", sub: "Tuesday, 02:14", title: "A password has just been stolen", text: "Change the controls and watch how far the attacker gets.",
    picks: [{ k: "m", label: "Multi-factor sign-in", options: ["On", "Off"] }, { k: "a", label: "Access", options: ["Only what's needed", "Everything"] }, { k: "b", label: "Backups", options: ["Tested", "Never tested"] }],
    run: ({ m, a, b }) => !m
      ? { state: "+Blocked", log: [["02:14", "Sign-in from a new country", "!"], ["02:14", "Second check requested"], ["02:15", "Sign-in refused"], ["02:16", "Password reset", "+"]], verdict: "Stopped at the door.", tone: "ok" }
      : !a
        ? { state: "~Contained", log: [["02:15", "One mailbox opened", "!"], ["02:32", "Alert raised"], ["02:34", "Session closed"], ["05:40", "Reported to CERT-In", "+"]], verdict: "One mailbox exposed. Closed in minutes and reported inside the six hours.", tone: "hold" }
        : { state: "!Offline", log: [["02:20", "Finance, HR and files opened", "!"], ["03:05", "Files locked for ransom", "!"], ["08:10", "Staff arrive, CERT-In told"], b ? ["09:00", "Backup won't restore", "!"] : ["12:00", "Backup restored", "+"]], verdict: b ? "Days offline, and data that may not come back." : "A bad morning. But you're running again the same day.", tone: "stop" },
  },
  "advisory-managed-services": {
    kind: "plan", title: "Put your year in order", text: "Tap the projects on your list, most important first. We'd challenge the order, then plan it properly.",
    choices: [["New CRM", 12], ["Clean up data", 6], ["Cut software costs", 4], ["DPDP readiness", 10], ["Hire a tech lead", 8], ["Automate GST billing", 8], ["Open a second plant", 16], ["Raise funding", 14], ["Move to the cloud", 14]], start: ["Clean up data", "DPDP readiness", "Automate GST billing", "New CRM"],
    groups: ["April to June", "July to September", "Later"], size: 2,
  },
  /* Industries */
  finance: {
    kind: "sim", icon: "mobile", name: "UPI payment 77120", sub: "From a savings account", title: "Be the payment", text: "Change the details and see what gets through.",
    picks: [{ k: "a", label: "Amount", options: ["₹640", "₹48,000"] }, { k: "w", label: "Paid to", options: ["Local kirana", "New payee"] }, { k: "d", label: "Device", options: ["Known phone", "New phone"] }],
    run: ({ a, w, d }) => {
      const s = 8 + a * 26 + w * 24 + d * 30, score: SimOut["score"] = ["Risk score", s];
      const tap: SimOut["log"][number] = ["0.0 s", "UPI PIN accepted"], scored = `Scored ${s} out of 100`;
      if (s < 40) return { state: "+Cleared", score, log: [tap, ["0.1 s", scored], ["0.2 s", "Below the limit of 40"], ["0.3 s", "Payment cleared", "+"]], verdict: "Cleared before the shop's speaker announces it.", tone: "ok" };
      if (s < 70) return { state: "~Confirmed", score, log: [tap, ["0.1 s", scored, "!"], ["0.4 s", "App asks: do you know this payee?"], ["9.0 s", "Customer confirms", "+"]], verdict: "One question, then it goes through.", tone: "hold" };
      return { state: "!Held", score, log: [tap, ["0.1 s", scored, "!"], ["0.3 s", "Payment held"], ["0.4 s", "Passed to an analyst"]], verdict: "Held. A person looks before any money moves.", tone: "stop" };
    },
  },
  retail: {
    kind: "calc", name: "Reorder point", title: "When will this item run out?", text: "Try your bestseller, first with normal sales, then with a festival week.",
    fields: [field("s", "In stock now", 10, 5000, 10, 480), field("d", "Sold each day", 1, 500, 1, 36), field("l", "Days for a delivery", 1, 60, 1, 6)],
    run: ({ s, d, l }) => {
      const left = s / d, order = Math.floor(left - l), days = Math.max(left, l) * 1.1, last = Math.floor(left);
      const say = (n: number) => `${num(n)} ${n === 1 ? "day" : "days"}`;
      const a = Array.from({ length: 13 }, (_, n) => Math.max(0, s - (d * days * n) / 12));
      return {
        big: order > 0 ? `Order in ${say(order)}` : "Order today", line: order > 0 ? `You run out in ${say(last)}` : last ? `You run out in ${say(last)} and delivery takes ${say(l)}` : `You run out today and delivery takes ${say(l)}`,
        chart: { x: ["Today", say(Math.max(1, Math.round(days / 2))), say(Math.max(2, Math.round(days)))], a, y: [0, s * 1.15], lim: [Math.min(s, d * l), "Order here"], mark: order > 0 ? Math.min(12, Math.round((order / days) * 12)) : 0 },
        rows: [["Sold during delivery", `${num(d * l)} ${d * l === 1 ? "unit" : "units"}`], ["Stock lasts", last ? say(last) : "Less than a day"], ["Delivery takes", say(l)]], note: "Assumes steady sales. A forecast also uses season, weather, festivals and offers.",
      };
    },
  },
  manufacturing: {
    kind: "calc", name: "Press 4, bearing", title: "How long until this bearing fails?", text: "Set the readings from one machine.",
    fields: [field("t", "Temperature now", 40, 95, 1, 68, (v) => `${v} °C`), field("r", "Rise per shift", 1, 40, 1, 8, (v) => `${(v / 10).toFixed(1)} °C`), field("m", "Limit for the part", 60, 120, 1, 85, (v) => `${v} °C`)],
    run: ({ t, r, m }) => {
      const left = Math.max(0, Math.floor((m - t) / (r / 10))), span = Math.max(left * 1.15, 3), days = Math.max(1, Math.round(left / 3));
      const a = Array.from({ length: 13 }, (_, i) => t + ((r / 10) * span * i) / 12), lo = Math.floor((t - 6) / 5) * 5;
      return {
        big: left ? `${left} ${left === 1 ? "shift" : "shifts"}` : "Stop now", line: left ? `left before the limit, about ${days} ${days === 1 ? "day" : "days"} on three shifts` : m > t ? "The next shift takes the part past its limit" : "The part is already at its limit",
        chart: { x: ["Now", `${Math.round(span / 2)} shifts`, `${Math.round(span)} shifts`], a, y: [lo, Math.max(m, a[12]) + 5], lim: [m, `Limit ${m} °C`], mark: left ? Math.min(12, Math.round((left / span) * 12)) : 0 },
        rows: [["Now", `${t} °C`], ["Rise per shift", `${(r / 10).toFixed(1)} °C`], ["Room left", `${Math.max(0, m - t)} °C`]], note: "A straight-line estimate. A trained model also uses vibration, load, summer heat on the shop floor and past failures.",
      };
    },
  },
  government: {
    kind: "sim", icon: "file", name: "Application 3307", sub: "Trade licence, form B-12", title: "Process an application", text: "Most go straight through. Make this one difficult.",
    picks: [{ k: "s", label: "The scan", options: ["Clear", "Blurred"] }, { k: "a", label: "The address", options: ["Matches", "Different"] }],
    run: ({ s, a }) => !s && !a
      ? { state: "+Ready", log: [["10:02", "Form received in Hindi"], ["10:02", "All fields read"], ["10:03", "Matches the property register"], ["10:03", "Ready for sign-off", "+"]], verdict: "On an officer's desk in a minute, with nothing left to type.", tone: "ok" }
      : { state: "~With an officer", log: [["10:02", "Form received in Hindi"], s ? ["10:02", "Signature can't be read", "!"] : ["10:02", "All fields read"], a ? ["10:03", "Address differs from the register", "!"] : ["10:03", "Address matches"], ["10:03", "Sent to an officer"]], verdict: s && a ? "Two doubts, both marked. The officer sees exactly where to look." : "One doubt, marked in red. Nothing is guessed.", tone: "hold" },
  },
  healthcare: {
    kind: "sim", icon: "lock", name: "Record 44817", sub: "Every request is checked", title: "Who can open the record?", text: "Choose who is asking and what they want to see. Another hospital also needs the patient's consent.",
    picks: [{ k: "w", label: "Who's asking", options: ["Doctor", "Nurse", "Billing", "Other hospital"] }, { k: "p", label: "What they open", options: ["Clinical notes", "Lab results", "Invoice"] }, { k: "c", label: "Consent to share", options: ["Given", "Not given"] }],
    run: ({ w, p, c }) => {
      const outside = w === 3, role = [[1, 1, 1], [1, 1, 0], [0, 0, 1], [1, 1, 0]][w][p], ok = role && !(outside && c);
      const who = ["Doctor", "Nurse", "Billing", "Other hospital"][w], what = ["clinical notes", "lab results", "invoice"][p];
      const asks: SimOut["log"][number] = ["10:18", `${who} asks for the ${what}`], check = outside ? "Consent checked" : "Role checked";
      return ok
        ? { state: "+Opened", log: [asks, ["10:18", check], ["10:18", "Opened", "+"], ["10:18", "Written to the log"]], verdict: outside ? "Shared, because the patient agreed. The log shows it." : "Opened, and on the record.", tone: "ok" }
        : { state: "!Refused", log: [asks, ["10:18", check, "!"], ["10:18", "Refused"], ["10:18", "Written to the log"]], verdict: outside && role ? "Refused until the patient agrees. The attempt is logged too." : "Refused. The attempt is logged too.", tone: "stop" };
    },
  },
  education: {
    kind: "sim", icon: "cap", name: "Rohan, Class 11 Biology", sub: "Week 6 of 18", title: "Spot who needs help", text: "Change one student's week and see what the teacher sees.",
    picks: [{ k: "m", label: "Lessons missed", options: ["None", "One", "Three"] }, { k: "q", label: "Last quiz", options: ["82%", "61%", "38%"] }],
    run: ({ m, q }) => {
      const s = m + q, quiz = `Quiz: ${["82%", "61%", "38%"][q]}`;
      if (!s) return { state: "+On track", log: [["Mon", "Attended"], ["Wed", quiz], ["Thu", "Reading finished"], ["Fri", "Unit complete", "+"]], verdict: "On track. No message needed.", tone: "ok" };
      if (s < 3) return { state: "~Watch", log: [m ? ["Mon", m > 1 ? "Third lesson missed" : "Missed a lesson", "!"] : ["Mon", "Attended"], q ? ["Wed", quiz, "!"] : ["Wed", quiz], ["Wed", "Short recap offered"], ["Fri", "Teacher sees the result", "+"]], verdict: "A short recap goes out by itself. The teacher stays informed.", tone: "hold" };
      return { state: "!Needs help", log: [["Mon", m > 1 ? "Third lesson missed" : "Missed a lesson", "!"], ["Wed", quiz, "!"], ["Wed", "Top of the teacher's list"], ["Thu", "Teacher calls the parents", "+"]], verdict: "This one needs a person. The teacher knows by Wednesday.", tone: "stop" };
    },
  },
};

import type { Shot } from "@/components/mock/shot-types";
import { media } from "@/content/media";

/** One small mockup per offer in services.ts, in the same order. Names, companies and figures are invented samples. */
export const serviceShots: Record<string, Shot[]> = {
  "ai-automation": [
    { k: "chat", bg: "sky", q: "Where is my delivery?", a: "It left Hamilton at 07:40 and should reach you before noon.", src: "Carrier record, 08:14", tag: ["headphones", "Sam can take over"] },
    { k: "ask", bg: "desk", i: "alert", t: "Bank details have changed", s: "Harbour Lines, invoice 1042", n: "$4,200", yes: "Call supplier", no: "Reject" },
    { k: "trend", bg: "sage", dark: true, t: "Winter coats, next 8 weeks", n: "1,480", d: "a week", a: [30, 34, 32, 41, 48], b: [48, 60, 72, 64], x: ["Now", "Week 4", "Week 8"] },
    { k: "talk", bg: "brush", i: "pen", t: "Draft report", p: "Here's May in three lines, ready for your edits.", r: [["Closed", "1,204 tickets"], ["Cause", "Password resets"], ["Fix", "A self-service page"]], busy: "Dana is editing", ask: "Make it shorter", pills: ["Sources: 4"] },
    { k: "race", bg: "lilac", t: "Where AI is worth it", r: [["Invoice reading", 90, "Pilot"], ["Policy search", 72, "Pilot"], ["Approvals", 48, "Use a rule"], ["Complaints", 22, "Leave it"]] },
  ],
  "integration-and-professional-services": [
    { k: "apps", bg: "haze", t: "Zoho, in step with the rest", s: "Synced 2 seconds ago", n: ["Zoho CRM", "Shopify", "QuickBooks", "Slack"] },
    { k: "code", bg: "stone", t: "assistant.yml", l: ["# what it may do", "read: orders, products", "+ write: draft replies", "never: refunds", "log: every call"], ok: "48 test questions passed" },
    { k: "trend", bg: "pine", t: "Checkout response", n: "43 ms", d: "-6 ms", a: [46, 44, 49, 45, 52, 47, 43], x: ["08:00", "12:00", "16:00"] },
    { k: "nest", bg: "racks", r: [["monitor", "Your app", "Service desk"], ["brain", "Gemma 2, tuned", "Two servers"], ["database", "Your data", "Never leaves"]] },
    { k: "race", bg: "mist", t: "One gateway, several models", r: [["Command R+", 94, "Search"], ["Meta AI", 82, "Drafting"], ["Gemma 2", 66, "Sorting"], ["BLOOM", 34, "Testing"]] },
  ],
  development: [
    { k: "phone", bg: "warehouse", v: "jobs" },
    { k: "code", bg: "sand", t: "deploy.yml", l: ["region: ca-central", "replicas: 2 to 12", "+ grows at lunch", "+ shrinks at night"], ok: "Live in 3 minutes" },
    { k: "meter", bg: "dawn", t: "Match confidence", n: 86, of: "%", say: "Under 90%, a person checks it.", ends: ["Unsure", "Sure"], up: true },
    { k: "step", bg: "sage", t: "Request leave", at: 2, of: 3, q: "How many days?", v: "3 days", pick: ["1", "3 days", "A week"], go: "Send to Omar" },
    { k: "note", bg: "office", i: "temp", tone: "rose", t: "Cold room 5 is at 7.1 °C", s: "Door open for 6 minutes", more: ["check", "mint", "Cold room 2 is fine", "3.8 °C"] },
  ],
  "cloud-infrastructure": [
    { k: "track", bg: "sky", t: "Moving to the cloud", s: "31 of 46", r: [["Web and mail", "Moved in March", "done"], ["CRM and files", "Moved in May", "done"], ["Stock system", "Tonight, 23:00", "now"], ["ERP", "July", "next"]] },
    { k: "duo", bg: "clay", t: "Each system in the right place", a: ["27", "In the public cloud"], b: ["19", "Private or on site"], r: [["Saved each month", "$14k"]] },
    { k: "code", bg: "racks", t: "main.tf", l: ["cluster: shop", "+ servers: 3 to 8", "+ backups: daily", "+ way back: tested"], ok: "12 changes, 0 destroyed" },
    { k: "seal", bg: "lilac", i: "finger", say: "Checked just now", t: "Leo can change servers", s: "For the next 8 hours, then it closes" },
    { k: "note", bg: "city", i: "check", tone: "mint", t: "Disk added, nobody noticed", s: "02:44, no downtime", more: ["alert", "rose", "Disk on db-2 at 85%", "02:41"] },
  ],
  cybersecurity: [
    { k: "note", bg: "racks", i: "lock", tone: "ink", t: "Unusual sign-in closed", s: "02:15, one minute after it began", more: ["alert", "rose", "Sign-in from a new country", "02:14"] },
    { k: "duo", bg: "sand", t: "ISO 27001 readiness", a: ["64%", "With evidence"], b: ["34", "Controls to go"], r: [["First to fix", "Shared logins"]] },
    { k: "todo", bg: "mist", t: "Cloud settings", r: [["Storage is private", true], ["Logging is on", true], ["Admins use two steps", true], ["Port 3389 is open", false]], tag: ["alert", "One to fix"] },
    { k: "seal", bg: "pine", i: "key", say: "Access removed", t: "Last day: 30 May", s: "All 9 accounts closed by 17:00" },
    { k: "track", bg: "stone", t: "Incident 0091", s: "11:04", r: [["Laptop cut off", "After 4 minutes", "done"], ["Cause traced", "One attachment", "done"], ["Who needs to know?", "Rina decides", "now"], ["Restore and test", "From last night", "next"]] },
  ],
  consultation: [
    { k: "race", bg: "haze", t: "What to fund first", r: [["Fix the basics", 91, "91"], ["Customer portal", 74, "78"], ["Automate billing", 58, "64"], ["New website", 26, "32"]] },
    { k: "versus", bg: "pine", c: ["Vendor A", "Vendor B", "Build"], hi: 1, r: [["Fits the process", [0, 1, 1]], ["Within budget", [1, 1, 0]], ["Live this year", [1, 1, 0]], ["Easy to leave", [0, 1, 1]]] },
    { k: "duo", bg: "sage", t: "Approving one quote", a: ["3 days", "Waiting"], b: ["32 min", "Working"], r: [["The delay", "One signature"]] },
    { k: "apps", bg: "dawn", t: "61 links become 23", s: "One shared API in the middle", n: ["SAP", "Salesforce", "Shopify", "Power BI"] },
    { k: "todo", bg: "room", t: "Ready for you?", r: [["AI document reading", true], ["Sensor tracking, as a pilot", true], ["AR training", false], ["Blockchain", false]] },
  ],
  "fractional-cto": [
    { k: "track", bg: "dune", t: "This year's plan", s: "3 goals", r: [["Steady platform", "First quarter", "done"], ["Launch mobile", "Now", "now"], ["Enter a new market", "Fourth quarter", "next"]] },
    { k: "bars", bg: "lilac", t: "Sign-ups finished", n: "71%", d: "+18%", r: [["W1", 48], ["W2", 52], ["W3", 60], ["W4", 71]], hi: 3 },
    { k: "bill", bg: "desk", t: "Hosting contract", n: "$112k", s: "a year, down from $148k", act: ["refresh", "Switch before 30 September"], r: [["Notice to leave", "30 days"], ["Effort", "6 weeks"]] },
    { k: "todo", bg: "clay", t: "Risks this month", r: [["Shared password gone", true], ["Data rules drafted", true], ["Backups restored once", false]] },
    { k: "slots", bg: "sky", t: "Your CTO this week", s: "Two days, agreed up front", d: [["Mon", "2"], ["Tue", "3"], ["Wed", "4"], ["Thu", "5"]], on: 1, h: ["Team", "Design", "Hiring"], at: 1, go: "Book time on Tuesday" },
  ],
  "fractional-cfo": [
    { k: "bars", bg: "sage", t: "Revenue this year", n: "$1.28M", d: "+4% on plan", r: [["Q1", 64], ["Q2", 70], ["Q3", 84], ["Q4", 92]], hi: 3 },
    { k: "sum", bg: "meadow", glass: "Cash position", t: "All accounts", s: "Updated 08:00", v: "$612,480", d: "+3.2%", a: [40, 44, 42, 50, 48, 58, 63], r: [["Coming in", "$148,200"], ["Going out", "$96,750"], ["Lasts", "14 months"]] },
    { k: "papers", bg: "sand", d: [["filecheck", "Data room", "Ready for investors"], ["bars", "Financial model", ""], ["users", "Cap table", ""]], r: [["Documents", "64 of 64"], ["Term sheet", "Two points open"]] },
    { k: "todo", bg: "mist", t: "Next 90 days", r: [["Sales tax, 31 July", true], ["Payroll, 15 August", true], ["Audit file, 1 September", false]] },
    { k: "duo", bg: "city", t: "Entering a new market", a: ["$640k", "Open an office"], b: ["$180k", "Find a partner"], r: [["Breaks even", "Month 9"]] },
  ],
  "business-transformation": [
    { k: "duo", bg: "grass", t: "One customer request", a: ["14", "Steps before"], b: ["6", "Steps now"], r: [["Answered", "The same day"]] },
    { k: "sum", bg: "stone", t: "Orders today", s: "Every channel", v: "2,520", d: "+7%", a: [30, 34, 33, 41, 46, 52], r: [["South", "880"], ["East", "720"], ["West", "540"]] },
    { k: "track", bg: "haze", t: "Old system, new system", s: "Side by side", r: [["Orders", "Moved", "done"], ["Customers", "Moved", "done"], ["Stock", "This month", "now"], ["Finance", "July", "next"]] },
    { k: "race", bg: "clay", t: "Trained before launch", r: [["Finance", 100, "42 of 42"], ["Support", 100, "20 of 20"], ["Stores", 74, "118 of 160"], ["Warehouse", 55, "21 of 38"]] },
    { k: "trend", bg: "sage", dark: true, t: "Pages printed a month", n: "16,500", d: "-73%", a: [61, 58, 51, 43, 31, 22, 16], x: ["Last May", "November", "May"] },
  ],
  "business-process-outsourcing": [
    { k: "chat", bg: "clay", q: "My parcel arrived damaged.", a: "I'm sorry, Marcus. A new one leaves today. No need to send the old one back.", src: "Lena, 3 minutes", by: "headphones" },
    { k: "sum", bg: "dawn", t: "Timesheets, week 22", s: "Batch 14", v: "60 of 60", r: [["Read by itself", "57"], ["Checked by a person", "3"], ["Sent to payroll", "16:20"]] },
    { k: "slots", bg: "office", t: "Helen Marsh said yes", s: "Marsh Dental, first meeting", d: [["Tue", "3"], ["Wed", "4"], ["Thu", "5"], ["Fri", "6"]], on: 2, h: ["10:00", "11:30", "14:00"], at: 0, go: "Confirm Thursday, 10:00" },
    { k: "track", bg: "mist", t: "VPN won't connect", s: "21 min", r: [["Known fix sent", "Didn't help", "done"], ["First line", "Settings checked", "done"], ["Second line", "Certificate replaced", "done"], ["Guide updated", "One minute next time", "now"]] },
    { k: "duo", bg: "lilac", t: "Who answered today", a: ["508", "The AI agent"], b: ["104", "A person"], r: [["Complaints", "Always a person"]] },
  ],
};

/** For pages that show a person instead of a screen. */
export const leadShot: Shot = { k: "face", bg: "sand", src: media.advisor.src, focus: "22% 20%", t: "Your lead", s: "First meeting to handover", b: "Chosen by you" };

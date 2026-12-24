import type { AppSpec, Mock, WindowSpec } from "@/components/mock/types";
import type { ScoreSpec } from "./types";

type Kpi = WindowSpec["kpi"];
const w = (on: number, title: string, sub: string, act: string, kpi: Kpi, side: Mock): WindowSpec => ({ on, title, sub, act, kpi, side });

/** The app around each page's large pictures, one screen per feature, in the same order as the features. All sample data. */
export const appScreens: Record<string, { app: AppSpec; items: WindowSpec[] }> = {
  "services/ai-automation": {
    app: { app: "Operations desk", icon: "bot", user: "Dana Cole|Operations", nav: [["inbox", "Conversations", "3"], ["workflow", "Workflows", "9"], ["line", "Forecasts"], ["pen", "Documents"], ["idea", "Ideas"], ["book", "Knowledge"], ["bars", "Reports"]] },
    items: [
      w(0, "Conversations", "Web chat, phone and email", "Take over", [["Waiting now", "3", "-14"], ["Answered today", "412", undefined, "3,4,4,5,6,7,8"], ["Passed to a person", "38"], ["Median reply", "9 s"]],
        { k: "ring", i: "pie", t: "Why people ask", s: "Today", v: 61, n: "61%", cap: "order status", r: [["Order status", 61, "251"], ["Returns", 22, "91"], ["Other", 17, "70"]] }),
      w(1, "Invoice reading", "Accounts payable", "New workflow", [["Read today", "286", undefined, "4,5,5,6,7,7,9"], ["Posted", "241"], ["Need a person", "9", "!2 urgent"], ["Time per invoice", "40 s"]],
        { k: "table", i: "user", t: "Waiting for you", s: "9 invoices", c: ["Invoice", "Why"], r: [["Harbour Lines|$4,200", "!New bank"], ["Cedar Print|$1,350", "~Price"], ["Maple Hosting|$11,800", "~Limit"], ["Lakeview|$900", "~Unclear"]] }),
      w(2, "Demand forecast", "Winter coats, 14 stores", "Order stock", [["Forecast error", "8%", "-5"], ["Items to reorder", "14"], ["Likely to run out", "2", "!Calgary"], ["Next review", "Monday"]],
        { k: "table", i: "store", t: "Stock to move", s: "Suggested", c: ["Store", "Send"], r: [["Calgary|0 left", "40"], ["Halifax|6 left", "18"], ["Ottawa|9 left", "12"], ["Toronto|38 left", "0"]] }),
      w(3, "Drafts", "Written by AI, edited by people", "New draft", [["Drafts today", "27"], ["Edited before sending", "19"], ["Time to draft", "2 min", "-28 min"], ["Sources linked", "100%"]],
        { k: "log", i: "history", t: "Changes", s: "Who did what", r: [["09:02", "spark", "First draft", "From May's tickets"], ["09:14", "pen", "Dana edited", "Shorter summary"], ["09:15", "file", "Sources checked", "4 of 4 open", "+"], ["09:20", "chat", "Comment added", "One figure to add"]] }),
      w(4, "Ideas", "Every request, scored the same way", "Add idea", [["Reviewed", "22"], ["Worth a pilot", "4"], ["A rule is enough", "7"], ["Stopped", "11"]],
        { k: "ring", i: "target", t: "Invoice reading", s: "Pilot starts 3 March", v: 88, n: "88", cap: "score out of 100", r: [["Time saved", 94, "High"], ["Data ready", 86, "Good"], ["Risk", 24, "Low"]] }),
    ],
  },
  "services/business-transformation": {
    app: { app: "Programme", icon: "refresh", user: "Omar Haddad|Programme lead", nav: [["workflow", "Processes", "6"], ["bars", "Data"], ["server", "Systems", "12"], ["users", "People"], ["leaf", "Footprint"], ["flag", "Milestones"], ["file", "Decisions"]] },
    items: [
      w(0, "Customer requests", "Simplified in March, automated in April", "Edit steps", [["Steps", "6", "-8"], ["Time to answer", "5 h", "-67 h"], ["Same-day replies", "82%", undefined, "2,3,3,5,6,7,8"], ["Reopened", "3%"]],
        { k: "table", i: "user", t: "Exceptions", s: "For Omar today", c: ["Request", "Why"], r: [["Halden Group", "~Credit"], ["Orchard Labs", "~Address"], ["Pike & Sons", "!Duplicate"], ["Vega Foods", "~Credit"]] }),
      w(1, "Orders", "One set of figures for everyone", "Share", [["Sources joined", "7"], ["Reports retired", "31"], ["Refreshed", "Hourly", "+On time"], ["Weekly users", "184", undefined, "3,4,5,5,6,8,9"]],
        { k: "table", i: "database", t: "Sources", s: "All checked", c: ["Source", "State"], r: [["Web shop", "+Synced"], ["ERP", "+Synced"], ["Tills", "+Synced"], ["Marketplace", "~4 min ago"]] }),
      w(2, "Systems", "9 of 12 moved", "Plan a move", [["Moved", "9 of 12"], ["Planned downtime", "0 h"], ["Old servers left", "3"], ["Running cost", "-31%"]],
        { k: "log", i: "server", t: "Finance move", s: "Sunday night", r: [["22:00", "lock", "Changes paused", "Told on Friday"], ["23:10", "database", "Data copied", "1.2 million rows"], ["01:30", "check", "Totals match", "By Finance", "+"], ["02:00", "undo", "Way back kept", "For 30 days"]] }),
      w(3, "People", "Ready before launch, not after", "Invite", [["Trained", "180", undefined, "2,3,4,6,7,8,9"], ["Still to do", "42", "~This week"], ["Questions open", "6"], ["Champions", "11"]],
        { k: "chart", bars: true, i: "users", t: "Using the new way", s: "Share of staff", x: ["W1", "W2", "W3", "W4"], a: [18, 41, 63, 82], y: [0, 105], u: ["", "%"], mark: [3, "82%"] }),
      w(4, "Footprint", "Paper, energy and devices", "Export", [["Paper", "-73%"], ["Energy", "-18%", undefined, "9,8,8,7,6,6,5"], ["Devices reused", "240"], ["Printers left", "4"]],
        { k: "ring", i: "leaf", t: "Where it came from", s: "Paper saved", v: 73, n: "73%", cap: "less than last year", r: [["Digital forms", 58, "58%"], ["E-signatures", 27, "27%"], ["Other", 15, "15%"]] }),
    ],
  },
  "services/cloud-infrastructure": {
    app: { app: "Cloud control", icon: "cloud", user: "Priya Nair|Cloud lead", nav: [["route", "Migration", "15"], ["layers", "Placement"], ["rocket", "Releases", "23"], ["shieldcheck", "Security", "4"], ["activity", "Operations"], ["coins", "Costs"], ["file", "Runbooks"]] },
    items: [
      w(0, "Migration", "31 of 46 workloads moved", "Schedule move", [["Workloads", "46"], ["Moved", "31", undefined, "1,2,3,5,6,7,9"], ["Way back tested", "31 of 31", "+All"], ["Next move", "Tonight"]],
        { k: "table", i: "calendar", t: "Next moves", s: "All outside hours", c: ["System", "State"], r: [["CRM|Tonight, 23:00", "+Ready"], ["Files|Friday, 22:00", "+Ready"], ["Stock|12 June", "~Testing"], ["ERP|July", "=Planning"]] }),
      w(1, "Placement", "Each workload where it runs best", "Compare cost", [["On site", "8"], ["Private", "11"], ["Public", "27"], ["Saved each month", "$14k"]],
        { k: "ring", i: "coins", t: "Monthly cost", s: "By location", v: 54, n: "$26k", cap: "in total", r: [["Public", 54, "$14k"], ["Private", 31, "$8k"], ["On site", 15, "$4k"]] }),
      w(2, "Releases", "Every change goes through the same steps", "New release", [["This week", "23", undefined, "4,5,5,6,7,6,8"], ["Failed", "1", "~Undone"], ["Lead time", "38 min"], ["Tests", "214"]],
        { k: "log", i: "rocket", t: "Release 214", s: "By Leo Park", r: [["10:02", "merge", "Reviewed", "2 approvals"], ["10:05", "clipboard", "Tests passed", "214 of 214", "+"], ["10:09", "users", "5% of users", "Errors normal"], ["10:40", "globe", "Live for all", "Nothing to undo", "+"]] }),
      w(3, "Access and controls", "Checked every night", "Export evidence", [["Controls met", "92%", undefined, "5,6,6,7,7,8,8"], ["Open findings", "4"], ["Oldest", "6 days"], ["Two-step sign-in", "100%"]],
        { k: "table", i: "shieldalert", t: "Findings", s: "Worst first", c: ["Finding", "State"], r: [["Port 3389 open", "!Close"], ["Old key in use", "~Rotate"], ["Logs kept 7 days", "~Extend"], ["Unused account", "+Closed"]] }),
      w(4, "Operations", "Someone is always watching", "Open ticket", [["Uptime", "99.97%"], ["Tickets open", "2"], ["Cost this month", "$26k", "-$4k"], ["Answered in", "4 min"]],
        { k: "chart", i: "coins", t: "Daily cost", s: "Last 30 days", x: ["1", "10", "20", "30"], a: [1080, 1060, 990, 1010, 930, 880, 860], y: [600, 1200], u: ["$", ""], mark: [6, "$860"] }),
    ],
  },
  "services/consultation": {
    app: { app: "Decision room", icon: "scale", user: "Priya Nair|Adviser", nav: [["flag", "Strategy"], ["scale", "Options", "3"], ["workflow", "Processes"], ["network", "Architecture"], ["idea", "Technology", "12"], ["file", "Evidence", "27"], ["users", "Interviews"]] },
    items: [
      w(0, "Strategy", "One order of work, agreed by the board", "Share", [["Projects compared", "18"], ["Funded", "6"], ["Stopped", "5"], ["Freed budget", "$310k"]],
        { k: "table", i: "bars", t: "Why this order", s: "Score out of 100", c: ["Project", "Score"], r: [["Fix the basics", "%91"], ["Customer portal", "%78"], ["Billing", "%64"], ["New website", "%32"]] }),
      w(1, "Options", "Same questions for every product", "Add option", [["Products reviewed", "9"], ["Shortlist", "3"], ["Clients called", "7"], ["Decide by", "31 Mar"]],
        { k: "log", i: "phone", t: "Client calls", s: "Vendor B", r: [["Tue", "phone", "Retail, 400 staff", "Live in 5 months", "+"], ["Wed", "phone", "Logistics, 90 staff", "Good support"], ["Thu", "alert", "Food, 1,200 staff", "Reports are slow", "!"], ["Fri", "file", "Notes shared", "With your team"]] }),
      w(2, "Processes", "Timed on real cases, not in a workshop", "Add step", [["Cases followed", "40"], ["Steps", "41"], ["Without value", "17"], ["Hours a week", "96"]],
        { k: "ring", i: "clock", t: "Where time goes", s: "One quote", v: 94, n: "94%", cap: "is waiting", r: [["Waiting", 94, "!3.2 days"], ["Typing", 4, "50 min"], ["Deciding", 2, "10 min"]] }),
      w(3, "Architecture", "From 61 links to 23", "Export", [["Systems", "23"], ["Direct links today", "61", "!Too many"], ["After stage 2", "23"], ["First to go", "3"]],
        { k: "table", i: "link", t: "Fragile links", s: "Fix these first", c: ["Link", "Breaks"], r: [["ERP to shop", "!Weekly"], ["CRM to mail", "~Monthly"], ["Tills to ERP", "~Monthly"], ["HR to payroll", "+Rarely"]] }),
      w(4, "Technology", "What's ready, what isn't", "Add topic", [["Reviewed", "12"], ["Use now", "4"], ["Pilot", "2"], ["Wait", "6"]],
        { k: "ring", i: "scan", t: "Document reading", s: "Your 200 invoices", v: 90, n: "90", cap: "fit out of 100", r: [["Accuracy", 96, "96%"], ["Cost", 78, "Low"], ["Effort", 40, "6 weeks"]] }),
    ],
  },
  "solutions/ai-automation": {
    app: { app: "Assistant", icon: "spark", user: "Rina Shah|AI owner", nav: [["chat", "Ask", "318"], ["workflow", "Agents", "5"], ["line", "Forecasts"], ["server", "Hosting"], ["link", "Connections", "9"], ["shieldcheck", "Governance"], ["history", "Query log"]] },
    items: [
      w(0, "Ask", "Answers from your own documents", "New question", [["Documents", "8,412"], ["Questions today", "318", undefined, "3,4,5,5,7,8,8"], ["With a source", "96%"], ["Flagged", "2"]],
        { k: "page", i: "file", t: "Warranty terms", s: "Page 4 of 11", h: "Model 40", p: ["[Parts are covered for three years] from delivery. [Labour is covered for one year].", "Filters and seals are wear items."], r: [["Version", "2026-1"], ["Owner", "Service"]] }),
      w(1, "Service agent", "Finishes routine cases, asks about the rest", "Change limits", [["Cases today", "164", undefined, "4,5,6,6,7,8,9"], ["Finished alone", "139"], ["Sent to a person", "25"], ["Undone", "0"]],
        { k: "table", i: "sliders", t: "Limits", s: "Set by you", c: ["Action", "Up to"], r: [["Refund", "$500"], ["Discount", "10%"], ["Change address", "Always"], ["Close account", "Never"]] }),
      w(2, "Forecasts", "Tested on the past before anyone relies on them", "Run again", [["Error", "7%", "-6"], ["Horizon", "8 weeks"], ["Last trained", "Sunday"], ["Warnings", "1", "~Online"]],
        { k: "table", i: "map", t: "By region", s: "Next 4 weeks", c: ["Region", "Change"], r: [["North", "+12%"], ["South", "-3%"], ["West", "+4%"], ["Online", "+21%"]] }),
      w(3, "Hosting", "Runs where your data already is", "Update model", [["Outside calls", "0", "+Blocked"], ["Servers", "4"], ["Load", "38%", undefined, "3,4,4,5,4,5,4"], ["Model version", "3"]],
        { k: "log", i: "history", t: "Model history", s: "Every version kept", r: [["May", "check", "Version 3 live", "233 of 240 passed", "+"], ["Apr", "x", "2b refused", "Worse on dates", "!"], ["Mar", "check", "Version 2 live", "221 of 240 passed"], ["Jan", "rocket", "First pilot", "One team"]] }),
      w(4, "Connections", "Through interfaces the vendors support", "Connect", [["Systems", "9"], ["Calls today", "12,040", undefined, "4,5,5,6,7,7,8"], ["Errors", "3"], ["Slowest", "0.8 s"]],
        { k: "table", i: "key", t: "What it may do", s: "Least access needed", c: ["System", "Access"], r: [["SAP", "=Read"], ["Salesforce", "=Read"], ["Zendesk", "~Draft"], ["Finance", "!Never"]] }),
      w(5, "Governance", "Release 3 is waiting for sign-off", "Sign off", [["Test questions", "240"], ["Passed", "233"], ["Seen by people", "7"], ["Next review", "1 July"]],
        { k: "ring", i: "gauge", t: "Quality", s: "Since launch", v: 97, n: "97%", cap: "correct", r: [["Policies", 99, "99%"], ["Products", 97, "97%"], ["Dates", 92, "92%"]] }),
    ],
  },
  "solutions/advisory-managed-services": {
    app: { app: "Leadership view", icon: "briefcase", user: "Helen Marsh|Managing director", nav: [["route", "Technology"], ["coins", "Finance"], ["flag", "Projects", "11"], ["workflow", "Processes"], ["headphones", "Service desk", "12"], ["scale", "Decisions", "2"], ["file", "Board pack"]] },
    items: [
      w(0, "Technology", "Your CTO is in on Tuesday and Thursday", "Book time", [["Decisions made", "14"], ["Waiting", "2"], ["Next board", "12 May"], ["Contracts due", "3"]],
        { k: "log", i: "calendar", t: "This week", s: "Your CTO", r: [["Tue", "users", "One-to-ones", "4 engineers"], ["Tue", "layers", "Design review", "Payments"], ["Thu", "userplus", "Interview", "Engineering lead", "!"], ["Thu", "file", "Board note", "One page", "+"]] }),
      w(1, "Finance", "Your CFO closed April on day 6", "New scenario", [["Runway", "14 months", "+3"], ["Cash", "$600k", undefined, "6,5,6,5,6,6,7"], ["Late invoices", "6"], ["Month closed", "Day 6"]],
        { k: "table", i: "scale", t: "Scenarios", s: "Lowest cash", c: ["If", "Low"], r: [["As planned", "$520k"], ["Sales -10%", "$390k"], ["Hire two people", "$410k"], ["Client pays late", "$455k"]] }),
      w(2, "Projects", "11 on the list, 3 running", "Add project", [["Listed", "11"], ["Running", "3"], ["Stopped", "4"], ["Freed", "$180k"]],
        { k: "ring", i: "coins", t: "Budget used", s: "This year", v: 42, n: "42%", cap: "of $740k", r: [["Data", 78, "78%"], ["Security", 45, "45%"], ["CRM", 12, "12%"]] }),
      w(3, "Processes", "Expense claims, before and after", "Edit steps", [["Steps", "6", "-8"], ["Time", "5 h", "-67 h"], ["Hours saved a week", "31"], ["Forms", "1"]],
        { k: "chart", bars: true, i: "clock", t: "Hours per claim", s: "From photo to paid", x: ["Feb", "Mar", "Apr", "May"], a: [72, 58, 19, 5], y: [0, 90], mark: [3, "5 h"] }),
      w(4, "Service desk", "Run by our team, to your service levels", "Open queue", [["Open", "12"], ["Inside target", "94%", undefined, "6,7,7,8,8,9,9"], ["Longest wait", "4 min"], ["On shift", "18"]],
        { k: "log", i: "users", t: "Today's shift", s: "Lead: Lena Fischer", r: [["08:00", "users", "14 people start", "Phone and email"], ["11:00", "userplus", "4 people added", "For the lunch peak"], ["11:40", "alert", "Peak: 90 an hour", "Answered in 2 min", "!"], ["13:00", "check", "Back to normal", "Target met", "+"]] }),
      w(5, "Decisions", "Independent advice, nothing to sell", "Decide", [["Options", "3"], ["Evidence", "27 pages"], ["People asked", "14"], ["Decide by", "31 Mar"]],
        { k: "table", i: "clipboard", t: "Checked", s: "Before advising", c: ["Question", "State"], r: [["Cost", "+Checked"], ["Risk", "+Checked"], ["References", "+3 calls"], ["Exit terms", "~Open"]] }),
    ],
  },
  "industries/manufacturing": {
    app: { app: "Plant overview", icon: "factory", user: "Tom Becker|Shift lead", nav: [["factory", "Lines", "4"], ["wrench", "Maintenance", "2"], ["camera", "Quality"], ["truck", "Supply", "1"], ["calendar", "Planning"], ["temp", "Sensors", "212"], ["bars", "Reports"]] },
    items: [
      w(0, "Line 2", "Morning shift, week 23", "Log event", [["Machines", "38"], ["Running", "36"], ["Output", "97%", undefined, "7,8,8,8,9,8,9"], ["Watch", "2", "!Press 4"]],
        { k: "log", i: "bell", t: "This shift", s: "Line 2", r: [["06:00", "users", "Shift started", "11 people"], ["07:42", "alert", "Press 4 is warm", "78 °C and rising", "!"], ["07:44", "wrench", "Maintenance told", "Checks at 08:15"], ["08:20", "check", "Safe until Friday", "Speed cut by 10%", "+"]] }),
      w(1, "Maintenance", "Two parts to replace, both booked", "Book repair", [["Predicted faults", "2"], ["Caught early", "2", "+All"], ["Unplanned stops", "0"], ["Parts in stock", "91%"]],
        { k: "table", i: "wrench", t: "Booked work", s: "In planned gaps", c: ["Job", "When"], r: [["Press 4, bearing", "~Fri 14:00"], ["Line 3, belt", "=Mon 06:00"], ["Oven 2, seal", "=12 June"], ["Robot 7, check", "+Done"]] }),
      w(2, "Quality", "Every part is photographed", "Review", [["Checked", "4,812", undefined, "5,6,6,7,7,8,8"], ["Rejected", "31"], ["Missed", "0"], ["Pass rate", "99.4%"]],
        { k: "ring", i: "alert", t: "Why parts fail", s: "This week", v: 58, n: "31", cap: "rejected parts", r: [["Paint", 58, "18"], ["Weld", 29, "9"], ["Edge", 13, "4"]] }),
      w(3, "Supply", "One delay, already covered", "Reorder", [["Suppliers", "24"], ["On time", "22"], ["At risk", "2", "~Steel"], ["Days of stock", "9"]],
        { k: "table", i: "boxes", t: "Arriving", s: "This week", c: ["Material", "State"], r: [["Steel coil|Hamilton", "~Friday"], ["Resin|Two pallets", "+Thursday"], ["Bolts|40,000", "+Here"], ["Paint|600 litres", "+Here"]] }),
      w(4, "Planning", "Orders matched to real capacity", "Publish", [["Orders", "17"], ["Capacity used", "91%"], ["Overtime", "0 h"], ["Late orders", "0"]],
        { k: "chart", bars: true, i: "gauge", t: "Load by day", s: "Share of capacity", x: ["M", "T", "W", "T", "F"], a: [84, 91, 96, 88, 62], y: [0, 120], u: ["", "%"], lim: [100, "Full"], mark: [2, "96%"] }),
    ],
  },
  "industries/healthcare": {
    app: { app: "Clinic day", icon: "heart", user: "Dr. Lena Osei|General practice", nav: [["steth", "Review", "14"], ["calendar", "Calendar"], ["bars", "Planning"], ["video", "Video visits", "18"], ["lock", "Records"], ["pen", "Prescriptions", "4"], ["chat", "Messages", "6"]] },
    items: [
      w(0, "Review", "The tool sorts. A clinician decides.", "Open next", [["Waiting", "14"], ["Marked first", "2", "!Look first"], ["Longest wait", "25 min"], ["Signed today", "41"]],
        { k: "log", i: "steth", t: "Scan 2204", s: "J. Moreau", r: [["09:58", "camera", "Scan received", "From radiology"], ["09:59", "alert", "Marked", "Shadow, upper left", "!"], ["10:04", "eye", "Opened", "By Dr. Osei"], ["10:12", "pen", "Signed", "Follow-up booked", "+"]] }),
      w(1, "Calendar", "Patients book their own times", "New visit", [["Booked online", "64%", undefined, "4,5,5,6,7,8,8"], ["Missed visits", "3", "-7"], ["Next free", "Tue 14:20"], ["Reminders sent", "46"]],
        { k: "table", i: "clock", t: "Tuesday", s: "9 visits", c: ["Time", "State"], r: [["09:30|R. Osman", "+Arrived"], ["10:20|A. Khan, video", "+Ready"], ["11:40|P. Lind", "~Records"], ["14:20|Free", "=Open"]] }),
      w(2, "Planning", "Staff the right days", "Export", [["Expected visits", "212", "+18%"], ["Staffed for", "220"], ["Beds free", "9"], ["Vaccines left", "340"]],
        { k: "chart", bars: true, i: "users", t: "Next week", s: "Visits a day", x: ["M", "T", "W", "T", "F"], a: [36, 42, 52, 44, 38], y: [0, 60], mark: [2, "52"] }),
      w(3, "Video visit", "Aisha Khan, follow-up", "Write plan", [["Today", "18"], ["Average wait", "2 min"], ["Home readings", "146"], ["Need a visit", "1"]],
        { k: "page", i: "pen", t: "Visit note", s: "Draft", h: "Knee, week 6", p: ["Better. [Can use the stairs] without pain.", "Lower the dose for two weeks, then stop."], r: [["Next visit", "24 June"], ["Prescription", "Updated"]] }),
      w(4, "Record access", "Who opened what, and why", "Export log", [["Opened today", "1,204"], ["Refused", "3"], ["Reviewed", "All", "+Weekly"], ["Shared outside", "0"]],
        { k: "table", i: "key", t: "Roles", s: "Clinical notes", c: ["Role", "Access"], r: [["Doctor", "+Full"], ["Nurse", "+Read"], ["Billing", "!Refused"], ["Reception", "!Refused"]] }),
    ],
  },
  credentials: {
    app: { app: "Assurance file", icon: "shieldcheck", user: "Rina Shah|Your reviewer", nav: [["code", "Development"], ["badge", "Ownership"], ["users", "Suppliers", "2"], ["usercheck", "People", "6"], ["key", "Access", "9"], ["pin", "Locations", "2"], ["file", "Documents"]] },
    items: [
      w(0, "Release 14", "Evidence kept for every release", "Approve", [["Releases", "14"], ["Reviewed", "14 of 14", "+All"], ["Secrets found", "0"], ["Open warnings", "1"]],
        { k: "log", i: "history", t: "Release 14", s: "Wednesday", r: [["09:10", "users", "Reviewed twice", "By Leo and Mia"], ["09:14", "shieldcheck", "Scans clean", "Code and packages", "+"], ["09:20", "clipboard", "Tested", "In a separate copy"], ["Now", "user", "Your approval", "Then it ships", "!"]] }),
      w(1, "Ownership", "What you keep when the contract ends", "Download", [["Items listed", "38"], ["Yours", "38"], ["Ours", "0"], ["Third party", "6", "=Licensed"]],
        { k: "table", i: "file", t: "Clauses", s: "In your contract", c: ["Topic", "Where"], r: [["Code", "9.1"], ["Models, prompts", "9.2"], ["Your data", "9.4"], ["After we leave", "14.2"]] }),
      w(2, "Subcontractors", "Nobody joins without your yes", "Request", [["Named", "2"], ["Approved", "2", "+By you"], ["Waiting", "1"], ["Unapproved", "0"]],
        { k: "table", i: "building", t: "On this project", s: "Sample", c: ["Company", "State"], r: [["Hosting|Canada", "+Approved"], ["Testing|India", "+Approved"], ["Translation|Oman", "~Your call"]] }),
      w(3, "People", "Named, checked and signed", "Request CV", [["Team", "6"], ["Checked", "5"], ["No access yet", "1"], ["Agreements", "6 of 6"]],
        { k: "log", i: "usercheck", t: "New analyst", s: "Before day one", r: [["2 Jun", "file", "CV shared", "With you"], ["3 Jun", "check", "You said yes", "After a call", "+"], ["4 Jun", "search", "Checks", "Still running", "!"], ["Then", "key", "Access opened", "Test system only"]] }),
      w(4, "Access", "Only what the job needs", "Close access", [["Accounts", "9"], ["Expire in 30 days", "9"], ["Unused", "0"], ["Two-step sign-in", "100%"]],
        { k: "log", i: "history", t: "Access log", s: "Today", r: [["09:12", "key", "Test opened", "By an engineer"], ["11:40", "shield", "Live opened", "By the lead"], ["12:05", "lock", "Live closed", "25 minutes"], ["17:00", "check", "All closed", "End of day", "+"]] }),
      w(5, "Locations", "Agreed before work starts", "Change", [["Work sites", "2"], ["Data country", "1"], ["Outside links", "0", "+Off"], ["Copies abroad", "0"]],
        { k: "table", i: "pin", t: "Agreed places", s: "Sample", c: ["Place", "For"], r: [["Canada", "+Work, data"], ["India", "=Work only"], ["Elsewhere", "!Not allowed"]] }),
    ],
  },
};

/** Results boards for the solution pages. Same order as `measures`. */
export const solutionBoards: Record<string, { scores: ScoreSpec[] }> = {
  "ai-automation": {
    scores: [{ label: "Time per case, before and after", before: 12, after: 4, suffix: " min" }, { label: "Share of cases needing a person", before: 100, after: 28, suffix: "%" }, { label: "Answer accuracy on an agreed test set", before: 71, after: 96, suffix: "%" }, { label: "Cost per transaction", before: 8.4, after: 2.9, prefix: "$" }],
  },
  "digital-engineering-cloud": {
    scores: [{ label: "Lead time from request to release", before: 42, after: 9, suffix: " days" }, { label: "Failed releases", before: 18, after: 3, suffix: "%" }, { label: "Monthly infrastructure cost", before: 42, after: 26, prefix: "$", suffix: "k" }, { label: "Defects found after release", before: 31, after: 8 }],
  },
  "cybersecurity-resilience": {
    scores: [{ label: "Open high-risk findings", before: 24, after: 5 }, { label: "Time to detect and contain", before: 38, after: 2, suffix: " h" }, { label: "Recovery time in rehearsals", before: 26, after: 4, suffix: " h" }, { label: "Controls with current evidence", before: 41, after: 92, suffix: "%" }],
  },
  "advisory-managed-services": {
    scores: [{ label: "Roadmap milestones met", before: 45, after: 90, suffix: "%" }, { label: "Gap between budget and forecast", before: 22, after: 4, suffix: "%" }, { label: "Service levels achieved", before: 76, after: 95, suffix: "%" }, { label: "Cost per ticket", before: 11.5, after: 6.2, prefix: "$" }],
  },
};

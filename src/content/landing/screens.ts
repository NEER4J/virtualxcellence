import type { ScoreSpec, ScreenSpec, Visual } from "./types";

type Extra = Omit<ScreenSpec, "main">;
const x = (stats: ScreenSpec["stats"], side: Visual, toast?: string): Extra => ({ stats, side, toast });

/** Detail around each feature's main picture, in the same order as the features. */
export const screenExtras: Record<string, { app: string; items: Extra[] }> = {
  "services/ai-automation": { app: "Operations desk", items: [
    x([["Waiting", "3", "-14"], ["Answered today", "412"], ["Passed to a person", "38"]], { k: "bars", r: [["Order status", 88, "61%"], ["Returns", 40, "22%"], ["Other", 26, "17%"]] }, "Sam picked up the address change"),
    x([["Read today", "286"], ["Posted", "241"], ["Waiting for a person", "9", "!2 urgent"]], { k: "doc", t: "Invoice 1042", f: [["Supplier", "Harbour Freight"], ["Total", "$4,200"], ["Bank", "Changed"]] }, "Dana, can you check invoice 1042?"),
    x([["Forecast error", "8%", "-5"], ["Items to reorder", "14"], ["Next review", "Mon"]], { k: "rows", r: [["Coats", "+18%", "Order"], ["Boots", "+6%", "Hold"], ["Scarves", "-11%", "!Cut"]] }, "Calgary needs 40 coats by Friday"),
    x([["Drafts today", "27"], ["Edited before sending", "19"], ["Time to draft", "2 min"]], { k: "chat", m: ["?Make the summary shorter.", "Done. Three lines, same figures."] }, "Report ready for your edits"),
    x([["Ideas reviewed", "22"], ["Worth a pilot", "4"], ["Stopped", "11"]], { k: "cols", r: [["Invoices", 90], ["Search", 74], ["Email", 58], ["HR", 30]], hi: 0 }, "Pilot agreed for 3 March"),
  ] },
  "services/business-transformation": { app: "Change programme", items: [
    x([["Steps before", "14"], ["Steps now", "6", "-8"], ["Same-day replies", "82%"]], { k: "bars", r: [["Before", 100, "3 days"], ["Now", 24, "5 hours"]] }, "The approval step is gone"),
    x([["Sources joined", "7"], ["Reports retired", "31"], ["Refreshed", "Hourly"]], { k: "line", a: [40, 46, 52, 61, 70, 82], l: ["Weekly users"] }, "Sales now uses the same figures"),
    x([["Systems moved", "9 of 12"], ["Planned downtime", "0 h"], ["Old servers left", "3"]], { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Mail", 0, 1], ["Finance", 1, 1], ["Stock", 1, 2]] }, "Finance moved overnight"),
    x([["Trained", "180"], ["Still to do", "42", "!This week"], ["Questions open", "6"]], { k: "cols", r: [["W1", 20], ["W2", 44], ["W3", 70], ["W4", 88]], hi: 3 }, "Store 14 asked for a second session"),
    x([["Paper saved", "73%"], ["Energy", "-18%"], ["Devices reused", "240"]], { k: "gauge", v: 73, n: "73%", t: "Less paper than last year" }, "Two printers can go"),
  ] },
  "services/cloud-infrastructure": { app: "Cloud control", items: [
    x([["Workloads", "46"], ["Moved", "31"], ["Way back tested", "31 of 31"]], { k: "rows", r: [["CRM", "Tonight", "Ready"], ["Files", "Friday", "Ready"], ["ERP", "June", "!Planning"]] }, "CRM moves tonight at 23:00"),
    x([["On site", "8"], ["Private", "11"], ["Public", "27"]], { k: "layers", r: ["Your users", "One network", "Three clouds"] }, "Payroll stays on site, as agreed"),
    x([["Releases this week", "23"], ["Failed", "1", "!Rolled back"], ["Lead time", "38 min"]], { k: "cols", r: [["M", 40], ["T", 62], ["W", 88], ["T", 70], ["F", 30]], hi: 2 }, "Release 214 is live"),
    x([["Controls met", "92%"], ["Open findings", "4"], ["Oldest", "6 days"]], { k: "rows", r: [["Storage", "", "Private"], ["Logs", "", "On"], ["Port 3389", "", "!Close"]] }, "Evidence pack updated"),
    x([["Uptime", "99.95%"], ["Tickets open", "2"], ["Cost this month", "$26k", "-$4k"]], { k: "line", a: [80, 78, 74, 66, 60, 54], l: ["Daily cost"] }, "Disk added before anyone noticed"),
  ] },
  "services/consultation": { app: "Decision room", items: [
    x([["Projects compared", "18"], ["Funded", "6"], ["Stopped", "5"]], { k: "board", c: [["Now", ["Data"]], ["Next", ["!Portal"]], ["Later", ["ERP"]]] }, "Board agreed the order"),
    x([["Products reviewed", "9"], ["Shortlist", "3"], ["References called", "7"]], { k: "rows", r: [["Vendor A", "", "!Lock-in"], ["Vendor B", "", "Best fit"], ["Build", "", "Costly"]] }, "Vendor B dropped its price"),
    x([["Steps mapped", "41"], ["Waste found", "17"], ["Hours a week", "96"]], { k: "bars", r: [["Working", 34, "34%"], ["Waiting", 66, "66%"]] }, "The delay is the signature, not the work"),
    x([["Systems", "23"], ["Direct links", "61", "!Too many"], ["With a hub", "23"]], { k: "layers", r: ["Channels", "Shared APIs", "Core systems"] }, "Three links can go this month"),
    x([["Technologies reviewed", "12"], ["Ready", "4"], ["Wait", "6"]], { k: "gauge", v: 64, n: "64", t: "Readiness out of 100" }, "Revisit IoT in the autumn"),
  ] },
  "solutions/ai-automation": { app: "Company assistant", items: [
    x([["Documents", "8,412"], ["Questions today", "318"], ["Answered with a source", "96%"]], { k: "doc", t: "Warranty terms, p. 4", f: [["Parts", "3 years"], ["Labour", "1 year"]] }, "Someone flagged an old policy"),
    x([["Cases today", "164"], ["Finished alone", "139"], ["Sent to a person", "25"]], { k: "bars", r: [["Alone", 85, "85%"], ["With a person", 15, "15%"]] }, "A refund needs your approval"),
    x([["Error", "7%"], ["Horizon", "8 weeks"], ["Last trained", "Sunday"]], { k: "rows", r: [["North", "+12%", "Up"], ["South", "-3%", "Flat"], ["Online", "+21%", "!Stock up"]] }, "Online demand jumped"),
    x([["Outside calls", "0"], ["Servers", "4"], ["Data leaves the site", "Never"]], { k: "rows", r: [["Model", "Fixed", "Tested"], ["Logs", "On site", "Kept"], ["Internet", "", "!Off"]] }, "Model 3 passed every test"),
    x([["Systems linked", "9"], ["Calls today", "12,040"], ["Errors", "3"]], { k: "feed", r: [["09:01", "Order found in SAP"], ["09:01", "Customer matched"], ["09:02", "Reply drafted"]] }, "Zendesk is connected"),
    x([["Test questions", "240"], ["Passed", "233"], ["Reviewed by people", "7"]], { k: "gauge", v: 97, n: "97%", t: "Passed before release" }, "Waiting for the owner to sign"),
  ] },
  "solutions/advisory-managed-services": { app: "Leadership view", items: [
    x([["Decisions made", "14"], ["Waiting", "2"], ["Next board", "12 May"]], { k: "week", d: [0, 1, 0, 1, 0], n: "Two days a week" }, "Your CTO is in on Thursday"),
    x([["Runway", "14 mo", "+3"], ["Late invoices", "6"], ["Month closed", "Day 6"]], { k: "bars", r: [["Plan", 90, "$1.2M"], ["Actual", 96, "$1.28M"]] }, "Forecast updated this morning"),
    x([["Projects", "11"], ["Running", "3"], ["Stopped", "4"]], { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Data", 0, 1], ["CRM", 1, 1], ["Mobile", 1, 2]] }, "CRM moves ahead of mobile"),
    x([["Steps before", "14"], ["Steps now", "6"], ["Hours saved", "31"]], { k: "bars", r: [["Before", 100, "3 days"], ["Now", 24, "5 hours"]] }, "One form replaced three"),
    x([["Open", "12"], ["Inside target", "94%"], ["Longest wait", "4 min"]], { k: "cols", r: [["9", 60], ["11", 90], ["13", 72], ["15", 50]], hi: 1 }, "Two people added for the peak"),
    x([["Options", "3"], ["Evidence", "27 pages"], ["Decide by", "31 Mar"]], { k: "rows", r: [["Cost", "", "Checked"], ["Risk", "", "Checked"], ["Exit", "", "!One question"]] }, "Recommendation is ready to read"),
  ] },
  "industries/manufacturing": { app: "Plant overview", items: [
    x([["Machines", "38"], ["Running", "36"], ["Watched closely", "2", "!Press 4"]], { k: "line", a: [40, 42, 41, 48, 56, 66], l: ["Press 4, °C"] }, "Press 4 is warmer than usual"),
    x([["Predicted faults", "2"], ["Caught early", "2"], ["Unplanned stops", "0"]], { k: "rows", r: [["Bearing", "Fri 14:00", "Booked"], ["Belt", "Next week", "Watch"]] }, "Bearing ordered for Friday"),
    x([["Checked today", "4,812"], ["Rejected", "31"], ["Missed", "0"]], { k: "bars", r: [["Paint", 60, "18"], ["Weld", 32, "9"], ["Edge", 14, "4"]] }, "Weld on part 119 needs a look"),
    x([["Suppliers", "24"], ["On time", "22"], ["At risk", "2"]], { k: "rows", r: [["Steel", "Wed", "!Late"], ["Resin", "Thu", "On time"], ["Bolts", "Here", "In stock"]] }, "Second supplier confirmed"),
    x([["Orders this week", "17"], ["Capacity used", "91%"], ["Overtime", "0 h"]], { k: "cols", r: [["Mon", 84], ["Tue", 91], ["Wed", 96], ["Thu", 88], ["Fri", 62]], hi: 2 }, "Order 91 moved to Tuesday"),
  ] },
  "industries/healthcare": { app: "Clinic day", items: [
    x([["To review", "14"], ["Marked first", "2", "!Look first"], ["Signed by clinicians", "All"]], { k: "gauge", v: 88, n: "14", t: "Scans waiting for a clinician" }, "Dr. Osei opened scan 2204"),
    x([["Booked online", "64%"], ["Missed visits", "3", "-7"], ["Next free", "14:20"]], { k: "week", d: [1, 1, 0, 1, 1], n: "Open times this month" }, "Reminder sent for tomorrow"),
    x([["Expected visits", "212"], ["Staffed for", "220"], ["Beds free", "9"]], { k: "cols", r: [["Mon", 70], ["Tue", 82], ["Wed", 95], ["Thu", 76], ["Fri", 64]], hi: 2 }, "Wednesday looks busy"),
    x([["Video visits today", "18"], ["Average wait", "2 min"], ["Home readings", "146"]], { k: "line", a: [70, 66, 68, 60, 56, 52], l: ["Blood pressure"] }, "New reading from home"),
    x([["Records opened", "1,204"], ["Refused", "3"], ["Reviewed", "All"]], { k: "matrix", c: ["Notes", "Labs", "Bills"], r: [["Nurse", [1, 1, 0]], ["Billing", [0, 0, 1]]] }, "Access refused and logged"),
  ] },
  credentials: { app: "Assurance file", items: [
    x([["Releases", "14"], ["Reviewed", "14"], ["Secrets found", "0"]], { k: "rows", r: [["Review", "", "Done"], ["Scan", "", "Done"], ["Approval", "", "!You"]] }, "Release 14 is waiting for you"),
    x([["Items listed", "38"], ["Yours", "38"], ["Ours", "0"]], { k: "layers", r: ["Code", "Models and prompts", "Data"] }, "Ownership schedule signed"),
    x([["Named", "2"], ["Approved", "2"], ["Unapproved", "0"]], { k: "rows", r: [["Hosting", "Canada", "Approved"], ["Testing", "India", "Approved"]] }, "New subcontractor needs your yes"),
    x([["Team", "6"], ["Checked", "5"], ["No access yet", "1"]], { k: "flow", r: ["Name shared", "Background check", "!You approve"] }, "One check is still running"),
    x([["Accounts", "9"], ["Expire in 30 days", "9"], ["Unused", "0"]], { k: "feed", r: [["09:12", "Test opened"], ["11:40", "Live opened by lead"], ["17:00", "All sessions closed"]] }, "Log exported for your auditor"),
    x([["Work sites", "2"], ["Data country", "1"], ["Outside links", "0"]], { k: "matrix", c: ["Work", "Data"], r: [["Canada", [1, 1]], ["India", [1, 0]]] }, "Data location confirmed"),
  ] },
};

/** Results board and document pictures for the solution pages. Same order as `measures` and `deliverables`. */
export const solutionBoards: Record<string, { scores: ScoreSpec[]; docs: Visual[] }> = {
  "ai-automation": {
    scores: [{ label: "Time per case, before and after", before: 12, after: 4, suffix: " min" }, { label: "Share of cases needing a person", before: 100, after: 28, suffix: "%" }, { label: "Answer accuracy on an agreed test set", before: 71, after: 96, suffix: "%" }, { label: "Cost per transaction", before: 8.4, after: 2.9, prefix: "$" }],
    docs: [{ k: "code", t: "your-repository", l: ["src/", "+ agent.py", "+ rules.py", "+ tests/"] }, { k: "bars", t: "Your 240 test cases", r: [["First run", 71, "71%"], ["Final run", 96, "96%"]] }, { k: "layers", r: ["Staff", "Private model", "Your data"] }, { k: "flow", r: ["Start and stop", "Add a rule", "!Who to call"] }],
  },
  "digital-engineering-cloud": {
    scores: [{ label: "Lead time from request to release", before: 42, after: 9, suffix: " days" }, { label: "Failed releases", before: 18, after: 3, suffix: "%" }, { label: "Monthly infrastructure cost", before: 42, after: 26, prefix: "$", suffix: "k" }, { label: "Defects found after release", before: 31, after: 8 }],
    docs: [{ k: "code", t: "week-1", l: ["$ git log", "+ sign-in works", "+ first screen", "+ 48 tests"] }, { k: "flow", r: ["Build", "Test", "Deploy", "Roll back"] }, { k: "rows", t: "Decision 12", r: [["Chosen", "", "Queue"], ["Rejected", "", "Polling"], ["Why", "", "Cost"]] }, { k: "feed", r: [["1", "Check the alert"], ["2", "!Restart service"], ["3", "Tell the team"]] }],
  },
  "cybersecurity-resilience": {
    scores: [{ label: "Open high-risk findings", before: 24, after: 5 }, { label: "Time to detect and contain", before: 38, after: 2, suffix: " h" }, { label: "Recovery time in rehearsals", before: 26, after: 4, suffix: " h" }, { label: "Controls with current evidence", before: 41, after: 92, suffix: "%" }],
    docs: [{ k: "rows", t: "Risk register", r: [["Admin login", "High", "!Now"], ["Backups", "High", "!Now"], ["Wi-Fi", "Low", "Later"]] }, { k: "layers", r: ["Identity", "Network", "Data"] }, { k: "matrix", c: ["Policy", "Proof"], r: [["Access", [1, 1]], ["Logs", [1, 1]], ["Vendors", [1, 0]]] }, { k: "feed", r: [["0:00", "Alarm"], ["0:20", "!Decide"], ["2:50", "Restored"]] }],
  },
  "advisory-managed-services": {
    scores: [{ label: "Roadmap milestones met", before: 45, after: 90, suffix: "%" }, { label: "Gap between budget and forecast", before: 22, after: 4, suffix: "%" }, { label: "Service levels achieved", before: 76, after: 95, suffix: "%" }, { label: "Cost per ticket", before: 11.5, after: 6.2, prefix: "$" }],
    docs: [{ k: "doc", t: "Curriculum vitae", f: [["Role", "Your lead"], ["References", "Two"]] }, { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Data", 0, 1], ["CRM", 1, 1], ["Mobile", 1, 2]] }, { k: "bars", t: "May report", r: [["Target", 90, "90%"], ["Achieved", 95, "95%"]] }, { k: "flow", r: ["Notes handed over", "Accounts moved", "!You sign off"] }],
  },
};

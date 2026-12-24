import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec, SectionKey, Visual } from "./types";

export interface ServiceLanding {
  hero: HeroSpec;
  /** Running order of the sections. The enquiry form always closes the page. */
  order: SectionKey[];
  shiftTitle: string;
  /** One reply per problem in services.ts, in the same order. */
  answers: string[];
  offerTitle: string;
  layout: "wide" | "even" | "stack" | "tabs";
  /** One picture per offer in services.ts, in the same order. */
  visuals: Visual[];
  offerBack: Backdrop;
  resultVisual?: Visual;
  stepsTitle: string;
  stepsBack: Backdrop;
  sceneBack: Backdrop;
  sceneSide?: "left" | "right";
  enquireBack: Backdrop;
}

const b = (src: string, focus?: string): Backdrop => ({ src, focus });

export const serviceLandings: Record<string, ServiceLanding> = {
  "ai-automation": {
    hero: {
      look: "stage", back: b(media.pair.src, "50% 50%"),
      title: "Give the routine work to AI, and keep the decisions",
      lead: "Assistants, document processing and forecasts built into the systems you already use. When a case needs judgement, a person gets it.",
      cards: [
        { tone: "white", label: "It answers, shows its source and knows when to stop", visual: { k: "chat", m: ["?Can we refund order 2291?", "Yes. It was returned within 30 days, unopened.", "?Send it.", "It's above $500, so I've asked Dana to approve it."], s: "Source: Returns policy, section 2" } },
        { tone: "dark", label: "Time per case", visual: { k: "bars", r: [["Today", 100, "12 min"], ["Pilot target", 34, "4 min"]] } },
        { tone: "soft", label: "A sensible first step", say: "One workflow,| measured before and after." },
      ],
    },
    order: ["logos", "shift", "features", "extra", "steps", "results", "approach", "tools", "faq"],
    shiftTitle: "Where the hours go, and where they could go",
    answers: ["One question, one answer, with the source attached", "Fields are read and checked, and only the odd ones reach a person", "A pilot on your own cases, with a pass mark agreed first", "Models run on your premises or in a private cloud you choose"],
    offerTitle: "Five ways to put it to work", layout: "stack", offerBack: b(media.support.src),
    visuals: [
      { k: "chat", m: ["?Where is my delivery?", "It left Hamilton at 07:40 and should arrive before noon.", "?Can I change the address?", "Yes. I'm passing you to Sam, who can do that now."], s: "Handed over with the full conversation" },
      { k: "flow", r: ["Invoice arrives by email", "Supplier, date and total read", "Matched to the purchase order", "!Bank details changed: ask a person", "Posted and filed"] },
      { k: "cols", t: "Weekly demand, units", r: [["W1", 52], ["W2", 60], ["W3", 48], ["W4", 71], ["W5", 78], ["W6", 88], ["W7", 74]], hi: 4, from: 5 },
      { k: "doc", t: "Draft: monthly service report", f: [["Tickets closed", "1,204"], ["Main cause", "Password resets"], ["Suggested fix", "Self-service reset"]] },
      { k: "compare", c: ["Rule", "Model", "Leave it"], r: [["Invoices", "", "✓", ""], ["Approvals", "✓", "", ""], ["Complaints", "", "", "✓"]], hi: 1 },
    ],
    resultVisual: { k: "bars", t: "Example baseline", r: [["Minutes per case", 100, "12"], ["Errors per 100", 62, "7"], ["After the pilot", 30, "Measured again"]] },
    stepsTitle: "How a project runs", stepsBack: b(media.hero.src, "50% 60%"),
    sceneBack: b(media.thinkerHeader.src, "70% 20%"), sceneSide: "left", enquireBack: b(media.dusk.src),
  },
  "integration-and-professional-services": {
    hero: {
      look: "sky", ink: true, back: b(media.bridge.src, "0% 60%"),
      title: "Your systems should be talking to each other",
      lead: "We connect platforms such as Zoho, OpenAI and Datadog with the business systems you already run, so data is entered once.",
      cards: [
        { tone: "white", label: "Everything in step", visual: { k: "hub", c: "Your data", n: ["Zoho CRM", "SAP", "Shopify", "Slack"] } },
        { tone: "dark", label: "Synced this morning", visual: { k: "feed", r: [["08:01", "Order 5521 from the shop"], ["08:01", "Customer matched in the CRM"], ["08:02", "Invoice created"]] } },
        { tone: "glass", label: "Typed again by hand", big: "0 times" },
        { tone: "white", label: "If something fails", say: "You hear about it| before your customer does." },
      ],
    },
    order: ["shift", "features", "tools", "steps", "results", "logos", "approach", "faq"],
    shiftTitle: "From copy and paste to connected",
    answers: ["One shared record that every tool reads and updates", "Data moves by itself and is checked on the way", "A common layer between them, so each can be swapped later", "Specialists for the build, and a guide for the team that runs it", "An interface around the old system, without replacing it"],
    offerTitle: "Platforms we connect", layout: "even", offerBack: b(media.pair.src),
    visuals: [
      { k: "hub", c: "Zoho", n: ["QuickBooks", "Shopify", "Slack", "Google Analytics", "Stripe"] },
      { k: "code", t: "assistant.config", l: ["model: chosen per task", "+ read: orders, products", "+ write: draft replies", "- write: refunds", "log: every call"] },
      { k: "line", t: "Response time, ms", a: [42, 45, 40, 48, 44, 78, 52, 41, 43], l: ["Checkout service"] },
      { k: "layers", r: ["Your application", "Gemma 2, tuned", "Your own servers"] },
      { k: "rows", t: "One gateway, several models", r: [["Meta AI", "Drafting", "On"], ["Command R+", "Search", "On"], ["BLOOM", "Translation", "Testing"]] },
    ],
    resultVisual: { k: "bars", t: "Example: manual checks each week", r: [["Before", 100, "140"], ["First connection", 45, "63"], ["All connections", 12, "17"]] },
    stepsTitle: "How we connect them", stepsBack: { ...clips.serverRoom, focus: "50% 40%" },
    sceneBack: b(media.workshop.src, "30% 60%"), enquireBack: b(media.pair.src, "50% 46%"),
  },
  development: {
    hero: {
      look: "cover", back: b(media.developer.src, "50% 30%"),
      title: "Software shaped around the way you work",
      lead: "Custom web, mobile and enterprise software, delivered in short stages you can see and test.",
      cards: [
        { tone: "glass", label: "What we build", say: "Web, mobile| and the systems behind them." },
        { tone: "white", label: "This week's release", visual: { k: "rows", r: [["Quote approval", "", "Live"], ["Driver app login", "", "Testing"], ["Export to SAP", "", "!Your call"]] } },
        { tone: "dark", label: "Code in your repository", big: "Week 1" },
        { tone: "soft", label: "Working in short stages", say: "See it running| while changes are still cheap." },
      ],
    },
    order: ["shift", "features", "results", "steps", "logos", "approach", "tools", "faq"],
    shiftTitle: "What changes when the software fits",
    answers: ["Replaced in stages, while the business keeps running", "Designed with the people who will use it every day", "One set of data, shared through APIs", "Automated tests and releases that keep upkeep predictable", "A team that builds it, documents it and hands it over"],
    offerTitle: "Built for the job in front of you", layout: "wide", offerBack: b(media.hero.src),
    visuals: [
      { k: "phone", t: "Today's jobs", r: ["09:00 Oakville", "11:30 Milton", "14:00 Burlington"], b: "Start route" },
      { k: "code", t: "release.yml", l: ["$ deploy --region ca-central", "+ 214 tests passed", "+ two servers added", "+ live in 3 min"] },
      { k: "gauge", v: 86, n: "86%", t: "Match confidence, sent to review below 90%" },
      { k: "board", c: [["Request", ["Leave", "Laptop"]], ["Approve", ["!Travel"]], ["Done", ["Badge", "Desk"]]] },
      { k: "rows", t: "Sensors", r: [["Cold room 2", "3.8 °C", "Normal"], ["Cold room 5", "7.1 °C", "!Check"], ["Loading bay", "14 °C", "Normal"]] },
    ],
    resultVisual: { k: "cols", t: "Example: support requests after each release", r: [["R1", 92], ["R2", 74], ["R3", 58], ["R4", 39], ["R5", 26]], hi: 4 },
    stepsTitle: "Something to test every few weeks", stepsBack: { ...clips.code },
    sceneBack: b(media.workshop.src, "30% 60%"), sceneSide: "left", enquireBack: b(media.hero.src, "50% 60%"),
  },
  "cloud-infrastructure": {
    hero: {
      look: "sky", back: { ...clips.clouds },
      title: "Move to the cloud without holding your breath",
      lead: "Assessment, migration, release automation and managed operations across AWS, Azure and Google Cloud.",
      cards: [
        { tone: "white", label: "Migration waves", visual: { k: "gantt", c: ["Jan", "Feb", "Mar", "Apr"], r: [["Web", 0, 1], ["CRM", 1, 2], ["ERP", 2, 2]] } },
        { tone: "glass", label: "Every move has a way back", say: "Tested first.| Reversible after." },
        { tone: "dark", label: "Monthly cost, by owner", visual: { k: "bars", r: [["Nobody's", 60, "$18k"], ["Assigned", 30, "$9k"]] } },
        { tone: "white", label: "Services watched", visual: { k: "rows", r: [["Checkout", "", "Healthy"], ["Reports", "", "Healthy"], ["Backup", "", "!Late"]] } },
      ],
    },
    order: ["logos", "features", "shift", "steps", "results", "tools", "approach", "faq"],
    shiftTitle: "What gets lighter",
    answers: ["Platforms your team can change in days", "Room to grow, and a second site ready if the first fails", "Controls mapped to the rules, with evidence kept up to date", "Clean data and modern services that AI projects can use"],
    offerTitle: "From first assessment to steady running", layout: "tabs", offerBack: b(media.dawn.src),
    visuals: [
      { k: "gantt", t: "Migration plan", c: ["Wave 1", "Wave 2", "Wave 3"], r: [["Web, mail", 0, 1], ["CRM and files", 0, 2], ["Stock", 1, 1], ["ERP", 2, 1]] },
      { k: "compare", c: ["On site", "Private", "Public"], r: [["Payroll", "✓", "", ""], ["Web shop", "", "", "✓"], ["Analytics", "", "✓", ""], ["Archive", "", "", "✓"]], hi: 2 },
      { k: "code", t: "main.tf", l: ["resource \"cluster\" \"shop\"", "+ nodes: 3 to 8", "+ backups: daily", "$ terraform apply", "+ 12 changes, 0 destroyed"] },
      { k: "matrix", c: ["Read", "Change", "Delete"], r: [["Support", [1, 0, 0]], ["Engineer", [1, 1, 0]], ["Owner", [1, 1, 1]]] },
      { k: "feed", r: [["02:10", "Nightly backup finished"], ["02:41", "!Disk on db-2 at 85%"], ["02:44", "Space added, no downtime"], ["08:00", "Note sent to your team"]] },
    ],
    resultVisual: { k: "line", t: "Example: monthly hosting cost", a: [88, 86, 90, 84], b: [84, 62, 51, 48], l: ["Actual", "Plan"] },
    stepsTitle: "How a migration runs", stepsBack: b(media.datacentre.src, "60% 50%"),
    sceneBack: { ...clips.serverRoom, focus: "50% 40%" }, enquireBack: b(media.dawn.src, "50% 70%"),
  },
  cybersecurity: {
    hero: {
      look: "cover", back: { ...clips.serverRoom, focus: "50% 30%", flip: true },
      title: "Find the weak points before someone else does",
      lead: "Risk assessment, security architecture, monitoring, compliance support and incident readiness.",
      cards: [
        { tone: "dark", label: "Open findings, worst first", visual: { k: "rows", r: [["Unused admin accounts", "", "!Fix now"], ["Public storage folder", "", "!Fix now"], ["Old TLS version", "", "Planned"]] } },
        { tone: "glass", label: "Who can open what", visual: { k: "matrix", c: ["Mail", "HR", "Pay"], r: [["Staff", [1, 0, 0]], ["HR", [1, 1, 0]], ["Finance", [1, 0, 1]]] } },
        { tone: "white", label: "Tuesday, 02:14", visual: { k: "feed", r: [["02:14", "!Login from a new country"], ["02:15", "Session closed"], ["02:20", "Owner called"]] } },
        { tone: "soft", label: "First step", say: "One framework| or one critical system." },
      ],
    },
    order: ["shift", "steps", "features", "results", "logos", "approach", "tools", "faq"],
    shiftTitle: "The risk, and what we put in its way",
    answers: ["Training, mail filtering and backups you have actually restored", "Settings checked continuously, with an owner for each alert", "Access that matches the job and ends when the job does", "A gap list ranked by business impact, with evidence for your assessor", "One view of open risks, their age and who is fixing them"],
    offerTitle: "Protection that covers the whole picture", layout: "wide", offerBack: b(media.soc.src),
    visuals: [
      { k: "feed", r: [["01:58", "412 events collected"], ["02:14", "!Unusual login flagged"], ["02:15", "Session closed by rule"], ["02:20", "Your contact called"], ["09:00", "Report sent"]] },
      { k: "gauge", v: 64, n: "64%", t: "Controls with current evidence" },
      { k: "rows", t: "Cloud settings", r: [["Storage", "", "Private"], ["Logging", "", "On"], ["Port 3389", "", "!Open"]] },
      { k: "matrix", c: ["CRM", "ERP", "Code"], r: [["Sales", [1, 0, 0]], ["Finance", [1, 1, 0]], ["Engineer", [0, 0, 1]], ["Leaver", [0, 0, 0]]] },
      { k: "flow", r: ["Contain the machine", "Trace the cause", "!Decide who to notify", "Restore and test"] },
    ],
    resultVisual: { k: "cols", t: "Example: high-risk findings still open", r: [["Jan", 90], ["Feb", 82], ["Mar", 55], ["Apr", 38], ["May", 20]], hi: 4 },
    stepsTitle: "How we close the gaps", stepsBack: b(media.soc.src, "50% 30%"),
    sceneBack: b(media.server.src, "50% 30%"), enquireBack: b(media.soc.src, "50% 30%"),
  },
  consultation: {
    hero: {
      look: "sky", back: b(media.dawn.src, "50% 70%"),
      title: "See the decision clearly before you spend on it",
      lead: "Independent advice on strategy, architecture, products and suppliers, written so your board can act on it.",
      cards: [
        { tone: "white", label: "Options, side by side", visual: { k: "compare", c: ["Keep", "Upgrade", "Replace"], r: [["Cost", "Low", "Mid", "High"], ["Risk", "High", "Low", "Mid"]], hi: 1 } },
        { tone: "glass", label: "What you get", say: "A recommendation,| and the options we rejected." },
        { tone: "dark", label: "The next four quarters", visual: { k: "gantt", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Clean up data", 0, 2], ["New CRM", 1, 2], ["Retire", 3, 1]] } },
        { tone: "white", label: "Sometimes the answer is", say: "Do nothing yet.| We'll tell you." },
      ],
    },
    order: ["features", "shift", "results", "steps", "approach", "logos", "tools", "faq"],
    shiftTitle: "From open question to clear answer",
    answers: ["One page with priorities, owners and dates", "Why it failed, and a test the next one must pass", "A short list of what is ready to use, and what isn't", "Each project tied to a goal your board already tracks", "An exit plan, with costs, before you sign again"],
    offerTitle: "Bring us the hard one", layout: "tabs", offerBack: b(media.planning.src, "76% 50%"),
    visuals: [
      { k: "gantt", t: "Roadmap", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Fix the basics", 0, 1], ["Customer portal", 1, 2], ["Automate billing", 2, 2]] },
      { k: "compare", c: ["Vendor A", "Vendor B", "Build"], r: [["Fit", "80%", "92%", "100%"], ["3-year cost", "$$", "$$", "$$$"], ["Exit", "Hard", "Easy", "Easy"]], hi: 1 },
      { k: "flow", r: ["Request received", "!Waits 3 days for a signature", "Typed into two systems", "Sent to the customer"] },
      { k: "hub", c: "Shared API", n: ["SAP", "Salesforce", "Power BI", "Shopify"] },
      { k: "rows", t: "Ready for your business?", r: [["AI document reading", "", "Yes"], ["IoT tracking", "", "Pilot"], ["Blockchain", "", "!No case"]] },
    ],
    resultVisual: { k: "doc", t: "Recommendation, page 1", f: [["Choose", "Upgrade"], ["Cost", "Within budget"], ["Decide by", "31 March"]] },
    stepsTitle: "How the advice takes shape", stepsBack: { ...clips.boardroom },
    sceneBack: b(media.planning.src, "50% 50%"), sceneSide: "left", enquireBack: b(media.briefing.src, "50% 40%"),
  },
  "fractional-cto": {
    hero: {
      look: "cover", back: b(media.advisorHeader.src, "50% 24%"),
      title: "A senior technology leader, for the days you need one",
      lead: "Part-time leadership for strategy, vendor decisions, architecture and team building.",
      cards: [
        { tone: "white", label: "Two days a week, or whatever fits", visual: { k: "week", d: [0, 1, 0, 1, 0], n: "Two days a week" } },
        { tone: "glass", label: "You choose the person", say: "Read the CV.| Interview them. Call a reference." },
        { tone: "dark", label: "First 90 days, in writing", visual: { k: "gantt", c: ["30", "60", "90"], r: [["Review", 0, 1], ["Roadmap", 1, 1], ["Hire a lead", 1, 2]] } },
        { tone: "soft", label: "Exit plan included", say: "The knowledge| stays with you." },
      ],
    },
    order: ["shift", "approach", "features", "results", "steps", "logos", "tools", "faq"],
    shiftTitle: "What changes with a CTO in the room",
    answers: ["One person at the table who owns technology decisions", "Every project tied to a business goal, or stopped", "Architecture planned for next year's volume", "Contracts and choices reviewed before they lock you in", "A named owner for security, reporting to leadership"],
    offerTitle: "What your CTO takes on", layout: "even", offerBack: b(media.hero.src),
    visuals: [
      { k: "gantt", t: "Technology roadmap", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Stabilize the platform", 0, 2], ["Launch mobile", 1, 2], ["Enter a new market", 2, 2]] },
      { k: "board", c: [["Next", ["Search", "Billing"]], ["Now", ["!Sign-up"]], ["Shipped", ["Login", "Alerts"]]] },
      { k: "compare", c: ["Renew", "Switch"], r: [["Cost", "+18%", "-9%"], ["Effort", "None", "6 weeks"], ["Lock-in", "Yes", "No"]], hi: 1 },
      { k: "rows", t: "Risk register", r: [["Backups untested", "", "!This month"], ["Shared passwords", "", "Fixed"], ["Data retention", "", "Drafted"]] },
      { k: "feed", r: [["Mon", "One-to-ones with the team"], ["Tue", "Architecture review"], ["Thu", "!Interview: engineering lead"], ["Fri", "Update to the board"]] },
    ],
    resultVisual: { k: "rows", t: "Example board update", r: [["Roadmap", "", "On track"], ["Platform cost", "", "Down"], ["Hiring", "", "!Needs a decision"]] },
    stepsTitle: "Your first months together", stepsBack: { ...clips.boardroom },
    sceneBack: b(media.overlook.src, "50% 40%"), sceneSide: "left", enquireBack: b(media.meeting.src, "50% 40%"),
  },
  "fractional-cfo": {
    hero: {
      look: "cover", back: b(media.paperwork.src, "50% 30%"),
      title: "Know your numbers, and what happens next",
      lead: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising.",
      cards: [
        { tone: "white", label: "Cash, next six months", visual: { k: "line", a: [62, 58, 66, 60], b: [60, 48, 55, 78], l: ["Actual", "Forecast"] } },
        { tone: "dark", label: "Your first plan, agreed in writing", big: "90 days" },
        { tone: "glass", label: "Ready for investors", visual: { k: "rows", r: [["Financial model", "", "Ready"], ["Cap table", "", "Ready"], ["Tax letters", "", "!Missing"]] } },
        { tone: "soft", label: "You choose the person", say: "Meet them| before anything is signed." },
      ],
    },
    order: ["shift", "features", "extra", "results", "approach", "steps", "logos", "tools", "faq"],
    shiftTitle: "From guessing to planning",
    answers: ["A rolling forecast you update every month", "A weekly cash view, with time to act on it", "A data room and model that stand up to questions", "Local advisers coordinated by one person", "A budget and scenarios behind every growth decision"],
    offerTitle: "What your CFO takes on", layout: "wide", offerBack: b(media.tower.src),
    visuals: [
      { k: "cols", t: "Revenue against plan", r: [["Q1", 48], ["Q2", 56], ["Q3", 72], ["Q4", 80], ["Next", 90]], hi: 2, from: 3 },
      { k: "bars", t: "Days to get paid", r: [["In January", 100, "58"], ["In June", 62, "36"]] },
      { k: "flow", r: ["Model reviewed", "Data room complete", "!Term sheet: two points to change", "Funds received"] },
      { k: "rows", t: "Filing calendar", r: [["Sales tax", "31 Jan", "Filed"], ["Payroll", "15 Feb", "Ready"], ["Audit file", "1 Mar", "!Two gaps"]] },
      { k: "compare", c: ["Partner", "Open", "Buy"], r: [["Cost", "Low", "Mid", "High"], ["Speed", "Fast", "Slow", "Fast"], ["Control", "Low", "High", "High"]], hi: 0 },
    ],
    resultVisual: { k: "gauge", v: 72, n: "7.2 mo", t: "Example: cash runway, updated weekly" },
    stepsTitle: "What the first months look like", stepsBack: b(media.tower.src, "50% 40%"),
    sceneBack: b(media.overlook.src, "50% 40%"), sceneSide: "left", enquireBack: b(media.meeting.src, "50% 40%"),
  },
  "business-transformation": {
    hero: {
      look: "sky", back: b(media.summit.src, "50% 46%"),
      title: "Change that people actually adopt",
      lead: "Process redesign, automation and change management, sequenced into a roadmap with owners, costs and decision points.",
      cards: [
        { tone: "white", label: "One roadmap", visual: { k: "gantt", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Simplify", 0, 1], ["Automate", 1, 2], ["Scale", 3, 1]] } },
        { tone: "glass", label: "People using the new way", visual: { k: "cols", r: [["W1", 18], ["W2", 34], ["W4", 58], ["W8", 86]], hi: 3 } },
        { tone: "dark", label: "At every stage", say: "Continue, change| or stop." },
        { tone: "glass", label: "Trained before launch", say: "Not after| it goes wrong." },
      ],
    },
    order: ["logos", "features", "shift", "results", "steps", "approach", "tools", "faq"],
    shiftTitle: "What moves, and how",
    answers: ["Fewer steps first, then automation", "One set of data that everyone trusts", "Technology projects that start from a daily task", "Each change tied to a figure you already track", "The people affected help design it, and train the rest"],
    offerTitle: "Five levers, pulled in the right order", layout: "stack", offerBack: b(media.briefing.src),
    visuals: [
      { k: "flow", r: ["Request comes in", "Checked against the rules", "!Manager decides the exception", "Customer told the same day"] },
      { k: "cols", t: "Orders by region", r: [["East", 72], ["West", 54], ["North", 38], ["South", 88]], hi: 3 },
      { k: "layers", r: ["New services", "Shared data", "Older systems, for now"] },
      { k: "rows", t: "Ready for launch?", r: [["Finance team", "42 of 42", "Trained"], ["Stores", "118 of 160", "!This week"], ["Support", "20 of 20", "Trained"]] },
      { k: "bars", t: "Pages printed each month", r: [["Last year", 100, "61,000"], ["Now", 27, "16,500"]] },
    ],
    resultVisual: { k: "line", t: "Example: days to launch a product", a: [90, 88, 84, 70], b: [70, 58, 46, 38], l: ["So far", "Target"] },
    stepsTitle: "How the change rolls out", stepsBack: b(media.briefing.src, "50% 40%"),
    sceneBack: b(media.coffee.src, "50% 24%"), enquireBack: b(media.summit.src, "50% 46%"),
  },
  "business-process-outsourcing": {
    hero: {
      look: "cover", back: b(media.callcentre.src, "50% 24%"),
      title: "Hand over the queue. Keep the control",
      lead: "Customer support, back-office work and technical support, run to service levels you agree in the contract.",
      cards: [
        { tone: "white", label: "Queue right now", visual: { k: "rows", r: [["Refund request", "2 min", "Answered"], ["Address change", "1 min", "Answered"], ["Damaged item", "4 min", "!With a lead"]] } },
        { tone: "dark", label: "Answered inside the target", visual: { k: "gauge", v: 91, n: "91%", t: "Sample week" } },
        { tone: "glass", label: "Where customers reach you", say: "Phone, email, chat| and social media." },
        { tone: "soft", label: "Your data, your procedures", say: "Take it back| whenever you like." },
      ],
    },
    order: ["shift", "features", "steps", "results", "logos", "approach", "tools", "faq"],
    shiftTitle: "What you hand over, and what you get back",
    answers: ["A trained team, without a hiring round", "People added for peaks and released afterwards", "Agreed response times, reported every month", "Routine steps automated, people kept for judgement", "Access rules and audit rights agreed before handover"],
    offerTitle: "Teams for the work behind your business", layout: "even", offerBack: b(media.support.src),
    visuals: [
      { k: "chat", m: ["?My parcel arrived damaged.", "I'm sorry about that. A replacement leaves today.", "?Do I need to send the old one back?", "No, a photo is enough."], s: "Closed in one conversation" },
      { k: "doc", t: "Timesheet, week 22", f: [["Employee", "R. Mehta"], ["Hours", "38.5"], ["Overtime", "None"]] },
      { k: "board", c: [["New", ["48 leads"]], ["Called", ["31"]], ["Meeting", ["!9 booked"]]] },
      { k: "flow", r: ["Password reset: automatic", "Printer: guide sent", "!VPN fault: second line", "Fixed, article updated"] },
      { k: "rows", t: "Sorted by the AI agent", r: [["Order status", "61%", "Answered"], ["Returns", "22%", "Answered"], ["Complaints", "17%", "!To a person"]] },
    ],
    resultVisual: { k: "cols", t: "Example: average reply time, minutes", r: [["Jan", 88], ["Feb", 71], ["Mar", 49], ["Apr", 32], ["May", 28]], hi: 4 },
    stepsTitle: "How the handover works", stepsBack: b(media.support.src, "50% 40%"),
    sceneBack: b(media.pair.src, "50% 46%"), enquireBack: b(media.callcentre.src, "50% 24%"),
  },
};

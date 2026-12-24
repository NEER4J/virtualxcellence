import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec, Visual } from "./types";

export interface SolutionLanding {
  hero: HeroSpec;
  shiftTitle: string;
  /** One reply per situation in solutions.ts, in the same order. */
  answers: string[];
  offerTitle: string;
  layout: "wide" | "even" | "stack" | "tabs";
  /** One picture per capability in solutions.ts, in the same order. */
  visuals: Visual[];
  offerBack: Backdrop;
  keepBack: Backdrop;
  enquireTitle: string;
  enquireBack: Backdrop;
  /** true puts the offer before the comparison. */
  offerFirst?: boolean;
}

const b = (src: string, focus?: string): Backdrop => ({ src, focus });

export const solutionLandings: Record<string, SolutionLanding> = {
  "ai-automation": {
    hero: {
      look: "bright", back: b(media.thinkerHeader.src, "50% 20%"),
      title: "AI that works inside the systems you already run",
      lead: "Assistants, agents, forecasts and knowledge search, connected to your data and approved by your people.",
      cards: [
        { tone: "white", label: "Reads, checks, then asks", visual: { k: "rows", r: [["Supplies", "$640", "Posted"], ["Freight", "$4,200", "Posted"], ["New bank", "$2,750", "!Ask me"]] } },
        { tone: "dark", label: "Search your own documents", say: "An answer,| with its source." },
        { tone: "white", label: "Next month's demand", visual: { k: "cols", r: [["Jan", 44], ["Feb", 52], ["Mar", 63], ["Apr", 78]], hi: 3 } },
        { tone: "dark", label: "First step", say: "One workflow,| one pilot." },
      ],
    },
    shiftTitle: "If this sounds familiar",
    answers: ["Ask once, and get the answer with its source", "Documents read and checked, with odd cases sent to a person", "A pilot built inside your systems, with your own test cases", "Models hosted on your premises or in a private cloud"],
    offerTitle: "What AI can take off your desk", layout: "tabs", offerBack: b(media.support.src, "40% 40%"),
    visuals: [
      { k: "chat", m: ["?What's our warranty on model 40?", "Three years for parts, one year for labour."], s: "Warranty terms 2026, page 4" },
      { k: "flow", r: ["Email read", "Order found in the ERP", "!Over the limit: ask a manager", "Reply sent and logged"] },
      { k: "line", t: "Orders per week", a: [40, 48, 44, 58, 62], b: [62, 70, 78, 74], l: ["Actual", "Forecast"] },
      { k: "layers", r: ["Your staff", "Private model", "Your data centre"] },
      { k: "hub", c: "Assistant", n: ["SAP", "Salesforce", "Google Workspace", "Zendesk"] },
      { k: "rows", t: "Before each release", r: [["Accuracy test", "", "Passed"], ["Misuse test", "", "Passed"], ["Owner sign-off", "", "!Waiting"]] },
    ],
    keepBack: b(media.pair.src, "50% 46%"), enquireTitle: "Which process would you start with?", enquireBack: b(media.dusk.src),
  },
  "digital-engineering-cloud": {
    hero: {
      look: "cover", veil: true, back: { ...clips.code },
      title: "Modern software, delivered in stages you can check",
      lead: "Application modernization, custom software, systems integration and cloud infrastructure.",
      cards: [
        { tone: "dark", label: "Release 41, this morning", visual: { k: "feed", r: [["09:10", "Tests passed"], ["09:14", "Live for 5% of users"], ["09:40", "Live for everyone"]] } },
        { tone: "white", label: "Old system, retired in stages", visual: { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Orders", 0, 1], ["Stock", 1, 1], ["Billing", 2, 1]] } },
        { tone: "glass", label: "From the first week", say: "The code is| in your repository." },
        { tone: "soft", label: "First step", say: "A short assessment| you can use with anyone." },
      ],
    },
    shiftTitle: "What slows teams down, and what we do about it",
    answers: ["Replaced piece by piece, with every decision written down", "APIs that move the data, and check it on the way", "Every cost given an owner, and idle services switched off", "Automated tests and releases, with a way back each time"],
    offerTitle: "Everything from first line to steady running", layout: "wide", offerFirst: true, offerBack: b(media.hero.src),
    visuals: [
      { k: "phone", t: "Approvals", r: ["Purchase, $1,280", "Leave, 3 days", "Travel, Calgary"], b: "Review next" },
      { k: "gantt", t: "Replacing a core system", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Orders", 0, 2], ["Stock", 1, 2], ["Billing", 2, 2]] },
      { k: "hub", c: "ERP", n: ["Shopify", "Salesforce", "Power BI"] },
      { k: "bars", t: "Monthly cloud bill", r: [["Before review", 100, "$42k"], ["After", 63, "$26k"]] },
      { k: "code", t: "pipeline", l: ["$ push to main", "+ 214 tests passed", "+ deployed", "rollback ready"] },
      { k: "rows", t: "Tonight", r: [["Patches", "", "Applied"], ["Backups", "", "Checked"], ["Disk, db-2", "", "!Growing"]] },
    ],
    keepBack: b(media.workshop.src, "50% 60%"), enquireTitle: "Have something to build or replace?", enquireBack: b(media.developer.src, "50% 30%"),
  },
  "cybersecurity-resilience": {
    hero: {
      look: "cover", back: b(media.soc.src, "50% 24%"),
      title: "Know your exposure, close the gaps, keep operating",
      lead: "Security architecture, governance, compliance and operational resilience.",
      cards: [
        { tone: "glass", label: "Controls with current evidence", visual: { k: "gauge", v: 64, n: "64%", t: "" } },
        { tone: "dark", label: "What to fix first", visual: { k: "rows", r: [["Shared admin login", "", "!Today"], ["Backup never restored", "", "!Today"], ["Password length", "", "Later"]] } },
        { tone: "white", label: "Recovery rehearsal", visual: { k: "bars", r: [["Target", 100, "4 h"], ["Last test", 72, "2 h 50"]] } },
        { tone: "glass", label: "First step", say: "One framework| or one critical system." },
      ],
    },
    shiftTitle: "From worry to a plan",
    answers: ["An evidence pack mapped to the framework they asked about", "An owner and an action for every alert that matters", "Recovery rehearsed, timed and improved", "Controls for AI and cloud designed in, not added later"],
    offerTitle: "Six layers of protection", layout: "even", offerBack: b(media.server.src),
    visuals: [
      { k: "cols", t: "Gaps by impact", r: [["High", 88], ["Medium", 60], ["Low", 34]], hi: 0 },
      { k: "layers", r: ["Identity", "Network and data", "Applications"] },
      { k: "rows", t: "Evidence", r: [["Access review", "June", "Current"], ["Risk register", "May", "Current"], ["Supplier list", "2024", "!Update"]] },
      { k: "code", t: "security checks", l: ["$ scan dependencies", "- 1 package needs an update", "+ no secrets in the code"] },
      { k: "feed", r: [["02:14", "!Alert raised"], ["02:20", "Lead called"], ["02:45", "Machine isolated"], ["04:10", "Service restored"]] },
      { k: "gauge", v: 82, n: "2 h 50", t: "Last recovery test, against a 4-hour target" },
    ],
    keepBack: { ...clips.serverRoom, focus: "50% 30%" }, enquireTitle: "Want to know where you stand?", enquireBack: b(media.server.src, "50% 30%"),
  },
  "advisory-managed-services": {
    hero: {
      look: "bright", back: b(media.overlook.src, "50% 40%"),
      title: "Senior judgement when you need it, steady operations when you don't",
      lead: "Fractional leadership, transformation strategy, outsourcing and managed operations.",
      cards: [
        { tone: "white", label: "A CTO or CFO, part time", visual: { k: "week", d: [1, 0, 0, 1, 0], n: "Two days a week" } },
        { tone: "dark", label: "One roadmap, with owners", visual: { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Finance", 0, 1], ["Service", 1, 1], ["Stores", 1, 2]] } },
        { tone: "white", label: "Service levels, reported monthly", visual: { k: "bars", r: [["Agreed", 90, "90%"], ["This month", 94, "94%"]] } },
        { tone: "dark", label: "You approve the lead first", say: "Meet the person,| then decide." },
      ],
    },
    shiftTitle: "When it's time to call",
    answers: ["The judgement for the days you need, without the salary", "One sequence, with costs and a decision after each stage", "A trained team that takes the routine work", "A written opinion from someone with nothing to sell"],
    offerTitle: "People and plans you can lean on", layout: "stack", offerBack: b(media.briefing.src),
    visuals: [
      { k: "gantt", t: "Technology roadmap", c: ["Q1", "Q2", "Q3", "Q4"], r: [["Stabilize", 0, 2], ["Launch mobile", 1, 2], ["New market", 2, 2]] },
      { k: "line", t: "Cash forecast", a: [60, 56, 64, 58], b: [58, 50, 62, 80], l: ["Actual", "Forecast"] },
      { k: "board", c: [["First", ["Fix data"]], ["Next", ["!New CRM"]], ["Later", ["Mobile", "AI"]]] },
      { k: "flow", r: ["Request arrives", "Checked once, not three times", "!Exception goes to a manager", "Done the same day"] },
      { k: "rows", t: "Today's queue", r: [["Order status", "61%", "Answered"], ["Returns", "22%", "Answered"], ["Complaints", "17%", "!To a person"]] },
      { k: "compare", c: ["Keep", "Upgrade", "Replace"], r: [["Cost", "Low", "Mid", "High"], ["Risk", "High", "Low", "Mid"]], hi: 1 },
    ],
    keepBack: { ...clips.boardroom }, enquireTitle: "What decision is in front of you?", enquireBack: b(media.meeting.src, "50% 40%"),
  },
};

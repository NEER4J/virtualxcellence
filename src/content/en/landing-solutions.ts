import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec } from "../landing/types";

export interface SolutionLanding {
  hero: HeroSpec;
  shiftTitle: string;
  /** One reply per situation in solutions.ts, in the same order. */
  answers: string[];
  offerTitle: string;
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
    offerTitle: "What AI can take off your desk",
    enquireTitle: "Which process would you start with?", enquireBack: b(media.dusk.src),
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
    offerTitle: "Everything from first line to steady running", offerFirst: true,
    enquireTitle: "Have something to build or replace?", enquireBack: b(media.developer.src, "50% 30%"),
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
    offerTitle: "Six layers of protection",
    enquireTitle: "Want to know where you stand?", enquireBack: b(media.server.src, "50% 30%"),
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
    offerTitle: "People and plans you can lean on",
    enquireTitle: "What decision is in front of you?", enquireBack: b(media.meeting.src, "50% 40%"),
  },
};

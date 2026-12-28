import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec, SectionKey } from "../landing/types";

export interface ServiceLanding {
  hero: HeroSpec;
  /** Running order of the sections. The enquiry form always closes the page. */
  order: SectionKey[];
  shiftTitle: string;
  /** One reply per problem in services.ts, in the same order. */
  answers: string[];
  offerTitle: string;
  stepsTitle: string;
  stepsBack: Backdrop;
  enquireBack: Backdrop;
  /** A line on the photos beside "How we work with you". */
  note: string;
}

const b = (src: string, focus?: string): Backdrop => ({ src, focus });

export const serviceLandings: Record<string, ServiceLanding> = {
  "ai-automation": {
    note: "A simple rule sometimes beats a model. We'll say so.",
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
    offerTitle: "Five ways to put it to work",
    stepsTitle: "How a project runs", stepsBack: b(media.hero.src, "50% 60%"),
    enquireBack: b(media.dusk.src),
  },
  "integration-and-professional-services": {
    note: "Every connection comes with alerts and a guide.",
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
    offerTitle: "Platforms we connect",
    stepsTitle: "How we connect them", stepsBack: { ...clips.serverRoom, focus: "50% 40%" },
    enquireBack: b(media.pair.src, "50% 46%"),
  },
  development: {
    note: "Your repository, from the first week.",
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
    offerTitle: "Built for the job in front of you",
    stepsTitle: "Something to test every few weeks", stepsBack: { ...clips.code },
    enquireBack: b(media.hero.src, "50% 60%"),
  },
  "cloud-infrastructure": {
    note: "Every move has a tested way back.",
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
    offerTitle: "From first assessment to steady running",
    stepsTitle: "How a migration runs", stepsBack: b(media.datacentre.src, "60% 50%"),
    enquireBack: b(media.dawn.src, "50% 70%"),
  },
  cybersecurity: {
    note: "Everyone knows what happens at 3 a.m.",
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
    offerTitle: "Protection that covers the whole picture",
    stepsTitle: "How we close the gaps", stepsBack: b(media.soc.src, "50% 30%"),
    enquireBack: b(media.soc.src, "50% 30%"),
  },
  consultation: {
    note: "Take the plan to any supplier you like.",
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
    offerTitle: "Bring us the hard one",
    stepsTitle: "How the advice takes shape", stepsBack: { ...clips.boardroom },
    enquireBack: b(media.briefing.src, "50% 40%"),
  },
  "fractional-cto": {
    note: "You choose the person.",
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
    offerTitle: "What your CTO takes on",
    stepsTitle: "Your first months together", stepsBack: { ...clips.boardroom },
    enquireBack: b(media.meeting.src, "50% 40%"),
  },
  "fractional-cfo": {
    note: "The first 90 days, agreed in writing.",
    hero: {
      look: "cover", back: b(media.paperwork.src, "50% 30%"),
      title: "Know your numbers, and what happens next",
      lead: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising.",
      cards: [
        { tone: "white", label: "Cash, next six months", visual: { k: "trend", a: [62, 58, 66, 60], b: [60, 48, 55, 78], l: ["Actual", "Forecast"] } },
        { tone: "dark", label: "Your first plan, agreed in writing", big: "90 days" },
        { tone: "glass", label: "Ready for investors", visual: { k: "rows", r: [["Financial model", "", "Ready"], ["Cap table", "", "Ready"], ["Tax letters", "", "!Missing"]] } },
        { tone: "soft", label: "You choose the person", say: "Meet them| before anything is signed." },
      ],
    },
    order: ["shift", "features", "extra", "results", "approach", "steps", "logos", "tools", "faq"],
    shiftTitle: "From guessing to planning",
    answers: ["A rolling forecast you update every month", "A weekly cash view, with time to act on it", "A data room and model that stand up to questions", "Local advisers coordinated by one person", "A budget and scenarios behind every growth decision"],
    offerTitle: "What your CFO takes on",
    stepsTitle: "What the first months look like", stepsBack: b(media.tower.src, "50% 40%"),
    enquireBack: b(media.meeting.src, "50% 40%"),
  },
  "business-transformation": {
    note: "Training is planned with the technology, not after it.",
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
    offerTitle: "Five levers, pulled in the right order",
    stepsTitle: "How the change rolls out", stepsBack: b(media.briefing.src, "50% 40%"),
    enquireBack: b(media.summit.src, "50% 46%"),
  },
  "business-process-outsourcing": {
    note: "Taking the work back stays possible.",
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
    offerTitle: "Teams for the work behind your business",
    stepsTitle: "How the handover works", stepsBack: b(media.support.src, "50% 40%"),
    enquireBack: b(media.callcentre.src, "50% 24%"),
  },
};

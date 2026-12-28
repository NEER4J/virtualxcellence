import { serviceLandings as main } from "../en/landing-services";
import { at, entries } from "./change";

/** The opening screens and the replies to the problems in ./services.ts, one for each and in the same order. */
export const serviceLandings = entries(main, {
  "ai-automation": (x) => ({
    hero: {
      ...x.hero,
      title: "Give the paperwork to AI, and keep the decisions",
      lead: "Assistants that answer in English or Hindi, bills and forms read for you, and forecasts, all inside the systems you already use. When a case needs judgement, a person gets it.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "It answers, shows its source and knows when to stop", visual: { k: "chat", m: ["?Can we refund order 2291?", "Yes. It was returned within 30 days, unopened.", "?Send it.", "It's above ₹10,000, so I've asked Priya to approve it."], s: "Source: Returns policy, section 2" } },
      }),
    },
    shiftTitle: "Where your team's hours go, and where they could go",
    answers: at(x.answers, {
      1: "Fields are read, checked against the order and the GSTIN, and only the odd ones reach a person",
      3: "Models run on your premises or in a private cloud in India",
    }),
  }),
  "integration-and-professional-services": (x) => ({
    hero: {
      ...x.hero,
      title: "One entry, from the order to the GST return",
      lead: "We connect Zoho, SAP, Tally, OpenAI and the other systems you already run, so an order, its e-invoice and its payment agree without anyone typing them again.",
      cards: at(x.hero.cards, {
        1: { tone: "dark", label: "Synced this morning", visual: { k: "feed", r: [["10:01", "Order 5521 from the shop"], ["10:01", "Customer matched in the CRM"], ["10:02", "E-invoice registered"]] } },
      }),
    },
    answers: at(x.answers, { 1: "The order creates the e-invoice and the e-way bill, and both are checked on the way" }),
  }),
  development: (x) => ({
    hero: {
      ...x.hero,
      title: "Software shaped around the way you work",
      lead: "Web, mobile and enterprise software from a delivery team in Delhi NCR, in short stages you can see and test, in your own working day.",
      cards: at(x.hero.cards, {
        1: { tone: "white", label: "This week's release", visual: { k: "rows", r: [["Sign-in with OTP", "", "Live"], ["UPI payment", "", "Testing"], ["Export to SAP", "", "!Your call"]] } },
      }),
    },
    answers: at(x.answers, { 1: "Tested on low-cost Android phones and slow networks, with the people who will use it" }),
  }),
  "cloud-infrastructure": (x) => ({
    hero: {
      ...x.hero,
      title: "Move to the cloud, and keep your data in India",
      lead: "Assessment, migration, release automation and managed operations on AWS, Azure and Google Cloud, planned around Indian regions, your busiest days and your budget in rupees.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "Migration waves", visual: { k: "gantt", c: ["May", "Jun", "Jul", "Aug"], r: [["Web", 0, 1], ["CRM", 1, 2], ["ERP", 2, 2]] } },
        2: { tone: "dark", label: "Monthly cost, by owner", visual: { k: "bars", r: [["Nobody's", 60, "₹7.2 lakh"], ["Assigned", 30, "₹3.6 lakh"]] } },
      }),
    },
    answers: at(x.answers, {
      1: "Room to grow for the festival rush, and a second site ready if the first fails",
      2: "Hosting, backups and logs in Indian regions, with evidence kept up to date",
    }),
  }),
  cybersecurity: (x) => ({
    hero: {
      ...x.hero,
      lead: "Risk assessment, security design, monitoring and incident readiness, so you can answer CERT-In, your regulator and your customers with evidence.",
      cards: at(x.hero.cards, {
        2: { tone: "white", label: "Tuesday, 02:14", visual: { k: "feed", r: [["02:14", "!Login from a new country"], ["02:15", "Session closed"], ["05:40", "Report sent to CERT-In"]] } },
        3: { tone: "soft", label: "First step", say: "The DPDP Act,| or one critical system." },
      }),
    },
    answers: at(x.answers, {
      0: "Training, mail filtering, payment checks and backups you have actually restored",
      3: "One gap list for all of them, ranked by business impact, with evidence for your assessor",
    }),
  }),
  consultation: (x) => ({
    hero: { ...x.hero, lead: "Independent advice on strategy, architecture, products and suppliers, with every option costed in rupees and written so your board can act on it." },
    answers: at(x.answers, {
      2: "A short list of what applies to you, by which date, and what is ready to use",
      3: "One plan for the group, with a place for what each site does well",
    }),
  }),
  "fractional-cto": (x) => ({
    hero: {
      ...x.hero,
      lead: "Part-time leadership for strategy, vendor decisions, architecture and team building, for startups and family businesses that aren't ready for a full-time CTO.",
      cards: at(x.hero.cards, {
        2: { tone: "dark", label: "First 90 days, in writing", visual: { k: "gantt", c: ["30", "60", "90"], r: [["Review", 0, 1], ["Roadmap", 1, 1], ["Hire a lead", 1, 2]] } },
      }),
    },
    answers: at(x.answers, { 4: "A named owner for security and personal data, reporting to leadership" }),
  }),
  "fractional-cfo": (x) => ({
    hero: {
      ...x.hero,
      lead: "Part-time senior finance leadership for cash flow, reporting, GST and TDS dates and fundraising, working beside your chartered accountant.",
      cards: at(x.hero.cards, {
        2: { tone: "glass", label: "Ready for investors", visual: { k: "rows", r: [["Financial model", "", "Ready"], ["Cap table", "", "Ready"], ["GST and TDS returns", "", "!One missing"]] } },
      }),
    },
    answers: at(x.answers, {
      1: "A weekly cash view, with collections started before the due date",
      3: "One calendar for every return and deposit, with your CA and advisers coordinated by one person",
    }),
  }),
  "business-transformation": (x) => ({
    hero: { ...x.hero, lead: "Process redesign, automation and change management for companies with several plants, branches or group firms, in one roadmap with owners, costs and decision points." },
    answers: at(x.answers, {
      0: "Clear limits for who approves what, then automation",
      1: "One set of figures that every site trusts",
    }),
  }),
  "business-process-outsourcing": (x) => ({
    hero: { ...x.hero, lead: "Customer support, back-office work and technical support from a delivery team in India, run to service levels you agree in the contract." },
    answers: at(x.answers, {
      1: "People added for the festival season and released afterwards",
      4: "Consent, call rules and audit rights agreed before the handover",
    }),
  }),
});

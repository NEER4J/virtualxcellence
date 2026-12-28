import { solutionLandings as mainLandings } from "../en/landing-solutions";
import { solutions as main } from "../en/solutions";
import { at, bySlug, entries } from "./change";

export const solutions = bySlug(main, {
  "ai-automation": (x) => ({
    summary: "Knowledge assistants, AI agents, forecasts and document reading, connected to your data, approved by your people and hosted in India if you need that.",
    situations: at(x.situations, {
      1: "Supplier bills, KYC papers and forms are read and typed in by hand.",
      3: "Data can't leave your network or the country, which rules out most public AI tools.",
    }),
    capabilities: at(x.capabilities, {
      0: { title: "Enterprise knowledge assistants", text: "Search and question answering over your own documents, in English or Hindi, with a source for every answer and your access rules applied." },
      3: { title: "Private AI deployment", text: "Models hosted on your premises or in a private cloud region in India." },
      4: { title: "AI integration", text: "Connections to ERP, CRM, accounts, document stores and service desks through their supported interfaces." },
      5: { title: "AI governance", text: "Evaluation sets, monitoring, access control and an audit trail, with the DPDP Act in mind from the first release." },
    }),
  }),
  "digital-engineering-cloud": (x) => ({
    summary: "Custom software, legacy systems replaced in stages, ERP and GST integration, and cloud infrastructure in Indian regions.",
    situations: at(x.situations, {
      1: "Teams copy data between the ERP, the accounts and the GST portal.",
    }),
    capabilities: at(x.capabilities, {
      0: { title: "Custom software", text: "Web, mobile and back-office applications built around how your teams work, and around the phones your customers own." },
      2: { title: "Systems integration", text: "Data flows between ERP, CRM, e-commerce and accounts, including e-invoices, e-way bills and UPI payments." },
      3: { title: "Cloud migration", text: "Assessment, migration and cost control across AWS, Azure and Google Cloud, in their Indian regions." },
    }),
    firstStep: { title: "A short technical assessment", text: "We review the code, the infrastructure and the constraints, then give you a plan with costs in rupees that you can use with any supplier." },
  }),
  "cybersecurity-resilience": (x) => ({
    summary: "Risk assessment, security design, evidence for DPDP, CERT-In and your regulator, and recovery plans that have been rehearsed.",
    situations: at(x.situations, {
      0: "A customer, an auditor or your regulator has asked for evidence you don't have ready.",
      1: "Nobody is sure who would report an incident to CERT-In within six hours.",
    }),
    capabilities: at(x.capabilities, {
      2: { title: "Governance and compliance support", text: "Policies, evidence and preparation for the DPDP Act, CERT-In directions, ISO 27001, PCI DSS and the rules of RBI, SEBI or IRDAI." },
      4: { title: "Incident readiness", text: "Response plans, exercises and clear escalation paths, with the six-hour report to CERT-In written in." },
    }),
    firstStep: { title: "A focused gap assessment", text: "We assess one framework, such as the DPDP Act, or one critical system, and report what matters first, what can wait and why." },
  }),
  "advisory-managed-services": (x) => ({
    summary: "Part-time CTOs and CFOs, transformation planning, supplier choices and outsourced operations, led by one named person.",
    situations: at(x.situations, {
      1: "ERP, GST, app and AI projects compete, with no agreed order.",
      3: "The board, a lender or an investor wants an independent view of technology or finances.",
    }),
    capabilities: at(x.capabilities, {
      1: { title: "Fractional CFO", text: "Planning, reporting, cash flow and funding support, working beside your chartered accountant." },
      4: { title: "Business process outsourcing", text: "Customer support and back-office operations by a team in your time zone, with agreed service levels." },
    }),
  }),
});

export const solutionLandings = entries(mainLandings, {
  "ai-automation": (x) => ({
    hero: {
      ...x.hero,
      title: "AI that works inside the systems you already run",
      lead: "Assistants, agents and forecasts connected to your ERP, your documents and your data. Hosted in India when you need it, and approved by your people.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "Reads, checks, then asks", visual: { k: "rows", r: [["Supplies", "₹48,600", "Posted"], ["Freight", "₹1,86,000", "Posted"], ["New bank", "₹1,75,000", "!Ask me"]] } },
        2: { tone: "white", label: "Demand before the festival", visual: { k: "cols", r: [["Jul", 44], ["Aug", 52], ["Sep", 63], ["Oct", 84]], hi: 3 } },
      }),
    },
    answers: at(x.answers, {
      1: "Documents read and checked, with odd cases sent to a person",
      3: "Models hosted on your premises or in a private cloud in India",
    }),
  }),
  "digital-engineering-cloud": (x) => ({
    hero: {
      ...x.hero,
      lead: "Custom software, legacy systems replaced in stages, ERP and GST integration and cloud in Indian regions, built with a delivery team in Delhi NCR.",
      cards: at(x.hero.cards, {
        1: { tone: "white", label: "Old system, retired in stages", visual: { k: "gantt", c: ["Q1", "Q2", "Q3"], r: [["Orders", 0, 1], ["Stock", 1, 1], ["GST", 2, 1]] } },
      }),
    },
    answers: at(x.answers, { 1: "One entry that flows to the books, the e-invoice and the e-way bill" }),
  }),
  "cybersecurity-resilience": (x) => ({
    hero: {
      ...x.hero,
      lead: "Security design, governance and tested recovery, with evidence ready for the DPDP Act, CERT-In and the regulator of your sector.",
      cards: at(x.hero.cards, {
        1: { tone: "dark", label: "What to fix first", visual: { k: "rows", r: [["Shared admin login", "", "!Today"], ["No logs before May", "", "!Today"], ["Password length", "", "Later"]] } },
        3: { tone: "glass", label: "First step", say: "The DPDP Act,| or one critical system." },
      }),
    },
    answers: at(x.answers, {
      0: "An evidence pack mapped to the rules they asked about",
      1: "A named person, a ready form and a rehearsal, day or night",
    }),
  }),
  "advisory-managed-services": (x) => ({
    hero: { ...x.hero, lead: "Part-time CTOs and CFOs, transformation planning, supplier choices and outsourced operations, with a team in your time zone." },
    answers: at(x.answers, {
      1: "One sequence, with costs and a decision after each stage",
      3: "A written opinion they can question, from a person they can meet",
    }),
  }),
});

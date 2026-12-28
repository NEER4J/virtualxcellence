import type { ImpactInput } from "@/components/site/lab/impact";
import type { InvoiceDemo } from "@/components/site/lab/InvoiceAgent";
import type { FlowStage } from "@/components/site/ui";
import { currency } from "../currency";
import { library } from "../library";

interface Architecture { title: string; text: string; boundary: string; stages: FlowStage[]; foundation: string[]; caption: string; steps?: string[] }

/** The fixed labels of the demos are in ui.lab and ui.ask. */
export const lab = {
  crumbs: { work: "Our work", lab: "Innovation Lab" },
  hero: {
    title: "Don't take our word for it. Try it",
    text: "Working demos and the designs behind them. Everything here uses sample data, and each demo says what is real and what is simplified.",
    book: "Book a live demonstration",
    architectures: "See the architectures",
    note: "Runs live in your browser on a fictional policy library. Change the role and ask again.",
  },
  /** For the two demos below that show money. */
  currency,
  library,
  search: { title: "Knowledge search that respects permissions", intro: "Ask about salary increases as an employee, then switch to manager. The answer appears only for people allowed to see it." },
  agent: {
    title: "An invoice agent that knows when to stop",
    intro: "Change the rules and see which invoices the agent posts and which it hands to a person.",
    demo: {
      limit: { start: 5000, max: 20000, step: 500 },
      invoices: [
        { id: "A-1041", supplier: "Northfield Office Supply", amount: 640, order: 640, confidence: 98 },
        { id: "A-1042", supplier: "Harbour Lines", amount: 4200, order: 4200, confidence: 94 },
        { id: "A-1043", supplier: "Maple Cloud Hosting", amount: 11800, order: 11800, confidence: 97 },
        { id: "A-1044", supplier: "Cedar Print Works", amount: 1350, order: 1100, confidence: 96 },
        { id: "A-1045", supplier: "Lakeview Cleaning", amount: 900, order: 900, confidence: 83 },
        { id: "A-1046", supplier: "Orion Components", amount: 2750, order: 2750, confidence: 99, bankChanged: true },
      ],
    } as InvoiceDemo,
  },
  impact: {
    title: "Before and after, with your own numbers",
    intro: "Estimate what automating one process would change. Some processes don't justify it, and the calculator will tell you.",
    /** What the calculator opens with. */
    start: { volume: 2000, before: 12, exceptions: 30, review: 1, rate: 40, running: 3000 } as ImpactInput,
  },
  architectures: {
    title: "Reference architectures",
    intro: "Starting points for discussion. Each one is adapted to your systems, data and rules.",
    items: [
      {
        title: "Private knowledge assistant",
        text: "Questions answered from your own documents, on infrastructure you control.",
        boundary: "On-premises or private cloud",
        stages: [
          { title: "Collect", items: ["Documents and wikis", "Version and owner", "Access rights"] },
          { title: "Index", items: ["Split into passages", "Keyword and semantic index"] },
          { title: "Answer", items: ["Filter by permission", "Privately hosted model", "Cite each source"] },
          { title: "Review", items: ["User flags a bad answer", "Owner corrects the source"], human: true },
        ],
        foundation: ["Encrypted storage", "Query log", "Test questions run on every change"],
        caption: "Retrieval-augmented generation (RAG) with the model and the data inside one boundary.",
        steps: [
          "Each document is stored with its owner, version and access rights.",
          "A question is matched only against passages the user is allowed to read.",
          "The model writes an answer from those passages and cites them, or says nothing was found.",
          "Before any update goes live, a fixed set of test questions checks that answers haven't got worse.",
        ],
      },
      {
        title: "Agent working across business systems",
        text: "An AI agent that handles routine cases in your ERP or CRM and stops at the limits you set.",
        boundary: "Your network and accounts",
        stages: [
          { title: "Trigger", items: ["Email or upload", "New record"] },
          { title: "Read and check", items: ["Extract the fields", "Compare with ERP and CRM"] },
          { title: "Apply rules", items: ["Limits and exceptions", "Confidence threshold"] },
          { title: "Approve", items: ["Person sees the reason", "Accept, change or reject"], human: true },
          { title: "Record", items: ["Write through the API", "Keep the evidence"] },
        ],
        foundation: ["Own service account with minimum rights", "Every step logged", "Stop switch"],
        caption: "The rules sit outside the model, so changing a prompt can't change an approval limit.",
        steps: [
          "The agent reads the document and looks up the matching record.",
          "Ordinary code, not the model, applies limits and duplicate checks.",
          "Anything outside the rules goes to a person with the reason stated.",
          "Approved changes are written through the system's supported interface and logged.",
        ],
      },
      {
        title: "AI governance loop",
        text: "How a model is approved, watched and withdrawn.",
        boundary: "Owned by a named person in your organization",
        stages: [
          { title: "Define", items: ["Permitted use", "Data allowed", "Risk level"] },
          { title: "Evaluate", items: ["Accuracy and bias tests", "Security testing"] },
          { title: "Approve", items: ["Business owner", "Risk or security"], human: true },
          { title: "Monitor", items: ["Quality and cost", "Drift and incidents", "Re-test on change"] },
        ],
        foundation: ["Model and prompt versions", "Decision log", "Rollback plan"],
        caption: "The same loop applies to a bought-in model and to one you train.",
      },
    ] as Architecture[],
  },
  /** Cells can contain links: [text](#demo). */
  check: {
    title: "What you can check today",
    intro: "Each capability with something you can look at, and what to ask us to show you live.",
    head: ["Capability", "On this page", "Ask us to show"],
    rows: [
      ["Generative AI", "Knowledge assistant architecture", "Answers written from your own sample documents"],
      ["Agentic AI", "[Invoice agent demo](#invoice-agent)", "An agent working against a test system"],
      ["Enterprise knowledge management", "[Knowledge search demo](#knowledge-search)", "Permission checks using your roles"],
      ["Private AI deployment", "On-premises and private cloud design", "Options and costs for your hosting"],
      ["AI integration", "ERP and CRM agent design", "A connection to one of your systems"],
      ["AI governance", "Governance loop", "A sample evaluation report"],
      ["Business automation", "[Before-and-after calculator](#impact)", "A baseline for one of your processes"],
    ],
  },
  reading: "Read before you build",
  enquire: { title: "See it with your own data", text: "Send us a few non-sensitive sample documents and we'll show you what works and what doesn't." },
};

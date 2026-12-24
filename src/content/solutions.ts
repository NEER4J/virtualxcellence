import type { Topic } from "./topics";

export interface ServiceLink {
  title: string;
  href: string;
  text: string;
}

export interface Solution {
  slug: string;
  title: string;
  short: string;
  headline: string;
  summary: string;
  topic: Topic;
  /** Problems a buyer would recognise. */
  situations: string[];
  capabilities: { title: string; text: string }[];
  /** What the client holds at the end. */
  deliverables: string[];
  /** Agreed before work starts, reported during it. */
  measures: string[];
  firstStep: { title: string; text: string };
  services: ServiceLink[];
}

export const solutions: Solution[] = [
  {
    slug: "ai-automation",
    title: "AI & Intelligent Automation",
    short: "AI & Automation",
    headline: "AI that works inside the systems you already run",
    summary:
      "Enterprise AI, workflow automation, AI agents, analytics and knowledge management, connected to your data and approved by your people.",
    topic: "ai",
    situations: [
      "Staff search several systems to answer one question.",
      "Documents are read and re-keyed by hand.",
      "An AI trial worked in a demo but never reached daily use.",
      "Data can't leave your network, which rules out most public AI tools.",
    ],
    capabilities: [
      { title: "Enterprise knowledge assistants", text: "Search and question answering over your own documents, with a source for every answer and your access rules applied." },
      { title: "AI agents and workflow automation", text: "Agents that read, check and route work across systems, and stop for a person when a rule says so." },
      { title: "Predictive analytics", text: "Demand, risk and maintenance forecasts, tested against your history before anyone relies on them." },
      { title: "Private AI deployment", text: "Models hosted on your premises or in a private cloud region you choose." },
      { title: "AI integration", text: "Connections to ERP, CRM, document stores and service desks through their supported interfaces." },
      { title: "AI governance", text: "Evaluation sets, monitoring, access control and an audit trail, designed in from the first release." },
    ],
    deliverables: [
      "A working system in your environment, with source code",
      "An evaluation report on your own test cases",
      "Architecture and data-flow documentation",
      "Operating guide and handover sessions for your team",
    ],
    measures: ["Time per case, before and after", "Share of cases needing a person", "Answer accuracy on an agreed test set", "Cost per transaction"],
    firstStep: { title: "One workflow, one pilot", text: "We pick a single process with you, record how it performs today, then build and measure a pilot against that baseline." },
    services: [
      { title: "AI & Automation", href: "/services/ai-automation", text: "Conversational AI, document processing, forecasting and generative AI." },
      { title: "Integration & Professional Services", href: "/services/integration-and-professional-services", text: "Connecting AI platforms and business applications." },
    ],
  },
  {
    slug: "digital-engineering-cloud",
    title: "Digital Engineering & Cloud",
    short: "Engineering & Cloud",
    headline: "Modern software and infrastructure, delivered in stages you can check",
    summary: "Application modernization, software development, systems integration and cloud infrastructure.",
    topic: "engineering",
    situations: [
      "A core application is hard to change and only a few people understand it.",
      "Teams copy data between systems that should talk to each other.",
      "Cloud spending is rising without a clear owner.",
      "Releases are slow, manual and risky.",
    ],
    capabilities: [
      { title: "Custom software", text: "Web, mobile and back-office applications built around how your teams work." },
      { title: "Application modernization", text: "Replacing legacy systems in stages, so the business keeps running throughout." },
      { title: "Systems integration", text: "APIs and data flows between ERP, CRM, e-commerce and internal systems." },
      { title: "Cloud migration", text: "Assessment, migration and cost control across AWS, Azure and Google Cloud." },
      { title: "DevOps and release automation", text: "Automated testing and deployment, with a rollback path for every release." },
      { title: "Managed infrastructure", text: "Monitoring, patching and support to service levels agreed in the contract." },
    ],
    deliverables: ["Source code in your repository from the first week", "Automated tests and a deployment pipeline", "Architecture decisions, written down with the reasons", "Runbooks for the team that takes over"],
    measures: ["Lead time from request to release", "Failed releases and recovery time", "Monthly infrastructure cost", "Defects found after release"],
    firstStep: { title: "A short technical assessment", text: "We review the code, the infrastructure and the constraints, then give you a costed plan you can use with any supplier." },
    services: [
      { title: "Development", href: "/services/development", text: "Custom web, mobile and enterprise software." },
      { title: "Cloud & Infrastructure", href: "/services/cloud-infrastructure", text: "Migration, DevOps and managed cloud." },
      { title: "Integration & Professional Services", href: "/services/integration-and-professional-services", text: "System and platform integration." },
    ],
  },
  {
    slug: "cybersecurity-resilience",
    title: "Cybersecurity & Resilience",
    short: "Cybersecurity",
    headline: "Know your exposure, close the gaps, keep operating",
    summary: "Security architecture, governance, compliance and operational resilience.",
    topic: "cybersecurity",
    situations: [
      "A customer or regulator has asked for evidence you don't have ready.",
      "Security tools produce alerts that nobody owns.",
      "Recovery plans exist on paper but haven't been rehearsed.",
      "New AI and cloud services arrived faster than the controls around them.",
    ],
    capabilities: [
      { title: "Risk and gap assessment", text: "Your current controls compared with the framework you need to meet, ranked by business impact." },
      { title: "Security architecture", text: "Identity, network, data and application controls designed as one system." },
      { title: "Governance and compliance support", text: "Policies, evidence and preparation for ISO 27001, PCI DSS, GDPR, PDPL and NCA requirements." },
      { title: "Secure development", text: "Threat modelling, code review and dependency checks inside the delivery process." },
      { title: "Incident readiness", text: "Response plans, exercises and clear escalation paths." },
      { title: "Business continuity", text: "Backup, recovery and continuity plans tested against realistic failures." },
    ],
    deliverables: ["Prioritized risk register", "Target architecture and remediation plan", "Evidence pack mapped to your chosen framework", "Tested incident and recovery plans"],
    measures: ["Open high-risk findings and their age", "Time to detect and contain", "Recovery time in rehearsals", "Controls with current evidence"],
    firstStep: { title: "A focused gap assessment", text: "We assess one framework or one critical system and report what matters first, what can wait and why." },
    services: [{ title: "Cybersecurity", href: "/services/cybersecurity", text: "Risk management, data protection and compliance support." }],
  },
  {
    slug: "advisory-managed-services",
    title: "Technology Advisory & Managed Services",
    short: "Advisory & Managed Services",
    headline: "Senior judgement when you need it, steady operations when you don't",
    summary: "Fractional leadership, transformation strategy, outsourcing and managed operations.",
    topic: "advisory",
    situations: [
      "You need a CTO or CFO's judgement but not a full-time hire.",
      "Several transformation projects compete, with no agreed order.",
      "Back-office work is growing faster than the team.",
      "A board or investor wants an independent view of technology or finances.",
    ],
    capabilities: [
      { title: "Fractional CTO", text: "Technology strategy, vendor decisions and team leadership on a part-time basis." },
      { title: "Fractional CFO", text: "Planning, reporting and funding support for growing companies." },
      { title: "Transformation strategy", text: "A sequenced roadmap with owners, costs and decision points." },
      { title: "Process redesign", text: "Simplifying work before automating it." },
      { title: "Business process outsourcing", text: "Customer support and back-office operations with agreed service levels." },
      { title: "Technology consultation", text: "Independent advice on architecture, products and suppliers." },
    ],
    deliverables: ["A named lead whose CV you approve first", "A roadmap with costs and decision points", "Monthly reporting against agreed targets", "An exit plan, so knowledge stays with you"],
    measures: ["Roadmap milestones met", "Budget against forecast", "Service levels achieved", "Cost per process or ticket"],
    firstStep: { title: "An introductory meeting", text: "You describe the decision in front of you. We tell you who we'd put forward, and whether we're the right fit." },
    services: [
      { title: "Fractional CTO", href: "/services/fractional-cto", text: "Part-time senior technology leadership." },
      { title: "Fractional CFO", href: "/services/fractional-cfo", text: "Part-time senior financial leadership." },
      { title: "Consultation", href: "/services/consultation", text: "Technology roadmaps and independent advice." },
      { title: "Business Transformation", href: "/services/business-transformation", text: "Process redesign and change management." },
      { title: "Business Process Outsourcing", href: "/services/business-process-outsourcing", text: "Support and back-office operations." },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

/** Parent solution for a service page, used in breadcrumbs. */
export const solutionForService = (href: string) => solutions.find((s) => s.services.some((x) => x.href === href));

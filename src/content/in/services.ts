import { services as main, type Question } from "../en/services";
import { at, bySlug } from "./change";

/** Questions that come up on several pages. The answers only promise what the contract settles. */
const contract: Question = { question: "Which company do we sign with, and in which currency?", answer: "You can sign with our Indian company, Virtual Xcellence Innovations Pvt. Ltd. The currency, the payment stages and the law that applies are agreed with you and written into the contract." };
const hours: Question = { question: "Will the team work in our hours?", answer: "Our delivery centre is in Delhi NCR, so meetings fit your working day. If you need support in the evening, at weekends or at night, we agree those hours with you in the contract." };

export const services = bySlug(main, {
  "ai-automation": (x) => ({
    lead: "Assistants, document processing, forecasting and generative AI, built into the systems you already use and hosted in India when you need it.",
    offers: at(x.offers, {
      0: { title: "Conversational AI and voice", text: "Chat and voice assistants that answer routine questions in the languages your customers use.", items: ["AI-driven call centre automation", "Answers in English, Hindi and the other languages you need", "Calls and chats passed to a person when needed"] },
      1: { title: "Process automation", text: "Document reading and software robots for bills, KYC papers and forms.", items: ["Supplier bills checked against the order and the GSTIN", "Intelligent document processing", "End-to-end operational automation"] },
      4: { title: "AI strategy", text: "A plan for where AI helps and where it doesn't.", items: ["Rules for safe use of personal data under the DPDP Act", "Choosing between public, private and on-premises models", "Pilot-to-scale implementation guidance"] },
    }),
    usedFor: "Common uses include appointment booking in hospitals, fraud detection in banks and lending, demand forecasting before festivals in retail, predictive maintenance in plants, form handling in government and learning support in education.",
    faq: [
      { question: "Can we use personal data with AI under the DPDP Act?", answer: "Yes, if you have a lawful ground: consent for a stated purpose, or one of the legitimate uses the Act lists. We leave personal data out where the task doesn't need it, log what was used and can run the model on servers in India." },
      { question: "Does our data have to leave India?", answer: "No. Models can run on your premises or in a cloud region in India. If you prefer a hosted model, we tell you where it processes data before you decide." },
      { question: "Does it work in Hindi and other Indian languages?", answer: "For many tasks, yes. Quality differs by language and by type of document, so we test on your own examples and agree a pass mark before you rely on it." },
      x.faq[0],
      x.faq[2],
      contract,
    ],
  }),
  "integration-and-professional-services": (x) => ({
    lead: "We connect platforms such as Zoho, SAP and OpenAI with your accounts, your GST data and the business systems you already run.",
    problems: {
      title: "Signs your systems need connecting",
      intro: "We connect these systems so data is entered once and stays consistent.",
      items: ["AI tools and business systems hold separate data", "Sales bills are typed again for e-invoices and e-way bills", "Platforms you chose separately don't work together", "An AI integration needs skills your team doesn't have", "Older systems can't talk to newer platforms"],
    },
    offers: at(x.offers, {
      4: { title: "GST, accounts and UPI", text: "Bills, tax data and payments that agree with your books.", items: ["E-invoices and e-way bills created from the sales order", "Accounts in Tally, Zoho Books or SAP kept in step", "UPI and bank receipts matched to open bills"] },
    }),
    usedFor: "Examples include linking patient records to ABHA numbers in healthcare, risk checks in finance, customer analytics in retail, quality data in manufacturing and GST data in accounts departments.",
    faq: [
      { question: "Can you connect our ERP to GST e-invoicing?", answer: "Yes. The ERP sends each bill to an Invoice Registration Portal, or to the GST service provider you already use, and keeps the IRN and QR code that come back. E-invoicing covers B2B sales once your yearly turnover has passed ₹5 crore. From ₹10 crore, each bill has to be reported within 30 days." },
      { question: "Do you connect Tally?", answer: "Yes, through the interfaces Tally supports. We confirm what your version and your customised screens allow before we quote." },
      x.faq[0],
      x.faq[1],
      { question: "Where does the data go when systems are connected?", answer: "Only to the systems you name. We draw the data flow first, show which services process data outside India, and keep personal data out of any connection that doesn't need it." },
      contract,
    ],
  }),
  development: (x) => ({
    lead: "Custom web, mobile and enterprise software from our delivery centre in Delhi NCR, in short stages you can see and test.",
    problems: {
      title: "Why teams come to us",
      intro: "We build custom software that your own team can maintain afterwards.",
      items: ["An older system makes every change slow", "The app struggles on low-cost phones and weak networks", "Applications don't share data with each other", "Development and maintenance costs keep rising", "The skills you need aren't in-house"],
    },
    offers: at(x.offers, {
      0: { title: "Web and mobile apps", text: "Applications people can use without training, on the phone they have.", items: ["Android first, with iOS from the same code where it fits", "Sign-in with OTP and payment by UPI", "English, Hindi and other languages", "Enterprise portals and intranet systems"] },
      3: { title: "Enterprise systems", text: "ERP, CRM and workflow tools shaped around your process.", items: ["ERP, CRM, HRMS and workflow automation", "Integration with SAP, Salesforce, Oracle and Tally", "GST billing, e-invoices and approval flows", "Business intelligence dashboards"] },
    }),
    usedFor: "We build patient portals in healthcare, mobile banking in finance, commerce platforms in retail, citizen portals in government and equipment dashboards in manufacturing.",
    faq: [
      { question: "Who owns the code?", answer: "You do. It sits in your repository from the first week, with the documentation and the accounts in your name, and the contract says so." },
      { question: "What does the DPDP Act mean for an app we build?", answer: "An app that collects personal data needs a clear notice, consent that is as easy to withdraw as to give, and a way to correct or erase data. As the rules stand, the main duties start in May 2027, so we design for them now." },
      x.faq[1],
      x.faq[2],
      hours,
      contract,
    ],
  }),
  "cloud-infrastructure": (x) => ({
    lead: "Assessment, migration, release automation and managed operations on AWS, Azure and Google Cloud, in Indian regions.",
    problems: {
      title: "When infrastructure gets in the way",
      intro: "We start with what you run today, then move only what is worth moving.",
      items: ["Older systems are slow and expensive to change", "Outages or slow pages cost you customers on the busiest days", "Regulated data has to stay in India, with controls you can prove", "AI and automation projects are waiting for a modern platform"],
    },
    offers: at(x.offers, {
      3: { title: "Security and compliance", text: "Zero-trust access and controls you can show an auditor.", items: ["Controls mapped to ISO 27001 and the rules of your regulator", "System logs kept in India for the 180 days CERT-In asks for", "Cloud security monitoring and threat detection"] },
    }),
    usedFor: "We plan hosting around health records in healthcare, RBI rules in finance, MeitY-empanelled clouds in government, festival peaks in retail and connected equipment in manufacturing.",
    faq: [
      { question: "Can everything stay in India?", answer: "For most systems, yes. AWS, Azure and Google Cloud all have regions in India, and backups and logs can stay here too. A few services run only from other countries, so we list those before you choose." },
      { question: "What do our books of account need?", answer: "The Companies (Accounts) Rules ask for a backup of electronic books on servers in India, updated daily. Accounting software also needs an audit trail that nobody can switch off. We include both in the design." },
      { question: "We're regulated by RBI. Can you still work with us?", answer: "RBI holds banks and NBFCs responsible for what they outsource, and asks for audit rights, incident reporting and an exit plan in the agreement. We expect those clauses and prepare the technical evidence with your compliance team." },
      x.faq[0],
      x.faq[1],
      contract,
    ],
  }),
  cybersecurity: (x) => ({
    lead: "Risk assessment, security design, monitoring and incident readiness, with evidence for DPDP, CERT-In and your regulator.",
    problems: {
      title: "The risks we see most often",
      intro: "We match the controls to the risks that matter for your organisation.",
      items: ["Ransomware, phishing and fake UPI requests aimed at employees", "Cloud settings that leave critical data exposed", "Insiders or old accounts with too much access", "DPDP, CERT-In, RBI or SEBI rules to meet", "No single view of how secure you are"],
    },
    offers: at(x.offers, {
      1: { title: "Risk and compliance", text: "Find the gaps and rank them against the rules you follow.", items: ["Gap analysis against ISO 27001, NIST and Indian rules", "Penetration testing & vulnerability assessments", "Preparation for the DPDP Act"] },
      4: { title: "Incident response", text: "Contain an incident, report it in time and learn from it.", items: ["Agreed response times and escalation", "A reporting plan for CERT-In's six hours", "Digital forensics to trace root cause", "Business continuity planning"] },
    }),
    usedFor: "We can help you work towards PCI DSS in payments, SEBI's cyber resilience framework in the securities market, IRDAI's cyber security guidelines in insurance, and CERT-In directions in any sector.",
    faq: [
      { question: "What do CERT-In's six hours mean for us?", answer: "Cyber incidents on CERT-In's list have to be reported within six hours of noticing them, and system logs kept for 180 days in India. We write down who reports, what they send and where the logs are, then rehearse it with you." },
      { question: "What should we do about the DPDP Act now?", answer: "List the personal data you hold, who can see it and which suppliers process it. As the rules stand, the main security, notice and breach duties start in May 2027. The highest penalty for weak safeguards is ₹250 crore." },
      { question: "Do you offer compliance audits?", answer: "We help you prepare for ISO 27001, PCI DSS, CERT-In directions and the rules of RBI, SEBI or IRDAI. The audit itself comes from an independent assessor. Where a rule asks for an auditor empanelled by CERT-In, you choose one and we work with them." },
      x.faq[0],
      x.faq[2],
      contract,
    ],
  }),
  consultation: (x) => ({
    lead: "Independent advice on strategy, architecture, products and suppliers, with costs in rupees and written so your board can act on it.",
    problems: {
      title: "Decisions we're asked to help with",
      intro: "You bring the decision. We test the options and put our recommendation in writing.",
      items: ["The transformation roadmap isn't clear, or nobody owns it", "A past technology investment didn't pay back", "New rules and new technology arrive faster than you can assess them", "Each plant or branch has bought its own systems", "One vendor has become too hard to leave"],
    },
    usedFor: "Typical topics are ABDM and patient systems in healthcare, digital banking in finance, service platforms in government, and ERP, GST and connected production in manufacturing.",
    faq: [
      { question: "Can you tell us which rules affect a project?", answer: "We can list the technology side of rules such as the DPDP Act, CERT-In directions, GST e-invoicing and the audit trail for accounts, and what each one means for the design. For a legal opinion, we work with your counsel." },
      { question: "Can you help us write a tender?", answer: "Yes. We can describe the requirement, the evaluation criteria and the acceptance tests in plain words. The process and the award stay with you." },
      x.faq[1],
      x.faq[0],
      { question: "Do you advise only, or also build?", answer: "Both. If we could also deliver the work we recommend, we say so openly, and you can take the plan to any supplier." },
      contract,
    ],
  }),
  "fractional-cto": (x) => ({
    lead: "Part-time senior technology leadership for growing Indian companies: strategy, vendor decisions, architecture and team building.",
    problems: {
      title: "Signs you need senior technology help",
      intro: "Choose the level that fits: weekly, monthly or for one project.",
      items: ["Nobody at leadership level owns technology", "IT spending and business strategy don't match", "The platform won't keep up with growth", "Early technology choices have locked you in", "Security and the DPDP Act have no owner"],
    },
    offers: at(x.offers, {
      3: { title: "Governance and compliance", text: "Clear rules for risk, data and security.", items: ["Cybersecurity oversight", "Readiness for the DPDP Act and CERT-In directions", "Answers to security reviews by large customers"] },
    }),
    tools: at(x.tools, { 3: { title: "Security & Compliance", items: ["NIST", "ISO 27001"] } }),
    usedFor: "This suits startups preparing for a funding round, family businesses changing core systems, and larger companies between CTOs.",
    faq: [
      x.faq[0],
      { question: "Will the CTO come to our office?", answer: "That depends on the person and the city. Office days, remote days and travel are agreed with you before anything is signed." },
      { question: "How are the days and fees agreed?", answer: "You agree a number of days a month with a named person. The fee, the payment terms and the notice period are written into the contract." },
      x.faq[2],
      x.faq[1],
    ],
  }),
  "fractional-cfo": (x) => ({
    lead: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising, working beside your chartered accountant.",
    problems: {
      title: "Signs you need senior finance help",
      intro: "You get an experienced finance leader for the days you need, without a full-time hire.",
      items: ["You can't see far enough ahead to plan", "Customers pay late, but salaries and GST don't wait", "An investment round, a bank loan or an acquisition is coming", "GST, TDS and MCA dates crowd every month", "Growth plans aren't backed by a financial plan"],
    },
    offers: at(x.offers, {
      1: { title: "Cash flow", text: "See what is coming in, going out and tied up.", items: ["Collections and credit limits by customer", "Payments to micro and small suppliers inside the 45-day limit", "Working capital and bank limits"] },
      3: { title: "Compliance and audit", text: "Records and policies ready for GST, TDS and audit.", items: ["One calendar for returns, deposits and filings", "Audit trail checks in your accounting software", "Audit preparation and governance policies"] },
      4: { title: "Acquisitions and expansion", text: "Financial models for buying, merging or entering a market.", items: ["Valuation support and transaction advisory", "Feasibility of a new state, plant or country", "Due diligence and integration planning"] },
    }),
    usedFor: "This suits startups preparing to raise money, family businesses that need financial discipline, larger companies between CFOs, and Indian companies expanding abroad.",
    audience: [
      { title: "Startups", text: "Preparing a funding round and monthly investor reports" },
      { title: "Family businesses", text: "Moving from the owner's judgement to figures everyone can see" },
      { title: "Larger companies", text: "Needing an interim CFO between two appointments" },
      { title: "Going abroad", text: "Opening in the Middle East or North America" },
    ],
    tools: at(x.tools, {
      0: { title: "Accounting & Finance Tools", items: ["Tally", "Zoho Books", "SAP", "Oracle NetSuite"] },
      3: { title: "Compliance & Audit", items: ["Ind AS", "IFRS", "GST and TDS returns"] },
    }),
    faq: [
      { question: "Does this replace our chartered accountant?", answer: "No. Your CA keeps the statutory audit, the tax advice and the certificates. The CFO plans, reports and makes sure your CA gets what they need on time." },
      { question: "What is the 45-day rule for MSME suppliers?", answer: "Micro and small suppliers have to be paid by the agreed date, at most 45 days after you accept the goods or service, or within 15 days if nothing is agreed in writing. If you break that limit, the expense counts for income tax only when you have actually paid. Your CA confirms which suppliers count, and we plan the payment run around it." },
      { question: "Does our accounting software need an audit trail?", answer: "If you're a company, yes. Since April 2023 it has to record every change with its date, nobody may be able to switch that off, and your auditor reports on it. We check your set-up and its backups." },
      x.faq[0],
      x.faq[1],
      { question: "How are the days and fees agreed?", answer: "You agree a number of days a month with a named person. The fee, the payment terms and the notice period are written into the contract." },
    ],
  }),
  "business-transformation": (x) => ({
    lead: "Process redesign, automation and change management for companies with several plants, branches or group firms, in one roadmap with owners and costs.",
    problems: {
      title: "What usually holds companies back",
      intro: "Strategy, delivery and change management are planned together, so one doesn't stall the others.",
      items: ["Approvals wait for one person's signature", "Head office, plants and branches keep different figures", "AI, automation and cloud projects don't connect to daily work", "Costs rise without a matching return", "Teams aren't involved early enough to support the change"],
    },
    usedFor: "Typical programmes include patient records linked to ABHA numbers in healthcare, automated regulatory reports in finance, online citizen services in government, joined-up shops and online orders in retail, and connected production in manufacturing.",
    faq: [
      { question: "We have plants and branches in several states. Where do we start?", answer: "With one site and one process. We record how it works today, change it there first and write down what we learned. The other sites follow in an order you agree." },
      { question: "Can people be trained in their own language?", answer: "Yes, we plan training and guides in the languages your teams use. Which ones, and who checks the wording, is agreed with you at the start." },
      x.faq[0],
      { question: "Do you work only with large companies?", answer: "No. The size of the first step changes, not the method. A mid-sized firm can start with one department." },
      x.faq[2],
      contract,
    ],
  }),
  "business-process-outsourcing": (x) => ({
    lead: "Customer support, back-office work and technical support from a delivery team in India, run to service levels you agree in the contract.",
    problems: {
      title: "When outsourcing makes sense",
      intro: "You hand over the routine work and keep the control, the data and the reporting.",
      items: ["Support or back-office work grows faster than you can hire", "Volumes jump before festivals and fall afterwards", "Costs climb while service quality stays the same", "Routine steps are still done by hand", "Rules on calls, consent and personal data keep changing"],
    },
    offers: at(x.offers, {
      1: { title: "Back-office operations", text: "Data, documents, billing and HR administration.", items: ["Data entry and document management", "Supplier bills, GST details and account matching", "Payroll inputs, joining and leaving papers", "HR & recruitment process outsourcing"] },
      2: { title: "Sales and lead generation", text: "Calls to people who have agreed to them.", items: ["Appointment scheduling", "Lead qualification with consent recorded", "Follow-up for renewals and repeat orders"] },
    }),
    usedFor: "We support patient enquiries and billing in healthcare, customer service in finance, order processing in retail, technical support in technology companies and administrative work in government.",
    tools: at(x.tools, {
      0: { title: "Customer Support", items: ["Freshdesk", "Zendesk", "Intercom", "LiveChat"] },
      2: { title: "CRM & Sales", items: ["Zoho CRM", "Salesforce", "HubSpot", "Pipedrive"] },
    }),
    faq: [
      { question: "Who is responsible for our customers' data under the DPDP Act?", answer: "You are. The Act holds the company that decides why data is used responsible, even when a supplier does the work. So the contract sets out what we may do, the safeguards, and what happens to the data at the end." },
      { question: "Can you make sales calls for us?", answer: "Yes, to people who have agreed to them. Promotional calls and messages in India follow TRAI's rules on consent, registration and number series, so we settle those with you before the first call." },
      hours,
      x.faq[1],
      x.faq[2],
      x.faq[3],
      contract,
    ],
  }),
});

import { pages as main } from "../en/pages";
import { at } from "./change";
import { currency } from "./currency";
import { library } from "./library";
import { safeguards } from "./shots";

const { about, careers, contact, credentials, home, industries, industry, insights, lab, leadership, locations, service, solutions, work } = main;

/** Texts of single pages. The legal texts and every page that isn't listed are the same as on the main site. */
export const pages: typeof main = {
  ...main,

  home: {
    ...home,
    title: "Modern systems and practical AI for Indian businesses",
    lead: "We modernise the systems you depend on and put AI to work in them, with a delivery team in Delhi NCR and one person accountable for the result.",
    cards: { ...home.cards, invoices: [["Supplies", "₹48,600", "Posted"], ["Freight", "₹1,86,000", "Posted"], ["New bank", "₹1,75,000", "Ask me"]] },
    foundedText: "Founded in India, with a delivery centre in Delhi NCR. The group's headquarters are in Mississauga, Canada.",
    teamText: "One lead in your time zone, from the first meeting to handover",
    ways: { title: "Four ways we help", text: "Each one starts with a small, clear first step, so you can judge the work before you commit a budget to it." },
    start: {
      ...home.start,
      steps: at(home.start.steps, {
        0: { title: "Meet the lead", text: "You explain the problem to our team in Delhi NCR, in person or on a call. We say whether we're the right fit." },
        1: { title: "Run one pilot", text: "One process, one plant or one branch, a fixed scope and a baseline recorded first. You keep the code." },
      }),
    },
  },

  about: {
    ...about,
    hero: {
      ...about.hero,
      title: "Founded in India in {year}, and still building here",
      lead: "Our Indian company, Virtual Xcellence Innovations Pvt. Ltd., builds software, integrates AI into existing systems, secures them and advises the people who run them.",
      cards: at(about.hero.cards, {
        0: { tone: "white", label: "The year it began, in India", big: "{year}" },
        1: { tone: "dark", label: "Offices. Yours is in Delhi NCR", big: "{offices}", href: "/about/locations" },
      }),
    },
    history: { title: "Our history", intro: "Founded in India, with a delivery centre in Delhi NCR and group headquarters in Canada. In business for {years} years." },
    team: {
      title: "Your team is in Delhi NCR",
      text: "The India office and delivery centre is in Kaushambi, Delhi NCR. The group's headquarters are in Mississauga, Canada, with offices in Calgary, Ahmic Harbour and Riyadh.",
      note: "One team, in your time zone.",
      button: "See our offices",
    },
    links: at(about.links, { 0: (x) => ({ ...x, text: "We hire engineers, analysts and consultants in India who like solving practical problems." }) }),
    enquire: "Start with a conversation in Delhi NCR, or on a call",
  },

  contact: {
    ...contact,
    lead: "Tell us about the problem. We'll say whether we can help and suggest a first step. Our India team is in Kaushambi, Delhi NCR, and you can call +91 84471 00088.",
    next: { ...contact.next, steps: at(contact.next.steps, { 0: "We reply by email with questions or a meeting time in Indian working hours.", 1: "You meet the person who would lead the work, on a call or at our office." }) },
    footer: { ...contact.footer, text: "See what to request from any supplier, including us, before you award work: company papers, references, security and where your data sits." },
  },

  locations: {
    ...locations,
    hero: {
      title: "Our India office is in Delhi NCR",
      lead: "Meet us at Angel Mega Mall in Kaushambi. The group is headquartered in Mississauga, Canada, with offices in Calgary, Ahmic Harbour and Riyadh.",
    },
    hours: { ...locations.hours, title: "Our day starts with yours", intro: "The company began in India in {year} and expanded to Canada in 2009. Delhi NCR starts first, and the other offices join through the day." },
    links: at(locations.links, { 1: (x) => ({ ...x, text: "The Indian company you can sign a contract with, the others in the group, and what to request from us." }) }),
    enquire: { title: "Drop in, or start by email", text: "Tell us when you'd like to come to Kaushambi, or suggest a time for a call." },
  },

  credentials: {
    ...credentials,
    hero: {
      ...credentials.hero,
      lead: "The facts your purchase, legal and security teams will ask for, starting with the Indian company you would sign with, and how to get the rest.",
      access: { label: "Before anyone gets access", say: "Agree the rules| and where data sits." },
    },
    entities: { ...credentials.entities, intro: "The companies you may sign a contract with. In India it's Virtual Xcellence Innovations Pvt. Ltd." },
    request: {
      ...credentials.request,
      groups: [
        { title: "About the company", items: ["Corporate capability presentation", "Three recent client references", "Company registration, PAN and GST details", "Insurance and contract terms"] },
        { title: "About the work", items: ["Technical team profiles", "A live technical demonstration", "Where personal data is stored, and who processes it", "Certifications, with numbers you can verify"] },
      ],
    },
    safeguards: {
      ...credentials.safeguards,
      items: at(credentials.safeguards.items, {
        2: { title: "Subcontractors", text: "No subcontractor without your written approval, and the same obligations passed on to them. RBI asks banks and NBFCs to audit subcontractors too.", visual: safeguards[2] },
        4: (x) => ({ ...x, text: "Least privilege, time-limited accounts, and logs you can inspect, kept in India for the 180 days CERT-In asks for." }),
        5: { title: "Operating location", text: "Where work is done, whether data stays in India, and who can connect from outside.", visual: safeguards[5] },
      }),
    },
    reading: "Before you share personal data under the DPDP Act",
    enquire: { title: "Tell us what your process needs", text: "Send your vendor registration form, supplier questionnaire or RFP and we'll reply with what we can provide and any gaps." },
  },

  leadership: {
    ...leadership,
    hero: { ...leadership.hero, lead: "Every engagement has one named lead. You can see their background and meet them first, at our Delhi NCR office or on a call." },
    pending: { ...leadership.pending, more: "Until they're published, ask us who runs the company in India and who would lead your work." },
    steps: { ...leadership.steps, items: at(leadership.steps.items, { 3: { title: "Put it in writing", text: "Agree days per month, days in your office, decision rights and notice period." } }) },
    enquire: { title: "Meet the people first", text: "Tell us what you need led and in which city. We'll introduce the person we'd put forward." },
  },

  careers: {
    ...careers,
    hero: {
      ...careers.hero,
      lead: "We hire engineers, analysts and consultants in Delhi NCR and our other offices who like seeing their work used.",
      cards: at(careers.hero.cards, { 2: { tone: "glass", label: "Where we work", say: "Delhi NCR first,| with teams in Canada too.", href: "/about/locations" } }),
    },
    team: { ...careers.team, text: "One accountable lead on every engagement. A baseline before we start. Security from the first release. Straight answers, including to each other. In India, the team works from Kaushambi, Delhi NCR." },
  },

  solutions: {
    ...solutions,
    finder: { ...solutions.finder, intro: "Pick the one closest to your week. We'll show you where to start." },
    enquire: { title: "Not sure where you fit?", text: "Describe the problem in your own words. Our team in Delhi NCR will tell you who would take it on, or whether you need us at all." },
  },

  service: {
    ...service,
    controls: {
      ...service.controls,
      items: at(service.controls.items, {
        0: { title: "Data protection", text: "Encryption in transit and at rest, and no more personal data than the purpose needs, as the DPDP Act expects." },
        4: { title: "Compliance support", text: "Controls mapped to the DPDP Act, CERT-In directions and the rules of your regulator. Certification comes from an independent assessor." },
      }),
    },
  },

  industries: {
    ...industries,
    lead: "RBI for a lender, ABDM for a hospital, GIGW for a ministry. These are the six sectors we work in most. If yours isn't here, ask us, and we'll tell you honestly whether we're a good fit.",
    big: { text: "A bank, a hospital and a factory can use the same technology. They can't use it the same way.", more: "So we start with your regulator, your systems and your busiest day, and choose the tools second." },
  },
  industry: {
    ...industry,
    sensitive: { ...industry.sensitive, text: "A contained pilot lets your department check our people and security practice before citizens' data or anything critical is involved." },
  },

  work: {
    ...work,
    hero: { ...work.hero, lead: "Selected engagements, the organisations we've worked with, and demos you can try yourself. Ask our India team for a reference close to your sector." },
    enquire: { title: "Want to speak to a client?", text: "Tell us your sector and city, and what you'd like to check." },
  },

  insights: {
    ...insights,
    lead: "What it costs, how long it takes, what can go wrong and what to ask. {n} practical guides with worked examples and linked sources. Most amounts are in Canadian dollars, so use the method and put in your own rupees.",
    index: { ...insights.index, hint: "Search, for example invoices or ransomware" },
    enquire: { title: "Have a question about an Indian rule or cost?", text: "Tell us what you're trying to decide." },
  },

  lab: {
    ...lab,
    currency,
    library,
    agent: {
      ...lab.agent,
      intro: "Change the rules and see which supplier bills the agent posts and which it hands to a person.",
      demo: {
        limit: { start: 200000, max: 1000000, step: 25000 },
        invoices: [
          { id: "A-1041", supplier: "Sagar Stationers", amount: 48600, order: 48600, confidence: 98 },
          { id: "A-1042", supplier: "Konkan Freight Lines", amount: 186000, order: 186000, confidence: 94 },
          { id: "A-1043", supplier: "Neem Cloud Hosting", amount: 640000, order: 640000, confidence: 97 },
          { id: "A-1044", supplier: "Deodar Print Works", amount: 82500, order: 68000, confidence: 96 },
          { id: "A-1045", supplier: "Lakeview Housekeeping", amount: 54000, order: 54000, confidence: 83 },
          { id: "A-1046", supplier: "Orion Auto Components", amount: 175000, order: 175000, confidence: 99, bankChanged: true },
        ],
      },
    },
    impact: { ...lab.impact, intro: "Estimate in rupees what automating one process would change. Where staff time costs less, some processes don't justify it, and the calculator will tell you.", start: { volume: 1200, before: 12, exceptions: 30, review: 1, rate: 350, running: 25000 } },
    architectures: {
      ...lab.architectures,
      items: at(lab.architectures.items, {
        0: (x) => ({ ...x, boundary: "Your servers or a private cloud in India" }),
        1: (x) => ({ ...x, stages: at(x.stages, { 1: { title: "Read and check", items: ["Extract the fields and the GSTIN", "Compare with ERP and CRM"] } }) }),
      }),
    },
    enquire: { title: "See it with your own data", text: "Send us a few sample documents without personal data, in English or Hindi, and we'll show you what works and what doesn't." },
  },
};

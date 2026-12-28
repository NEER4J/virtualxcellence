import type { FeatureSpec } from "../../landing/types";
import { safeguardShots } from "../shots-company";

export const credentials = {
  crumbs: { about: "About", credentials: "Credentials" },
  hero: {
    title: "Check us out properly",
    lead: "The facts your procurement, legal and security teams will ask for, and how to get the rest.",
    entities: "Our legal entities",
    relationships: { label: "Client relationships", say: "Customer, partner or subcontract.| We say which." },
    access: { label: "Before anyone gets access", say: "Agree the rules| in writing." },
    questionnaire: { label: "Have a questionnaire?", say: "Send it.| We'll name the gaps too." },
  },
  button: "Request a due diligence pack",
  entities: { title: "Legal entities", intro: "The companies you may sign a contract with.", offices: "See our offices", head: ["Entity", "Country", "Location"] },
  size: { head: ["Team", "Number"], employees: "Employees", engineers: "Technical staff" },
  relationships: {
    title: "How we describe client relationships",
    intro: "Logos can mean different things, so these are the terms we use.",
    terms: [
      { title: "Customer", text: "The organization contracted with us directly." },
      { title: "Technology partner", text: "We work with their products or belong to their partner programme." },
      { title: "Subcontract", text: "We delivered part of the work through another supplier." },
    ],
    groups: { customer: "Customers", "technology-partner": "Technology partners", subcontract: "Delivered through another supplier" },
    ask: "Ask us about any organization shown on this site and we'll tell you which of these applies.",
  },
  certifications: { title: "Certifications", head: ["Certification", "Issued by", "Reference", "Valid until"] },
  request: {
    title: "What to request before you award work",
    intro: "These are the documents we'd expect a careful buyer to ask any supplier for, including us. Tick what you need and send it.",
    groups: [
      { title: "About the company", items: ["Corporate capability presentation", "Three recent client references", "Relevant financial and corporate documents", "Insurance and contract terms"] },
      { title: "About the work", items: ["Technical team profiles", "A live technical demonstration", "Sample project plan and status report", "Certifications, with numbers you can verify"] },
    ],
    /** The letter that is put together from the ticked documents. */
    letter: {
      to: "To: {email}",
      hello: "Hello,",
      ask: "We're reviewing suppliers. Please send us:",
      empty: "Tick at least one document",
      regards: "Kind regards,",
      sign: "Your name, your company",
      subject: "Due diligence request",
      open: "Open in your email",
    },
  },
  safeguards: {
    title: "Working in sensitive environments",
    intro: "If your systems are critical or sensitive, agree these points with us in writing before anyone gets access.",
    items: [
      { title: "Secure development", text: "Code review, dependency and secret scanning, separate environments, and evidence for each release.", visual: safeguardShots[0] },
      { title: "Intellectual property", text: "Who owns code, models, prompts and data, and what happens to them when the contract ends.", visual: safeguardShots[1] },
      { title: "Subcontractors", text: "No subcontractor without your written approval, and the same obligations passed on to them.", visual: safeguardShots[2] },
      { title: "Personnel suitability", text: "Named individuals, the background checks you require, and confidentiality agreements.", visual: safeguardShots[3] },
      { title: "Access", text: "Least privilege, time-limited accounts, and logs you can inspect.", visual: safeguardShots[4] },
      { title: "Operating location", text: "Where work is done, where data sits, and who can connect from outside.", visual: safeguardShots[5] },
    ] as FeatureSpec[],
  },
  reading: "Before you share personal data",
  enquire: { title: "Tell us what your process needs", text: "Send your supplier questionnaire or RFP requirements and we'll reply with what we can provide and any gaps." },
};

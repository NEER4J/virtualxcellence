import { ui as main, type Ui } from "../en/ui";

const { form, lab, footer } = main, { fields } = lab.impact;

/** Short texts for India. This reaches the browser, so it only holds what differs. */
export const ui: Ui = {
  ...main,
  clients: "Organisations we've worked with",
  enquire: "Tell us what you're trying to fix. We'll say whether we can help, who would lead it and what a sensible first step looks like. Our India team works from Delhi NCR.",
  reading: { ...main.reading, intro: "Practical guides with worked examples and linked sources. Most amounts in them are in Canadian dollars." },
  footer: { ...footer, heading: "Start with a conversation, or one small pilot", links: { ...footer.links, locations: "Delhi NCR and other offices" } },
  form: { ...form, organization: "Organisation" },
  lab: {
    ...lab,
    impact: { ...lab.impact, fields: { ...fields, rate: { ...fields.rate, unit: "₹ an hour" }, running: { ...fields.running, unit: "₹ a month" } } },
  },
  phones: {
    bank: { account: "Savings account", balance: "₹86,420", send: "Pay", add: "Add", cards: "Cards", rows: [["Shree Kirana", "UPI, today", "₹640"], ["Metro ride", "UPI, today", "₹40"], ["City Bakery", "UPI, yesterday", "₹180"], ["Salary", "Monday", "₹92,000"]], note: ["Was this you?", "₹48,000, new payee"] },
    shop: { item: "Wool coat", price: "₹6,999", sizes: ["S", "M", "L", "XL"], add: "Add to bag", note: ["Ready today", "MG Road, 4 left"] },
    jobs: { time: "12 minutes", place: "Plot 48, Sector 63, gate 3", go: "Navigate", note: ["2 of 6 delivered", "On time"] },
    approve: { item: "Laptop for Ananya Iyer", price: "₹74,500", budget: "Left in the budget", left: "₹3,60,000", yes: "Approve", question: "Ask a question", note: ["11 approved by rule", "All under ₹15,000"] },
    gov: { title: "Trade licence", state: "With an officer", steps: ["Received", "Documents checked", "Officer review", "Decision"], question: "Ask a question", note: ["Answer by 14 May", "By SMS and here"] },
    care: { name: "Dr. Kavita Rao", when: "Video visit, today at 10:20", join: "Join", note: ["Blood test", "Linked to your ABHA"] },
    learn: { title: "How cells take in water", about: "Class 11 Biology, 6 minutes", quiz: "Take the quiz", note: ["Captions on", "English and Hindi"] },
  },
};

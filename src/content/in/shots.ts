import { demoShots, safeguardShots, workShots } from "../en/shots-company";
import { industryShots } from "../en/shots-industries";
import { serviceShots } from "../en/shots-services";
import { deliverableShots, solutionShots } from "../en/shots-solutions";
import type { Shot } from "@/components/mock/shot-types";
import { at } from "./change";

/** `at`, for the pages of one group. A page that isn't listed keeps its pictures. */
const perPage = (all: Record<string, Shot[]>, changes: Record<string, Record<number, Shot>>): Record<string, Shot[]> => {
  const copy = { ...all };
  Object.keys(changes).forEach((page) => {
    if (!all[page]) throw new Error(`content/in: there are no pictures for "${page}" in the main English texts`);
    copy[page] = at(all[page], changes[page]);
  });
  return copy;
};

/** Pictures with Indian names, places and rupees. The number is the position on the page, counted from 0. Invented sample data. */
export const service = perPage(serviceShots, {
  "ai-automation": {
    0: { k: "chat", bg: "sky", q: "Where is my delivery?", a: "It left Bhiwandi at 07:40 and should reach you before noon.", src: "Carrier record, 08:14", tag: ["headphones", "Neha can take over"] },
    1: { k: "ask", bg: "desk", i: "alert", t: "Bank details have changed", s: "Konkan Freight, bill 1042", n: "₹1,86,000", yes: "Call supplier", no: "Reject" },
    2: { k: "trend", bg: "sage", dark: true, t: "Air coolers, next 8 weeks", n: "1,480", d: "a week", a: [30, 34, 32, 41, 48], b: [48, 60, 72, 64], x: ["Now", "Week 4", "Week 8"] },
    3: { k: "talk", bg: "brush", i: "pen", t: "Draft report", p: "Here's May in three lines, ready for your edits.", r: [["Closed", "1,204 tickets"], ["Cause", "Password resets"], ["Fix", "A self-service page"]], busy: "Priya is editing", ask: "Make it shorter", pills: ["Sources: 4"] },
  },
  "integration-and-professional-services": {
    0: { k: "apps", bg: "haze", t: "Zoho, in step with the rest", s: "Synced 2 seconds ago", n: ["Zoho CRM", "SAP", "Shopify", "Slack"] },
    4: { k: "track", bg: "mist", t: "Bill 1042", s: "Under a minute", r: [["Order approved", "Zoho CRM", "done"], ["E-invoice registered", "IRN and QR code back", "done"], ["Posted to the books", "GST split by itself", "done"], ["UPI link sent", "Waiting for payment", "now"]] },
  },
  development: {
    1: { k: "code", bg: "sand", t: "deploy.yml", l: ["region: mumbai", "replicas: 2 to 12", "+ grows for the sale", "+ shrinks at night"], ok: "Live in 3 minutes" },
    3: { k: "step", bg: "sage", t: "Request leave", at: 2, of: 3, q: "How many days?", v: "3 days", pick: ["1", "3 days", "A week"], go: "Send to Farhan" },
  },
  "cloud-infrastructure": {
    0: { k: "track", bg: "sky", t: "Moving to the cloud", s: "31 of 46", r: [["Web and mail", "Moved in March", "done"], ["CRM and files", "Moved in May", "done"], ["Stock system", "Sunday, 23:00", "now"], ["ERP", "After the GST filing", "next"]] },
    1: { k: "duo", bg: "clay", t: "Each system in the right place", a: ["27", "In a cloud region in India"], b: ["19", "Private or on site"], r: [["Saved each month", "₹6.2 lakh"]] },
    3: { k: "seal", bg: "lilac", i: "finger", say: "Checked just now", t: "Vikram can change servers", s: "For the next 8 hours, then it closes" },
  },
  cybersecurity: {
    1: { k: "duo", bg: "sand", t: "DPDP readiness", a: ["64%", "With evidence"], b: ["12", "Gaps to close"], r: [["First to fix", "Who can see KYC files"]] },
    4: { k: "track", bg: "stone", t: "Incident 0091", s: "11:04", r: [["Laptop cut off", "After 4 minutes", "done"], ["CERT-In told", "Within 6 hours", "done"], ["Who else needs to know?", "Kavita decides", "now"], ["Restore and test", "From last night", "next"]] },
  },
  consultation: {
    0: { k: "race", bg: "haze", t: "What to fund first", r: [["Fix the basics", 91, "91"], ["Dealer portal", 74, "78"], ["GST billing", 58, "64"], ["New website", 26, "32"]] },
  },
  "fractional-cto": {
    0: { k: "track", bg: "dune", t: "This year's plan", s: "3 goals", r: [["Steady platform", "April to June", "done"], ["Launch the app", "Now", "now"], ["Add Tamil and Hindi", "January to March", "next"]] },
    2: { k: "bill", bg: "desk", t: "Hosting contract", n: "₹42 lakh", s: "a year, down from ₹56 lakh", act: ["refresh", "Switch before 30 September"], r: [["Notice to leave", "30 days"], ["Effort", "6 weeks"]] },
    3: { k: "todo", bg: "clay", t: "Risks this month", r: [["Shared password gone", true], ["DPDP notice drafted", true], ["Backups restored once", false]] },
  },
  "fractional-cfo": {
    0: { k: "bars", bg: "sage", t: "Revenue this year", n: "₹18.6 crore", d: "+4%", r: [["Q1", 64], ["Q2", 70], ["Q3", 92], ["Q4", 84]], hi: 2 },
    1: { k: "sum", bg: "meadow", glass: "Cash position", t: "All accounts", s: "Updated 08:00", v: "₹2.4 crore", d: "+3.2%", a: [40, 44, 42, 50, 48, 58, 63], r: [["Coming in", "₹62 lakh"], ["Going out", "₹48 lakh"], ["Owed to MSMEs", "₹9.4 lakh"]] },
    3: { k: "todo", bg: "mist", t: "This month", r: [["TDS deposit, 7 July", true], ["GSTR-1, 11 July", true], ["GSTR-3B, 20 July", false]] },
    4: { k: "duo", bg: "city", t: "Entering a new state", a: ["₹64 lakh", "Open a branch"], b: ["₹18 lakh", "Find a distributor"], r: [["Breaks even", "Month 9"]] },
  },
  "business-transformation": {
    1: { k: "sum", bg: "stone", t: "Orders today", s: "Every channel", v: "2,520", d: "+7%", a: [30, 34, 33, 41, 46, 52], r: [["North", "880"], ["West", "720"], ["South", "540"]] },
  },
  "business-process-outsourcing": {
    0: { k: "chat", bg: "clay", q: "My parcel arrived damaged.", a: "I'm sorry, Rohit. A new one leaves today. No need to send the old one back.", src: "Asha, 3 minutes", by: "headphones" },
    1: { k: "sum", bg: "dawn", t: "Supplier bills, week 22", s: "Batch 14", v: "60 of 60", r: [["Read by itself", "57"], ["GSTIN checked by a person", "3"], ["Sent to accounts", "16:20"]] },
    2: { k: "slots", bg: "office", t: "Meera Nair said yes", s: "Nair Dental Care, first meeting", d: [["Tue", "3"], ["Wed", "4"], ["Thu", "5"], ["Fri", "6"]], on: 2, h: ["10:00", "11:30", "15:00"], at: 0, go: "Confirm Thursday, 10:00" },
  },
});

export const solution = perPage(solutionShots, {
  "ai-automation": {
    1: { k: "ask", bg: "dawn", i: "refresh", t: "Refund is above the limit", s: "Order 2291, unopened, 9 days old", n: "₹14,800", yes: "Approve", no: "Decline" },
    3: { k: "nest", bg: "racks", r: [["users", "Your staff", "Single sign-on"], ["brain", "Private model", "Servers in India"], ["database", "Your data", "Never leaves"]] },
    4: { k: "apps", bg: "sky", t: "Works with what you have", s: "9 systems, 3 errors in 12,040 calls", n: ["SAP", "Zoho CRM", "Freshdesk", "Slack"] },
    5: { k: "duo", bg: "lilac", t: "Release 3, before it goes live", a: ["240", "Test questions"], b: ["97%", "Correct"], r: [["Waiting for", "Kavita's signature"]] },
  },
  "digital-engineering-cloud": {
    1: { k: "track", bg: "sand", t: "Replacing the order system", s: "On track", r: [["Orders", "Live since May", "done"], ["Stock", "Running side by side", "now"], ["GST billing", "October", "next"], ["Old system off", "December", "next"]] },
    2: { k: "apps", bg: "haze", t: "One order, four systems", s: "Nobody types it twice", n: ["Shopify", "SAP", "Zoho CRM", "Power BI"] },
    3: { k: "bars", bg: "clay", t: "Monthly cloud bill", n: "₹11.5 lakh", d: "-38%", r: [["Feb", 98], ["Mar", 86], ["Apr", 74], ["May", 67], ["Jun", 61]], hi: 4 },
    5: { k: "sum", bg: "sage", t: "Checkout", s: "Last 30 days", v: "99.98%", d: "Healthy", r: [["Patches", "Applied"], ["Backups", "Restored"], ["On call", "Imran"]] },
  },
  "cybersecurity-resilience": {
    2: { k: "papers", bg: "sand", d: [["filecheck", "Evidence pack", "Ready for your auditor"], ["shield", "Risk register", ""], ["users", "Access review", ""]], r: [["Controls covered", "86 of 93"], ["Logs kept in India", "180 days"]] },
  },
  "advisory-managed-services": {
    1: { k: "sum", bg: "meadow", glass: "Finance", t: "Cash", s: "Closed on day 6", v: "₹2.4 crore", d: "+3 months", a: [44, 40, 47, 42, 40, 52, 60], r: [["Late customer bills", "6"], ["Lasts", "14 months"], ["If sales drop 10%", "11 months"]] },
    2: { k: "race", bg: "stone", t: "In this order", r: [["Clean up data", 88, "Now"], ["GST billing", 66, "May"], ["Dealer app", 42, "October"], ["AI for service", 24, "Later"]] },
  },
});

export const deliverable = perPage(deliverableShots, {
  "cybersecurity-resilience": {
    3: { k: "track", bg: "sage", t: "Incident plan", s: "", r: [["Alarm", "Who picks it up", "done"], ["Report", "CERT-In, within 6 hours", "now"], ["Restore", "Within 4 hours", "next"]] },
  },
});

export const industry = perPage(industryShots, {
  finance: {
    1: { k: "pay", bg: "dawn", who: ["leaf", "mint", "Neem Tree Studio", "accounts@neemtree.example"], box: ["Invoice 2208", "₹48,500", "Due 23 June"], pick: [["mobile", "UPI", "Paid in seconds"], ["bank", "NEFT", "Straight to the bank"]] },
    4: { k: "nest", bg: "haze", r: [["mobile", "App, web, branch", "New"], ["link", "UPI and open APIs", "New"], ["landmark", "Core banking", "Keeps running"]] },
  },
  retail: {
    0: { k: "note", bg: "shop", i: "bag", tone: "mint", t: "New order, ₹6,999", s: "Ananya Iyer, paid by UPI", more: ["truck", "sand", "Order 9123 is on its way", "10 minutes ago"] },
    1: { k: "sum", bg: "stone", t: "Wool coat, M", s: "Every channel agrees", v: "62 left", r: [["Warehouse", "36"], ["Web shop", "18"], ["MG Road", "8"]] },
    2: { k: "race", bg: "clay", t: "Picked for Maya", r: [["Ribbed scarf", 92, "₹899"], ["Leather gloves", 78, "₹1,499"], ["Merino cap", 60, "₹799"], ["Ankle boots", 48, "₹4,299"]] },
    4: { k: "form", bg: "sky", low: true, seg: ["UPI", "Card"], f: [["Mobile number", "98••• ••210"], ["UPI ID", "?name@bank", "mobile"]], go: "Pay ₹6,999" },
  },
  manufacturing: {
    3: { k: "track", bg: "warehouse", t: "Steel coil, order 2207", s: "Due Friday", r: [["Left Visakhapatnam", "Monday", "done"], ["Rail delay", "Two days", "done"], ["Second supplier booked", "Nagpur", "now"], ["On the line", "Friday, as planned", "next"]] },
    4: { k: "bars", bg: "sage", t: "Capacity this week", n: "91%", d: "no overtime", r: [["Mon", 84], ["Tue", 91], ["Wed", 96], ["Thu", 88], ["Fri", 90], ["Sat", 58]], hi: 2 },
  },
  government: {
    1: { k: "sum", bg: "hall", t: "Application 3307", s: "Read in 4 seconds", v: "1 unclear", r: [["Name", "Sunita Devi"], ["Activity", "Home bakery"], ["Signature", "Ask an officer"]] },
    3: { k: "versus", bg: "pine", c: ["Licences", "Tax", "Health"], hi: 0, r: [["Name, address", [1, 1, 0]], ["Property tax", [1, 1, 0]], ["Medical notes", [0, 0, 1]], ["Every look-up logged", [1, 1, 1]]] },
    4: { k: "nest", bg: "racks", r: [["globe", "Public site", "Empanelled cloud"], ["lock", "Protected", "Identity"], ["server", "Restricted", "On premises"]] },
  },
  healthcare: {
    1: { k: "slots", bg: "mist", t: "Video visit", s: "Dr. Kavita Rao", d: [["Mon", "12"], ["Tue", "13"], ["Wed", "14"], ["Thu", "15"]], on: 1, h: ["09:20", "10:20", "11:40"], at: 1, go: "Book Tuesday, 10:20" },
    2: { k: "trend", bg: "sage", t: "Dengue visits a week", n: "212", d: "peak in October", a: [28, 36, 48, 64], b: [64, 80, 92, 74], x: ["July", "September", "November"] },
    4: { k: "note", bg: "lilac", i: "lock", tone: "rose", t: "Billing was refused", s: "Clinical notes, 11:02", more: ["eye", "mint", "Dr. Rao opened the notes", "10:18, visit at 10:20"] },
  },
  education: {
    1: { k: "sum", bg: "sand", t: "Admissions", s: "April", v: "398 done", r: [["Forms read", "426"], ["Fees matched, UPI and bank", "398"], ["Call these parents", "14"]] },
    2: { k: "todo", bg: "lavender", t: "Lesson 14 works", r: [["With captions", true], ["Read aloud", true], ["Offline, on a phone", true], ["In Hindi", true]] },
  },
});

/** Safeguards on the Credentials page. */
export const safeguards = at(safeguardShots, {
  2: { k: "ask", bg: "hall", i: "users", t: "New subcontractor", s: "Hindi translation, Jaipur. No work starts without you.", yes: "Approve", no: "Refuse" },
  5: { k: "nest", bg: "haze", r: [["building", "Work", "Delhi NCR"], ["database", "Data", "India only"], ["lock", "Outside access", "Off"]] },
});

/** Selected engagements on the Work page. Example screens, not the clients' own data. */
export const work = at(workShots, {
  1: { k: "chat", bg: "warehouse", q: "Where is my delivery?", a: "It left Bhiwandi at 07:40 and should reach you before noon.", src: "Example, carrier record" },
});

/** The three demos in the Innovation Lab. The figures match its starting values. */
export const demos = at(demoShots, {
  1: { k: "ask", bg: "sage", i: "alert", t: "New bank details", s: "Orion Auto Components", n: "₹1,75,000", yes: "Call supplier", no: "Reject" },
  2: { k: "duo", bg: "clay", t: "One process, each month", a: ["₹84,000", "Today"], b: ["₹55,100", "After"] },
});

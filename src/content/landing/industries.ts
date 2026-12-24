import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec, Visual } from "./types";

export interface IndustryLanding {
  hero: HeroSpec;
  /** An example of one ordinary case, told in four steps. */
  story: { title: string; intro: string; steps: { title: string; text: string }[]; back: Backdrop };
  offerTitle: string;
  layout: "wide" | "even" | "stack" | "tabs";
  /** One picture per offer in industries.ts, in the same order. */
  visuals: Visual[];
  offerBack: Backdrop;
  aimsBack: Backdrop;
  enquireTitle: string;
  enquireBack: Backdrop;
}

const b = (src: string, focus?: string): Backdrop => ({ src, focus });

export const industryLandings: Record<string, IndustryLanding> = {
  finance: {
    hero: {
      look: "cover", back: b(media.finance.src, "50% 46%"),
      title: "Faster banking, with the controls written down",
      lead: "Digital banking, payments, fraud control and compliance reporting for banks and financial service providers.",
      cards: [
        { tone: "white", label: "Payments this minute", visual: { k: "rows", r: [["Grocery", "$84", "Cleared"], ["Fuel", "$61", "Cleared"], ["Overseas", "$2,900", "!Held"]] } },
        { tone: "glass", label: "Same customer, every channel", say: "Branch, app and phone| see one history." },
        { tone: "dark", label: "Report ready for the regulator", visual: { k: "flow", r: ["Data collected", "Totals reconciled", "!Officer signs"] } },
        { tone: "soft", label: "One part at a time", say: "The core keeps running| while we modernize." },
      ],
    },
    story: { title: "One suspicious payment, start to finish", intro: "An example of how the parts work together.", back: b(media.payment.src, "50% 50%"), steps: [
      { title: "The card is tapped", text: "Amount, place and device are compared with the customer's usual pattern." },
      { title: "The model scores it", text: "A low score clears at once. This one is unusual." },
      { title: "The customer confirms", text: "The app asks a simple yes or no before any money moves." },
      { title: "The record is kept", text: "The reason, the answer and the time are stored for audit." },
    ] },
    offerTitle: "Built for regulated work", layout: "wide", offerBack: b(media.payment.src),
    visuals: [
      { k: "phone", t: "Accounts", r: ["Everyday  $3,204", "Savings  $18,900", "Card  -$412"], b: "Send money" },
      { k: "flow", r: ["Card checked", "Payment routed", "Settled", "Receipt sent"] },
      { k: "gauge", v: 22, n: "22 / 100", t: "Risk score, cleared below 40" },
      { k: "cols", t: "Products by age group", r: [["18", 34], ["30", 62], ["45", 80], ["60", 48]], hi: 2 },
      { k: "layers", r: ["Mobile and web", "Open APIs", "Core banking"] },
    ],
    aimsBack: b(media.tower.src), enquireTitle: "Which service would you improve first?", enquireBack: b(media.finance.src, "50% 46%"),
  },
  retail: {
    hero: {
      look: "cover", back: b(media.retail.src, "50% 22%"),
      title: "The right stock, in the right store, at the right price",
      lead: "Commerce platforms, inventory, demand forecasting and customer service across stores and online.",
      cards: [
        { tone: "white", label: "Next week's demand", visual: { k: "cols", r: [["Mon", 42], ["Wed", 50], ["Fri", 74], ["Sat", 92]], hi: 3 } },
        { tone: "dark", label: "Orange coat, size M", visual: { k: "rows", r: [["Toronto", "4", "In stock"], ["Calgary", "0", "!Reorder"], ["Online", "18", "In stock"]] } },
        { tone: "glass", label: "One price, one stock count", say: "Store, website| and marketplace agree." },
        { tone: "soft", label: "Cost savings, company-reported", big: "35%", href: "/work#case-studies" },
      ],
    },
    story: { title: "One coat, from forecast to front door", intro: "An example of how the parts work together.", back: { ...clips.warehouse, focus: "50% 30%" }, steps: [
      { title: "Demand is forecast", text: "Last year's sales, the weather and the promotion plan point to a busy weekend." },
      { title: "Stock moves early", text: "Calgary is short, so forty coats leave the warehouse on Tuesday." },
      { title: "A customer orders online", text: "The site shows the nearest store with her size in stock." },
      { title: "She returns it in store", text: "The stock count, refund and history update together." },
    ] },
    offerTitle: "What we build for retailers", layout: "even", offerBack: b(media.retail.src),
    visuals: [
      { k: "phone", t: "Autumn coats", r: ["Wool coat  $189", "Rain shell  $120", "Parka  $240"], b: "Add to bag" },
      { k: "hub", c: "One stock count", n: ["Shopify", "WooCommerce", "SAP", "Stripe"] },
      { k: "rows", t: "Shown to Maya", r: [["Scarf", "Bought the coat", "First"], ["Gloves", "Same colour", "Second"]] },
      { k: "line", t: "Page load, seconds", a: [82, 70, 52, 40, 28, 22], l: ["Mobile shop"] },
      { k: "gauge", v: 12, n: "12", t: "Fraud risk out of 100: approved" },
    ],
    aimsBack: b(media.payment.src, "50% 50%"), enquireTitle: "Where does stock let you down?", enquireBack: b(media.retail.src, "50% 22%"),
  },
  manufacturing: {
    hero: {
      look: "cover", back: { ...clips.robots, focus: "50% 40%" },
      title: "Hear about the fault before the line stops",
      lead: "Predictive maintenance, quality control, connected equipment and supply chain systems.",
      cards: [
        { tone: "dark", label: "Press 4, bearing temperature", visual: { k: "line", a: [34, 36, 35, 40, 46], b: [46, 58, 74], l: ["Now", "Next week"] } },
        { tone: "white", label: "Line 2, this shift", visual: { k: "rows", r: [["Robot arm", "", "Running"], ["Conveyor", "", "Running"], ["Press 4", "", "!Service Friday"]] } },
        { tone: "glass", label: "Works with older machines", say: "Add a sensor| before you buy a new press." },
        { tone: "soft", label: "First, we check", say: "Is there enough| failure history?" },
      ],
    },
    story: { title: "One bearing, caught a week early", intro: "An example of how the parts work together.", back: b(media.factory.src, "50% 34%"), steps: [
      { title: "The sensor notices", text: "Temperature on press 4 rises a little each shift." },
      { title: "The model compares", text: "The pattern matches earlier bearing failures." },
      { title: "The planner decides", text: "Friday has a two-hour gap, so the repair goes there." },
      { title: "The part is waiting", text: "Stock is checked and the bearing is ordered the same day." },
    ] },
    offerTitle: "From the machine to the plan", layout: "tabs", offerBack: { ...clips.robots, focus: "50% 40%" },
    visuals: [
      { k: "rows", t: "Line 2", r: [["Robot arm", "61 °C", "Normal"], ["Press 4", "78 °C", "!Rising"], ["Oven", "204 °C", "Normal"]] },
      { k: "line", t: "Press 4, vibration", a: [30, 32, 31, 38, 47], b: [47, 60, 78], l: ["Measured", "Expected"] },
      { k: "matrix", c: ["Edge", "Weld", "Paint"], r: [["Part 118", [1, 1, 1]], ["Part 119", [1, 0, 1]], ["Part 120", [1, 1, 1]]] },
      { k: "feed", r: [["Mon", "Steel leaves the supplier"], ["Wed", "!Port delay, two days"], ["Wed", "Second supplier booked"], ["Fri", "Line stays on plan"]] },
      { k: "gantt", t: "This week", c: ["Mon", "Tue", "Wed", "Thu", "Fri"], r: [["Order 88", 0, 2], ["Order 91", 1, 3], ["Service", 4, 1]] },
    ],
    aimsBack: b(media.factory.src, "50% 34%"), enquireTitle: "Which machine worries you most?", enquireBack: b(media.factory.src, "50% 34%"),
  },
  government: {
    hero: {
      look: "sky", back: b(media.columns.src, "50% 60%"),
      title: "Public services that work the first time",
      lead: "Online public services, faster document handling and hosting that meets national rules.",
      cards: [
        { tone: "white", label: "Permit application 3307", visual: { k: "flow", r: ["Form received", "Documents checked", "!Officer decides"] } },
        { tone: "dark", label: "Data stays in the country", say: "On your premises| or an approved cloud." },
        { tone: "glass", label: "Works for everyone", say: "More than one language.| Accessible on any phone." },
        { tone: "white", label: "First step", say: "A small pilot| with non-sensitive data." },
      ],
    },
    story: { title: "One permit, without the queue", intro: "An example of how the parts work together.", back: b(media.support.src, "50% 40%"), steps: [
      { title: "Applied for on a phone", text: "Details the department already holds are filled in." },
      { title: "Documents are read", text: "Names and dates are checked. One scan is unclear." },
      { title: "An officer looks", text: "Only the unclear case reaches a desk." },
      { title: "The answer arrives", text: "The applicant sees the decision and the reason for it." },
    ] },
    offerTitle: "Where we can help", layout: "wide", offerBack: b(media.columns.src),
    visuals: [
      { k: "phone", t: "My services", r: ["Renew a permit", "Book an appointment", "Check a status"], b: "Continue" },
      { k: "doc", t: "Application 3307", f: [["Name", "A. Rahman"], ["Date", "12 May"], ["Signature", "Unclear"]] },
      { k: "chat", m: ["?Which form for a home business?", "Form B-12. It replaced B-9 in March."], s: "Licensing guide, section 4" },
      { k: "hub", c: "Shared record", n: ["Tax", "Permits", "Transport", "Health"] },
      { k: "layers", r: ["Public website", "Protected services", "In-country hosting"] },
      { k: "rows", t: "Handover", r: [["Run the service", "", "Trained"], ["Fix a fault", "", "Trained"], ["Add a form", "", "!Next week"]] },
    ],
    aimsBack: b(media.columns.src, "50% 60%"), enquireTitle: "Which service gets the most complaints?", enquireBack: b(media.columns.src, "50% 60%"),
  },
  healthcare: {
    hero: {
      look: "bright", back: b(media.healthcare.src, "50% 44%"),
      title: "Less paperwork, more time with patients",
      lead: "Patient systems, telemedicine, scheduling and secure data handling for healthcare providers.",
      cards: [
        { tone: "white", label: "This morning's clinic", visual: { k: "rows", r: [["09:00", "Follow-up", "Arrived"], ["09:20", "Video visit", "Ready"], ["09:40", "New patient", "!No records"]] } },
        { tone: "dark", label: "Clinical decisions", say: "Made by clinicians,| not by software." },
        { tone: "white", label: "Who opened the record", visual: { k: "matrix", c: ["Notes", "Labs", "Bills"], r: [["Nurse", [1, 1, 0]], ["Billing", [0, 0, 1]]] } },
        { tone: "dark", label: "Connected to your EHR", say: "Through interfaces| your vendor supports." },
      ],
    },
    story: { title: "One follow-up visit, without the waiting room", intro: "An example of how the parts work together.", back: { ...clips.clinic, focus: "50% 30%" }, steps: [
      { title: "The patient books", text: "They choose a time on their phone and pick a video visit." },
      { title: "The record is ready", text: "Notes and lab results open together for the clinician." },
      { title: "They talk", text: "The visit is secure, and the clinician writes the plan." },
      { title: "The plan is followed", text: "The prescription, reminder and bill go out without re-typing." },
    ] },
    offerTitle: "Systems that support care", layout: "stack", offerBack: { ...clips.clinic },
    visuals: [
      { k: "rows", t: "For review by a clinician", r: [["Scan 2204", "", "!Look first"], ["Scan 2205", "", "Routine"], ["Scan 2206", "", "Routine"]] },
      { k: "phone", t: "My care", r: ["Tuesday, 10:20", "Repeat prescription", "Lab results"], b: "Join video visit" },
      { k: "line", t: "Flu visits per week", a: [28, 34, 46, 60], b: [60, 78, 88, 70], l: ["Seen", "Expected"] },
      { k: "chat", m: ["Good morning. How is the knee?", "?Better. I can use the stairs.", "Good. Let's lower the dose."], s: "Video visit, 10:20" },
      { k: "feed", r: [["10:18", "Dr. Osei opened the record"], ["10:41", "Prescription added"], ["11:02", "!Access from billing refused"]] },
    ],
    aimsBack: { ...clips.clinic, focus: "50% 30%" }, enquireTitle: "Where does paperwork slow care down?", enquireBack: b(media.healthcare.src, "50% 44%"),
  },
  education: {
    hero: {
      look: "cover", back: { ...clips.classroom, focus: "50% 30%" },
      title: "Learning tools people can use without training",
      lead: "Learning platforms, virtual classrooms and administration systems for schools, universities and training providers.",
      cards: [
        { tone: "white", label: "Biology 11, week 6", visual: { k: "bars", r: [["Reading", 82, "82%"], ["Quiz", 64, "64%"]] } },
        { tone: "glass", label: "In class or at home", say: "The same lesson,| wherever they are." },
        { tone: "dark", label: "Who needs help this week", visual: { k: "rows", r: [["Noor", "", "On track"], ["Liam", "", "!Two missed"], ["Ava", "", "On track"]] } },
        { tone: "soft", label: "Student data", say: "Seen only| by those who teach them." },
      ],
    },
    story: { title: "One missed lesson, caught up by Friday", intro: "An example of how the parts work together.", back: b(media.education.src, "50% 40%"), steps: [
      { title: "A student is absent", text: "The lesson, slides and recording are in their course page." },
      { title: "The teacher sees it", text: "A short list shows who missed what." },
      { title: "Help is offered", text: "The student gets a five-minute recap and a practice quiz." },
      { title: "Records stay right", text: "Attendance and marks update once, everywhere." },
    ] },
    offerTitle: "For the classroom and the office", layout: "even", offerBack: b(media.education.src),
    visuals: [
      { k: "phone", t: "My courses", r: ["Biology, 82%", "Algebra, 64%", "History, new"], b: "Continue lesson" },
      { k: "rows", t: "Enrolment", r: [["Forms", "412", "Read"], ["Fees", "398", "Matched"], ["Missing", "14", "!Contact"]] },
      { k: "bars", t: "Lesson formats used", r: [["Video", 70, "70%"], ["Text and audio", 55, "55%"], ["Captions on", 88, "88%"]] },
      { k: "cols", t: "Class results", r: [["D", 18], ["C", 46], ["B", 82], ["A", 54]], hi: 2 },
      { k: "board", c: [["Draft", ["Unit 7"]], ["Review", ["!Unit 6"]], ["Live", ["Unit 4", "Unit 5"]]] },
    ],
    aimsBack: b(media.education.src, "50% 40%"), enquireTitle: "What would help your teachers most?", enquireBack: { ...clips.classroom, focus: "50% 30%" },
  },
};

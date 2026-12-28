import { clips, media } from "@/content/media";
import type { Backdrop, HeroSpec } from "../landing/types";

export interface IndustryLanding {
  hero: HeroSpec;
  /** An example of one ordinary case, told in four steps. */
  story: { title: string; intro: string; steps: { title: string; text: string }[] };
  offerTitle: string;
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
    story: { title: "One suspicious payment, start to finish", intro: "An example of how the parts work together.", steps: [
      { title: "The card is tapped", text: "Amount, place and device are compared with the customer's usual pattern." },
      { title: "The model scores it", text: "A low score clears at once. This one is unusual." },
      { title: "The customer confirms", text: "The app asks a simple yes or no before any money moves." },
      { title: "The record is kept", text: "The reason, the answer and the time are stored for audit." },
    ] },
    offerTitle: "Built for regulated work",
    enquireTitle: "Which service would you improve first?", enquireBack: b(media.finance.src, "50% 46%"),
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
    story: { title: "One coat, from forecast to front door", intro: "An example of how the parts work together.", steps: [
      { title: "Demand is forecast", text: "Last year's sales, the weather and the promotion plan point to a busy weekend." },
      { title: "Stock moves early", text: "Calgary is short, so forty coats leave the warehouse on Tuesday." },
      { title: "A customer orders online", text: "The site shows the nearest store with her size in stock." },
      { title: "She returns it in store", text: "The stock count, refund and history update together." },
    ] },
    offerTitle: "What we build for retailers",
    enquireTitle: "Where does stock let you down?", enquireBack: b(media.retail.src, "50% 22%"),
  },
  manufacturing: {
    hero: {
      look: "cover", back: { ...clips.robots, focus: "50% 40%" },
      title: "Hear about the fault before the line stops",
      lead: "Predictive maintenance, quality control, connected equipment and supply chain systems.",
      cards: [
        { tone: "dark", label: "Press 4, bearing temperature", visual: { k: "trend", a: [34, 36, 35, 40, 46], b: [46, 58, 74], l: ["Now", "Next week"] } },
        { tone: "white", label: "Line 2, this shift", visual: { k: "rows", r: [["Robot arm", "", "Running"], ["Conveyor", "", "Running"], ["Press 4", "", "!Service Friday"]] } },
        { tone: "glass", label: "Works with older machines", say: "Add a sensor| before you buy a new press." },
        { tone: "soft", label: "First, we check", say: "Is there enough| failure history?" },
      ],
    },
    story: { title: "One bearing, caught a week early", intro: "An example of how the parts work together.", steps: [
      { title: "The sensor notices", text: "Temperature on press 4 rises a little each shift." },
      { title: "The model compares", text: "The pattern matches earlier bearing failures." },
      { title: "The planner decides", text: "Friday has a two-hour gap, so the repair goes there." },
      { title: "The part is waiting", text: "Stock is checked and the bearing is ordered the same day." },
    ] },
    offerTitle: "From the machine to the plan",
    enquireTitle: "Which machine worries you most?", enquireBack: b(media.factory.src, "50% 34%"),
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
    story: { title: "One permit, without the queue", intro: "An example of how the parts work together.", steps: [
      { title: "Applied for on a phone", text: "Details the department already holds are filled in." },
      { title: "Documents are read", text: "Names and dates are checked. One scan is unclear." },
      { title: "An officer looks", text: "Only the unclear case reaches a desk." },
      { title: "The answer arrives", text: "The applicant sees the decision and the reason for it." },
    ] },
    offerTitle: "Where we can help",
    enquireTitle: "Which service gets the most complaints?", enquireBack: b(media.columns.src, "50% 60%"),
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
    story: { title: "One follow-up visit, without the waiting room", intro: "An example of how the parts work together.", steps: [
      { title: "The patient books", text: "They choose a time on their phone and pick a video visit." },
      { title: "The record is ready", text: "Notes and lab results open together for the clinician." },
      { title: "They talk", text: "The visit is secure, and the clinician writes the plan." },
      { title: "The plan is followed", text: "The prescription, reminder and bill go out without re-typing." },
    ] },
    offerTitle: "Systems that support care",
    enquireTitle: "Where does paperwork slow care down?", enquireBack: b(media.healthcare.src, "50% 44%"),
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
    story: { title: "One missed lesson, caught up by Friday", intro: "An example of how the parts work together.", steps: [
      { title: "A student is absent", text: "The lesson, slides and recording are in their course page." },
      { title: "The teacher sees it", text: "A short list shows who missed what." },
      { title: "Help is offered", text: "The student gets a five-minute recap and a practice quiz." },
      { title: "Records stay right", text: "Attendance and marks update once, everywhere." },
    ] },
    offerTitle: "For the classroom and the office",
    enquireTitle: "What would help your teachers most?", enquireBack: { ...clips.classroom, focus: "50% 30%" },
  },
};

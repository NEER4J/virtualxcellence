import type { Shot } from "@/components/mock/shot-types";

/** One small mockup per offer in industries.ts, in the same order. Invented sample data. */
export const industryShots: Record<string, Shot[]> = {
  finance: [
    { k: "phone", bg: "grass", v: "bank" },
    { k: "pay", bg: "dawn", who: ["leaf", "mint", "Northwind Studio", "accounts@northwind.example"], box: ["Invoice 2208", "$4,200.00", "Due 23 June"], pick: [["card", "Card", "Paid in seconds"], ["bank", "Bank transfer", "One to two days"]] },
    { k: "meter", bg: "bank", t: "Risk score", n: 22, of: "of 100", say: "Below 40, the payment clears.", ends: ["Clear", "Ask a person"] },
    { k: "bars", bg: "lilac", t: "Products per customer", n: "2.4", d: "+0.3", r: [["18", 34], ["25", 56], ["35", 78], ["45", 96], ["55", 82]], hi: 3 },
    { k: "nest", bg: "haze", r: [["mobile", "App, web, branch", "New"], ["link", "Open APIs", "New"], ["landmark", "Core banking", "Keeps running"]] },
  ],
  retail: [
    { k: "note", bg: "shop", i: "bag", tone: "mint", t: "New order, $234.00", s: "Ana Ruiz, just now", more: ["truck", "sand", "Order 9123 is on its way", "10 minutes ago"] },
    { k: "sum", bg: "stone", t: "Wool coat, M", s: "Every channel agrees", v: "62 left", r: [["Depot", "36"], ["Web shop", "18"], ["Queen Street", "8"]] },
    { k: "race", bg: "clay", t: "Picked for Maya", r: [["Ribbed scarf", 92, "$45"], ["Leather gloves", 78, "$60"], ["Merino hat", 60, "$38"], ["Ankle boots", 48, "$140"]] },
    { k: "phone", bg: "dune", v: "shop" },
    { k: "form", bg: "sky", low: true, seg: ["Card", "Wallet"], f: [["Email address", "?maya@mail.com"], ["Card details", "?Card number", "card"]], go: "Pay $234.00" },
  ],
  manufacturing: [
    { k: "sum", bg: "plant", glass: "Line 2", t: "Press 4", s: "Reading every second", v: "78 °C", d: "Rising", hot: true, a: [38, 40, 41, 46, 54, 66], r: [["Robot arm 7", "61 °C"], ["Oven 2", "204 °C"], ["Conveyor", "1.2 m/s"]] },
    { k: "trend", bg: "sand", dark: true, t: "Bearing, press 4", n: "6 days", d: "until it fails", a: [26, 28, 31, 38, 47], b: [47, 61, 76], x: ["Last week", "Today", "In 6 days"] },
    { k: "ask", bg: "mist", i: "scan", t: "Weld gap: 0.4 mm", s: "Part 119, station 3", yes: "Rework it", no: "Let it pass" },
    { k: "track", bg: "warehouse", t: "Steel coil, order 2207", s: "Due Friday", r: [["Left Rotterdam", "Monday", "done"], ["Port delay", "Two days", "done"], ["Second supplier booked", "Hamilton", "now"], ["On the line", "Friday, as planned", "next"]] },
    { k: "bars", bg: "sage", t: "Capacity this week", n: "91%", d: "no overtime", r: [["Mon", 84], ["Tue", 91], ["Wed", 96], ["Thu", 88], ["Fri", 62]], hi: 2 },
  ],
  government: [
    { k: "phone", bg: "hill", v: "gov" },
    { k: "sum", bg: "hall", t: "Application 3307", s: "Read in 4 seconds", v: "1 unclear", r: [["Name", "A. Rahman"], ["Activity", "Home bakery"], ["Signature", "Ask an officer"]] },
    { k: "chat", bg: "dawn", q: "Which form is for a home business?", a: "Form B-12. It replaced B-9 in March.", src: "Licensing guide, section 4" },
    { k: "versus", bg: "pine", c: ["Permits", "Tax", "Health"], hi: 0, r: [["Name, address", [1, 1, 0]], ["Tax status", [1, 1, 0]], ["Medical notes", [0, 0, 1]], ["Every look-up logged", [1, 1, 1]]] },
    { k: "nest", bg: "racks", r: [["globe", "Public site", "Open data"], ["lock", "Protected", "Identity"], ["server", "Restricted", "On premises"]] },
    { k: "todo", bg: "sage", t: "Your team can now", r: [["Run the service", true], ["Fix a common fault", true], ["Restore a backup", true], ["Add a new form", false]] },
  ],
  healthcare: [
    { k: "race", bg: "clinic", t: "Look at these first", r: [["Chest, 2204", 94, "6 min"], ["Knee, 2205", 50, "18 min"], ["Wrist, 2206", 40, "22 min"]], tag: ["steth", "A clinician decides"] },
    { k: "slots", bg: "mist", t: "Video visit", s: "Dr. Lena Osei", d: [["Mon", "12"], ["Tue", "13"], ["Wed", "14"], ["Thu", "15"]], on: 1, h: ["09:20", "10:20", "11:40"], at: 1, go: "Book Tuesday, 10:20" },
    { k: "trend", bg: "sage", t: "Flu visits a week", n: "212", d: "peak in January", a: [28, 36, 48, 64], b: [64, 80, 92, 74], x: ["Oct", "Dec", "Feb"] },
    { k: "phone", bg: "sky", v: "care" },
    { k: "note", bg: "lilac", i: "lock", tone: "rose", t: "Billing was refused", s: "Clinical notes, 11:02", more: ["eye", "mint", "Dr. Osei opened the notes", "10:18, visit at 10:20"] },
  ],
  education: [
    { k: "phone", bg: "class", v: "learn" },
    { k: "sum", bg: "sand", t: "Enrolment", s: "September", v: "398 done", r: [["Forms read", "426"], ["Fees matched", "398"], ["Call these families", "14"]] },
    { k: "todo", bg: "lavender", t: "Lesson 14 works", r: [["With captions", true], ["Read aloud", true], ["Offline, on a phone", true], ["In French", true]] },
    { k: "bars", bg: "mist", t: "Unit 6 test", n: "74%", d: "+6%", r: [["50", 28], ["60", 58], ["70", 96], ["80", 60], ["90", 22]], hi: 2 },
    { k: "papers", bg: "sage", d: [["book", "Unit 6, cells", "Four teachers, one plan"], ["pen", "Unit 7, draft", ""], ["check", "Unit 5, live", ""]], r: [["Comments", "2"], ["Goes live", "Friday"]] },
  ],
};

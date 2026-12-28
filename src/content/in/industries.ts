import { industryLandings as mainLandings } from "../en/landing-industries";
import { industries as main, type Industry } from "../en/industries";
import { at, bySlug, entries } from "./change";

export const industries = bySlug<Industry>(main, {
  finance: (x) => ({
    lead: "Digital banking, UPI and card payments, lending, fraud control and regulatory reporting for banks, NBFCs, insurers and fintechs.",
    summary: "Digital banking, UPI, lending, fraud control and reports for RBI, SEBI or IRDAI.",
    overview: ["Banks, NBFCs, insurers and fintechs have to improve digital services while RBI, SEBI and IRDAI ask for more proof of security and control.", "We help modernise one part at a time, with controls documented as we go."],
    challenges: ["RBI, SEBI or IRDAI rules to meet, with evidence to show", "Fraud on UPI, cards and lending apps", "Core systems that are slow and risky to change", "Different answers in the branch, the app and the call centre", "Risk and compliance reports put together by hand"],
    aims: ["Evidence kept ready for an inspection", "Fraud stopped without blocking good customers", "New services added while the core keeps running", "One customer history on every channel"],
    offers: at(x.offers, {
      0: { title: "Digital banking", text: "Secure mobile and online banking, in the languages customers use.", items: ["Mobile banking for low-cost phones as well", "Online banking portals with advanced features"] },
      1: { title: "Payments", text: "UPI, cards, wallets and settlement.", items: ["UPI and payment gateway integration", "UPI, card and bank settlements matched every day"] },
      2: { title: "Risk and compliance", text: "Fraud detection and automated reporting.", items: ["Automated compliance monitoring and regulatory reports", "AI-powered fraud detection and prevention"] },
      4: { title: "Core banking", text: "Modernise and connect core systems.", items: ["Core banking system modernisation in stages", "Third-party API integration and management"] },
    }),
    tools: at(x.tools || [], {
      0: { title: "Banking Platforms", items: ["Core Banking Systems", "UPI", "Payment Gateways"] },
      3: { title: "Compliance & Security", items: ["PCI-DSS Compliance", "Multi-Factor Authentication"] },
    }),
    faq: [
      { question: "What do RBI's outsourcing rules mean for a contract with you?", answer: "Banks and NBFCs stay responsible for what they outsource. The agreement needs audit and inspection rights, incident reporting, rules for subcontractors and an exit plan. We expect these clauses and prepare the evidence for our part of the work." },
      { question: "Where is payment data stored?", answer: "In India. RBI requires payment system data to be stored only in India. If a payment is processed abroad, the data has to be deleted there and brought back within one business day or 24 hours, whichever is earlier. We plan hosting, backups and logs around that." },
      { question: "Can you build a lending app that follows RBI's rules?", answer: "We design for RBI's digital lending directions: a Key Fact Statement before the loan, a cooling-off period, consent for the data that is collected, and storage in India. Your compliance team approves the final flow." },
      { question: "What applies to brokers and insurers?", answer: "Brokers, mutual funds and other SEBI-regulated firms follow the Cybersecurity and Cyber Resilience Framework. Insurers follow IRDAI's information and cyber security guidelines, revised in 2026. We map the controls to the one that covers you." },
      { question: "Can you work with our core banking system?", answer: "Yes, through the interfaces your core banking vendor supports. We confirm what they allow before we quote." },
      { question: "How do you handle card data?", answer: "We design so that card data stays out of your systems wherever possible, which reduces what PCI DSS applies to. We then document the controls for your assessor." },
    ],
  }),
  retail: (x) => ({
    lead: "Online stores, UPI checkout, one view of stock, GST billing and demand forecasts for retailers and brands across India.",
    summary: "Online stores, UPI checkout, stock across shops, GST billing and forecasts.",
    overview: ["Retailers have to keep stock, prices and service the same in shops, on their own site and on marketplaces, and be ready for the festival weeks.", "We connect those channels and use the data to plan better."],
    challenges: ["Shops, website and marketplaces show different stock", "Festival demand that is hard to plan for", "The same message for every customer", "UPI, card and cash on delivery to match every day", "Bills, e-invoices and e-way bills made in separate systems"],
    aims: ["One stock count for every channel", "The right goods in the right city before the rush", "Offers that fit what a customer actually buys", "Every rupee matched to an order the same day"],
    offers: at(x.offers, {
      0: { title: "E-commerce", text: "Your own online store, connected to the marketplaces you sell on.", items: ["Custom e-commerce website development", "Multi-vendor marketplace solutions"] },
      4: { title: "Payments and billing", text: "UPI, cards and cash on delivery, with GST bills that match.", items: ["UPI and payment gateway integration", "Refunds, returns and cash on delivery matched to orders", "Fraud checks at checkout"] },
    }),
    tools: at(x.tools || [], { 3: { title: "Payment & Security", items: ["UPI", "Payment gateways", "PCI-DSS compliance"] } }),
    faq: [
      { question: "Can the billing create e-invoices and e-way bills?", answer: "Yes, from the same order. B2B sales need an e-invoice once your yearly turnover has passed ₹5 crore, and goods worth more than ₹50,000 generally need an e-way bill to move. Limits differ by state, so your tax adviser confirms which sales are covered." },
      { question: "What happens when a UPI payment fails halfway?", answer: "Every payment, refund and failed attempt is matched with the order and the bank settlement. The customer sees a clear status, and differences go to a person the same day." },
      { question: "Will the store hold up in Diwali week?", answer: "We test with the traffic you expect plus a margin, weeks before the sale. Capacity grows for the peak and shrinks afterwards, so you don't pay for it all year." },
      { question: "Do you work with our current online store?", answer: "Yes. We work with Shopify, Magento, WooCommerce and custom platforms." },
      { question: "What about customers' personal data?", answer: "Card details stay with the payment provider. Names, addresses and order history are encrypted, and consent for offers is recorded, which prepares you for the DPDP duties that start in May 2027 as the rules stand." },
    ],
  }),
  manufacturing: (x) => ({
    lead: "Predictive maintenance, quality control, connected machines and dispatch that agrees with the ERP, for plants of any age.",
    summary: "Predictive maintenance, quality control, older machines connected and supply chain.",
    overview: ["Manufacturers need less unplanned downtime, steadier quality and better use of the data their machines already produce, often across plants of very different ages.", "We connect new tools to existing machines and systems."],
    challenges: ["Older machines that report nothing", "Stops that nobody saw coming", "Defects found by the customer", "Suppliers and trucks that are hard to track", "The shop floor and the ERP show different figures"],
    aims: ["Readings from every important machine", "Repairs planned for a quiet shift", "Defects caught at the station where they start", "Early warning when a delivery slips"],
    offers: at(x.offers, {
      3: { title: "Supply chain", text: "See stock, suppliers and trucks end to end.", items: ["End-to-end supply chain visibility", "Dispatch linked to e-invoices and e-way bills", "Automated inventory optimisation"] },
    }),
    faq: [
      { question: "Our machines are old. Can they be connected?", answer: "Usually, yes. We add sensors or gateways to the machine you have before we recommend a new one, and start with the machine whose stop costs you most." },
      { question: "What if the internet at the plant is unreliable?", answer: "Readings are stored at the plant and sent when the line is back. Alerts for operators work on site, without the internet." },
      { question: "Can production data feed the ERP and GST billing?", answer: "Yes. Dispatch can create the e-invoice and the e-way bill from the same record, so quantities match on the floor, in the ERP and on the truck." },
      { question: "Do you do predictive maintenance?", answer: "Yes. It needs enough failure history to learn from, so we check your data first. If there isn't enough, a simple temperature or vibration limit is a good start." },
      { question: "How do you protect the plant network?", answer: "Machines sit in their own part of the network, away from office computers. Access from outside is opened only for named people and a limited time, and every session is logged." },
    ],
  }),
  government: (x) => ({
    lead: "Online public services in the languages people speak, faster document handling and hosting in India on infrastructure your rules allow.",
    summary: "Online services in several languages, document handling and hosting in India.",
    overview: ["Public services have to work for everyone, in more than one language, protect citizens' data and stand up to audit.", "We start with a contained pilot, so you can check our work before anything critical is involved."],
    challenges: ["Citizens give the same details to several departments", "Applications arrive on paper or as scans and are typed in by hand", "Data must stay in India, on approved infrastructure", "Services have to work in Hindi, English and regional languages, and for people with disabilities"],
    aims: ["Ask people once, and share the answer safely", "Read forms automatically, with officers on the unclear ones", "Host on a MeitY-empanelled cloud or your own servers", "One service that follows GIGW, in every language you need"],
    offers: at(x.offers, {
      0: { title: "Digital public services", text: "Applications, bookings and status updates that work on a phone and follow GIGW, the guidelines for Indian government websites and apps.", items: [] },
      1: { title: "Document processing", text: "Reading and routing forms in English, Hindi or a regional language, with unclear cases sent to an officer.", items: [] },
      4: { title: "Secure hosting", text: "On your own servers or on a MeitY-empanelled cloud, matched to your data classification.", items: [] },
    }),
    faq: [
      { question: "Can you host on a MeitY-empanelled cloud?", answer: "Yes. MeitY empanels the cloud provider, not us. We design and run the service on the empanelled provider you choose, or on your own servers." },
      { question: "Will the website follow GIGW?", answer: "We build to GIGW 3.0, which uses the accessibility standard WCAG 2.1 at level AA. The quality certificate itself comes from STQC after its own tests." },
      { question: "How can a department buy from you?", answer: "Through your own process: a tender, GeM or another route your rules allow. Send us the eligibility criteria, and we'll tell you which ones we meet and which we don't." },
      { question: "Which languages can the service use?", answer: "English, Hindi and the regional languages you need. Someone who reads the language checks every official text before it goes live." },
      { question: "What happens after a security incident?", answer: "We tell you at once. Incidents on CERT-In's list have to be reported within six hours of noticing them, so the contract names who reports and who covers at night." },
    ],
  }),
  healthcare: (x) => ({
    lead: "Patient apps, ABDM and ABHA integration, telemedicine, scheduling and secure records for hospitals, clinics and labs.",
    summary: "Patient apps, ABHA-linked records, telemedicine and secure data.",
    overview: ["Hospitals, clinics and labs have to protect patient data, connect systems that were never designed to work together and reduce time spent on paperwork.", "Clinical decisions stay with clinicians."],
    challenges: ["Queues for registration, reports and bills", "Consent and privacy duties under the DPDP Act", "Paper files and registers that are copied by hand", "Records that aren't linked to the patient's ABHA number", "Ransomware aimed at hospitals"],
    aims: ["Appointments, reports and UPI payment on a phone", "Consent recorded, and every record access logged", "One entry that serves the ward, the lab and billing", "Records shared through ABDM when the patient agrees"],
    offers: at(x.offers, {
      1: { title: "Patient access", text: "Appointments, prescriptions, reports and bills in one place.", items: ["Patient apps with sign-in by OTP and payment by UPI", "ABHA numbers created and checked at registration", "AI assistants for routine patient queries"] },
      3: { title: "Telemedicine", text: "Secure video visits and remote monitoring.", items: ["Video visits designed around the Telemedicine Practice Guidelines", "IoT-enabled wearable integration for chronic disease management"] },
      4: { title: "Security and compliance", text: "Hosting and controls for sensitive records.", items: ["Data encryption, access control and audit trails", "Hosting in India, with consent and logs designed for the DPDP Act"] },
    }),
    tools: at(x.tools || [], { 2: { title: "Health records", items: ["ABDM", "HL7", "FHIR standards"] } }),
    faq: [
      { question: "Can you connect our hospital system to ABDM?", answer: "Yes. The work goes through ABDM's test environment and its milestones: creating and checking ABHA numbers, sharing records, and fetching them with the patient's consent. Approval comes from ABDM after its own checks." },
      { question: "Does every patient need an ABHA number?", answer: "No, it's voluntary for the patient. Your system has to work just as well for someone without one, and we test that case too." },
      { question: "What does the DPDP Act mean for patient data?", answer: "Patients have to know what you collect and why, and a breach has to be reported to them and to the Data Protection Board. As the rules stand, these duties start in May 2027. We design access, logs and consent for them from the start." },
      { question: "Do you build telemedicine platforms?", answer: "Yes, around India's Telemedicine Practice Guidelines: doctor and patient know who they're talking to, records are kept, and prescriptions show the doctor's registration number." },
      { question: "Can you work with the HMIS we already have?", answer: "Yes, through the interfaces your vendor supports. We confirm what they allow before we quote." },
    ],
  }),
  education: (x) => ({
    lead: "Learning platforms, virtual classrooms, admissions and fees for schools, colleges, universities and coaching institutes, in more than one language.",
    summary: "Learning platforms, virtual classrooms, admissions and fee collection.",
    overview: ["Schools, colleges and coaching institutes have to teach in class and online, often in two or three languages, while administration grows.", "We build and connect the systems behind both."],
    challenges: ["Lessons that stall on a slow connection", "Student data and parents' consent under the DPDP Act", "Course material needed in more than one language", "Separate systems for admissions, fees, timetables and marks", "Falling behind is noticed only at the exam"],
    aims: ["Lessons that open offline, on a low-cost phone", "Consent recorded, and data seen only by those who need it", "The same lesson in English, Hindi or a regional language", "Attendance, fees and marks entered once"],
    offers: at(x.offers, {
      1: { title: "Student administration", text: "Admissions, fees and records without typing them twice.", items: ["Online admissions with fees paid by UPI or bank", "Attendance, marks and certificates in one record"] },
      2: { title: "Mobile and accessible learning", text: "Courses that work for every student, on any phone.", items: ["Lessons that open offline", "Captions, read-aloud and several languages"] },
    }),
    tools: at(x.tools || [], { 3: { title: "Security & Compliance", items: ["Role-based access", "Data encryption"] } }),
    faq: [
      { question: "Do parents have to give consent?", answer: "For students under 18, the DPDP Act asks for a parent's verifiable consent. Schools and colleges have a limited exemption for teaching and for students' safety. We build the consent step and its record, and your legal adviser confirms where the exemption applies." },
      { question: "Can the platform work with DIKSHA?", answer: "DIKSHA is the government's platform for school lessons in many Indian languages. Your courses can point students to its material. A closer connection depends on the interfaces DIKSHA offers, which we check before quoting." },
      { question: "What about online degree programmes?", answer: "UGC's regulations decide which institutions may offer online degrees and how the programmes are run. We build the platform around your approved programme and keep the records you may have to show." },
      { question: "Will it work on a weak connection?", answer: "Lessons can be downloaded over Wi-Fi and opened offline, and video drops in quality instead of stopping. We test on low-cost Android phones." },
      { question: "Can you connect it with our school management system?", answer: "Yes, through the interfaces your current system supports." },
    ],
  }),
});

export const industryLandings = entries(mainLandings, {
  finance: (x) => ({
    hero: {
      ...x.hero,
      lead: "Digital banking, UPI, lending, fraud control and regulatory reports for banks, NBFCs, insurers and fintechs, with evidence RBI, SEBI or IRDAI can inspect.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "Payments this minute", visual: { k: "rows", r: [["Kirana", "₹640", "Cleared"], ["Fuel", "₹2,100", "Cleared"], ["New payee", "₹48,000", "!Held"]] } },
      }),
    },
    story: { title: "One suspicious UPI payment, start to finish", intro: "An example of how the parts work together.", steps: [
      { title: "The PIN is entered", text: "Amount, payee, place and phone are compared with the customer's usual pattern." },
      { title: "The model scores it", text: "A low score clears at once. This one is ₹48,000 to a new payee." },
      { title: "The customer confirms", text: "The app asks a simple yes or no before any money moves." },
      { title: "The record is kept", text: "The reason, the answer and the time are stored in India for audit." },
    ] },
    offerTitle: "Built for regulated work",
  }),
  retail: (x) => ({
    hero: {
      ...x.hero,
      title: "The right stock, in the right city, before the rush",
      lead: "Online stores, UPI checkout, one view of stock and demand forecasts for retailers and brands that sell in shops, on their own site and on marketplaces.",
      cards: at(x.hero.cards, {
        1: { tone: "dark", label: "Orange coat, size M", visual: { k: "rows", r: [["Gurugram", "4", "In stock"], ["Jaipur", "0", "!Reorder"], ["Online", "18", "In stock"]] } },
      }),
    },
    story: { title: "One coat, from forecast to front door", intro: "An example of how the parts work together.", steps: [
      { title: "Demand is forecast", text: "Last year's sales, the cold wave and the wedding dates point to a busy weekend." },
      { title: "Stock moves early", text: "Jaipur is short, so forty coats leave the warehouse on Tuesday, with the e-way bill ready." },
      { title: "A customer orders online", text: "She pays by UPI. The site shows the nearest shop with her size." },
      { title: "She returns it in the shop", text: "The stock count, the refund and the credit note update together." },
    ] },
  }),
  manufacturing: (x) => ({
    hero: { ...x.hero, lead: "Predictive maintenance, quality control and connected equipment for plants with new lines and thirty-year-old presses, tied to the ERP you already run." },
    story: { title: "One bearing, caught a week early", intro: "An example of how the parts work together.", steps: [
      { title: "The sensor notices", text: "Temperature on press 4 rises a little each shift." },
      { title: "The model compares", text: "The pattern matches earlier bearing failures, not just the summer heat." },
      { title: "The planner decides", text: "The night shift on Friday has a two-hour gap, so the repair goes there." },
      { title: "The part is waiting", text: "Stock is checked, and the bearing is ordered from Nagpur the same day." },
    ] },
  }),
  government: (x) => ({
    hero: {
      ...x.hero,
      lead: "Online services in the languages people speak, faster document handling and hosting in India on your own servers or a MeitY-empanelled cloud.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "Trade licence 3307", visual: { k: "flow", r: ["Form received", "Documents checked", "!Officer decides"] } },
        1: { tone: "dark", label: "Data stays in India", say: "On your premises| or an empanelled cloud." },
        2: { tone: "glass", label: "Works for everyone", say: "Hindi, English and more.| Accessible on any phone." },
      }),
    },
    story: { title: "One trade licence, without the queue", intro: "An example of how the parts work together.", steps: [
      { title: "Applied for on a phone", text: "In Hindi. Details the department already holds are filled in." },
      { title: "Documents are read", text: "Names and dates are checked. One scan is unclear." },
      { title: "An officer looks", text: "Only the unclear case reaches a desk." },
      { title: "The answer arrives", text: "By SMS, with the decision and the reason for it." },
    ] },
  }),
  healthcare: (x) => ({
    hero: {
      ...x.hero,
      lead: "Patient apps, ABHA-linked records, telemedicine and scheduling for hospitals, clinics and labs, with patient data protected and kept in India.",
      cards: at(x.hero.cards, {
        3: { tone: "dark", label: "Connected to your HMIS", say: "And to ABDM,| when the patient agrees." },
      }),
    },
    story: { title: "One follow-up visit, without the waiting room", intro: "An example of how the parts work together.", steps: [
      { title: "The patient books", text: "They sign in with an OTP, choose a time and pick a video visit." },
      { title: "The record is ready", text: "Notes and lab results linked to the ABHA number open together for the doctor." },
      { title: "They talk", text: "The visit is secure, and the doctor writes the plan." },
      { title: "The plan is followed", text: "The prescription, the reminder and the UPI bill go out without re-typing." },
    ] },
  }),
  education: (x) => ({
    hero: {
      ...x.hero,
      lead: "Learning platforms, virtual classrooms, admissions and fees for schools, colleges and coaching institutes, on any phone and in more than one language.",
      cards: at(x.hero.cards, {
        0: { tone: "white", label: "Class 11 Biology, week 6", visual: { k: "bars", r: [["Reading", 82, "82%"], ["Quiz", 64, "64%"]] } },
        2: { tone: "dark", label: "Who needs help this week", visual: { k: "rows", r: [["Ananya", "", "On track"], ["Rohan", "", "!Two missed"], ["Fatima", "", "On track"]] } },
      }),
    },
    story: { title: "One missed lesson, caught up by Friday", intro: "An example of how the parts work together.", steps: [
      { title: "A student is absent", text: "The lesson, slides and recording are in the course page, ready to open offline." },
      { title: "The teacher sees it", text: "A short list shows who missed what." },
      { title: "Help is offered", text: "The student gets a five-minute recap in Hindi and a practice quiz." },
      { title: "Records stay right", text: "Attendance and marks update once, everywhere." },
    ] },
  }),
});

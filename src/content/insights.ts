export type InsightKind = "research" | "article" | "event";

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface Insight {
  slug: string;
  kind: InsightKind;
  title: string;
  summary: string;
  /** ISO date */
  published: string;
  /** Named author. Falls back to the company name when null. */
  author: string | null;
  minutes: number;
  body: Block[];
}

export const kindLabels: Record<InsightKind, string> = {
  research: "Research",
  article: "Articles",
  event: "Events",
};

export const insights: Insight[] = [
  {
    slug: "before-you-start-an-ai-pilot",
    kind: "article",
    title: "Five things to settle before you start an AI pilot",
    summary: "Most pilots that stall were unclear at the start. These five decisions take a week and save months.",
    published: "2026-12-24",
    author: null,
    minutes: 4,
    body: [
      { type: "p", text: "An AI pilot should answer one question: is this worth running for real? That only works if you know beforehand what a good answer looks like. Settle these five points before anyone writes code." },
      { type: "h", text: "1. One process, with one owner" },
      { type: "p", text: "Choose a process that happens often, follows a recognisable pattern and has a named owner who feels the pain. \"Improve customer service\" is too wide. \"Answer delivery-status emails\" is about right." },
      { type: "h", text: "2. A baseline" },
      { type: "p", text: "Record how the process performs today: volume, time per case, error rate and cost. Two to four weeks of real data is usually enough. Without a baseline, any improvement you report later is an opinion." },
      { type: "h", text: "3. The line where a person takes over" },
      { type: "p", text: "Decide which cases the system may complete alone, which need approval and which it must never touch. Write the rule in plain language. It becomes both a requirement and a control your auditors can test." },
      { type: "h", text: "4. Where the data may go" },
      { type: "p", text: "List the data the pilot needs, who may see it and which countries it may be processed in. This often decides the architecture, including whether a hosted model is allowed at all." },
      { type: "h", text: "5. The result that would make you stop" },
      { type: "p", text: "Agree a threshold for going ahead and another for stopping. A pilot that can't fail can't teach you anything, and a clean stop is a good use of a small budget." },
      { type: "table", head: ["Decision", "Who makes it", "What it looks like"], rows: [
        ["Process and owner", "Business sponsor", "One sentence and one name"],
        ["Baseline", "Process owner", "Volume, time, errors, cost"],
        ["Hand-over rule", "Process owner and risk", "Automatic, approve, or never"],
        ["Data boundary", "Security and legal", "Data list and permitted locations"],
        ["Go and stop thresholds", "Business sponsor", "Two numbers and a date"],
      ] },
    ],
  },
  {
    slug: "how-retrieval-augmented-generation-fails",
    kind: "research",
    title: "Where retrieval-augmented generation goes wrong",
    summary: "RAG gives a language model your documents to work from. When its answers are poor, the cause is often the search step.",
    published: "2026-12-24",
    author: null,
    minutes: 5,
    body: [
      { type: "p", text: "Retrieval-augmented generation, or RAG, has two steps. First a search finds passages in your documents that relate to the question. Then a language model writes an answer using those passages. If the search returns the wrong passages, a better model won't rescue the answer." },
      { type: "h", text: "Four failures to test for" },
      { type: "ul", items: [
        "The right passage exists but isn't found, because the question uses different words from the document.",
        "An out-of-date version is found, because old and new policies sit side by side.",
        "The user isn't allowed to see the passage, but the system shows it anyway.",
        "Nothing relevant exists, and the system answers instead of saying so.",
      ] },
      { type: "h", text: "What to measure" },
      { type: "p", text: "Test the two steps separately. For search, collect real questions and mark the passage that answers each one, then count how often it appears in the top results. For the answer, check whether each statement is supported by a cited passage." },
      { type: "table", head: ["Failure", "Test", "Usual fix"], rows: [
        ["Passage not found", "Known question and passage pairs", "Combine keyword and semantic search, improve how documents are split"],
        ["Old version found", "Questions where the policy changed", "Version and expiry data on every document"],
        ["Access rule ignored", "Same question asked by different roles", "Filter by permission before searching, not after"],
        ["Answer invented", "Questions with no answer in the documents", "Minimum relevance score and an explicit \"not found\" reply"],
      ] },
      { type: "h", text: "Try it" },
      { type: "p", text: "The knowledge search in our Innovation Lab runs the retrieval step on a small sample policy library. Switch roles and ask the same question to see permission filtering, or ask about something the library doesn't cover to see it decline." },
    ],
  },
  {
    slug: "saudi-data-questions-for-suppliers",
    kind: "article",
    title: "Saudi data rules: what to ask a technology supplier",
    summary: "A practical list of questions on PDPL, NCA controls and data location to raise before you sign.",
    published: "2026-12-24",
    author: null,
    minutes: 4,
    body: [
      { type: "p", text: "Buyers in Saudi Arabia usually need to consider two sets of rules when they choose a technology supplier. The Personal Data Protection Law (PDPL), overseen by the Saudi Data and AI Authority (SDAIA), covers personal data. The National Cybersecurity Authority (NCA) publishes cybersecurity controls that apply to government entities and to operators of critical national infrastructure." },
      { type: "p", text: "Which rules apply depends on your organization and your data. Your own legal and security teams should confirm that. These questions help you test whether a supplier is ready to work within the answer." },
      { type: "h", text: "Data location and transfer" },
      { type: "ul", items: ["Where will our data be stored, processed and backed up?", "Who can access it from outside the Kingdom, including support staff?", "Which subcontractors or cloud services will handle it?"] },
      { type: "h", text: "Personal data" },
      { type: "ul", items: ["What personal data does the system need, and what can be left out?", "How do we answer a request to access, correct or delete someone's data?", "How quickly will you tell us about a breach, and through whom?"] },
      { type: "h", text: "Security controls" },
      { type: "ul", items: ["Which of the NCA controls that apply to us will you meet, and which stay with us?", "What evidence can we inspect before we sign?", "How do you screen the people assigned to our work?"] },
      { type: "h", text: "Leaving" },
      { type: "ul", items: ["In what format do we get our data back?", "Who owns the code, the prompts and any trained models?", "How do you confirm our data has been deleted?"] },
      { type: "p", text: "This article is general information, not legal advice. Check current requirements with SDAIA and the NCA." },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

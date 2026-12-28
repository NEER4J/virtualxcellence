import type { Counted } from "../ui";

const articles: Counted = { one: "{n} article", two: "{n} articles", few: "{n} articles", many: "{n} articles", other: "{n} articles" };
const guides: Counted = { one: "{n} guide", two: "{n} guides", few: "{n} guides", many: "{n} guides", other: "{n} guides" };

export const insights = {
  crumb: "Insights",
  /** Name of the news feed. */
  feed: "{company} Insights",
  title: "Straight answers before you spend",
  lead: "What it costs, how long it takes, what can go wrong and what to ask. {n} practical guides with worked examples and linked sources.",
  find: "Find a guide",
  start: "Start with your question",
  every: "Every guide",
  guides,
  /** Short reading time: "7 min". */
  minutes: { one: "{n} min", two: "{n} min", few: "{n} min", many: "{n} min", other: "{n} min" } as Counted,
  index: { search: "Search articles", hint: "Search, for example invoices or Law 25", filter: "Filter by topic", all: "All", none: "Nothing matches. Try a shorter word.", articles, more: "Show all {n}" },
  demos: { note: "Three demos that run in your browser.", title: "Rather see it than read it?", text: "The Innovation Lab has a knowledge search, an invoice agent and a before-and-after calculator you can use now.", button: "Open the Innovation Lab" },
  enquire: { title: "Have a question we should answer?", text: "Tell us what you're trying to decide." },
  article: {
    updated: "Updated {date}",
    short: "In short",
    questions: "Common questions",
    sources: "Sources",
    advice: {
      legal: "This article is general information, not legal advice. Rules change and every case is different, so check with a qualified adviser before you act on it.",
      tax: "This article is general information, not tax advice. Rules change and every case is different, so check with a qualified adviser before you act on it.",
      financial: "This article is general information, not financial advice. Rules change and every case is different, so check with a qualified adviser before you act on it.",
    },
    help: { title: "Working on this now?", text: "Tell us where you are and we'll say whether we can help. If not, we'll say that too." },
    next: "Read next",
  },
  topic: { title: "{topic}: Practical Guides", one: "One guide so far", all: "All {n} guides", work: "Work with us on this", other: "Other subjects", enquire: { title: "Didn't find your question?", text: "Ask it here. We'll reply by email." } },
};

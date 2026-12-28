export const industry = {
  crumb: "Industries",
  /** Government has no list of aims in industries.ts, so these mirror its four challenges. */
  goals: ["Ask people once, and share the answer safely", "Read forms automatically, with officers on the unclear ones", "Host in the country, on approved infrastructure", "One service that works for everyone, in every language you need"],
  problems: "From tangle to goal",
  /** {title} and {client} come from work.ts, with the client in lower case. */
  proof: { label: "From our work", title: "{title} for a {client}" },
  sensitive: {
    title: "Working with sensitive systems",
    text: "A contained pilot lets you check our people and security practice before anything critical is involved.",
    link: "[What to agree for sensitive environments](/about/credentials)",
    note: "Start with a pilot that uses non-sensitive data.",
  },
  questions: "Common questions",
  ask: "Ask something else",
  reading: "Guides for your sector",
  others: "Other industries",
  /** For search engines. {name} is the sector, in lower case. */
  service: "Technology for {name}",
};

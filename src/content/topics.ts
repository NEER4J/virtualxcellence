/** Enquiry topics: used by the contact form and by every call to action. */
export const topics = {
  project: "A new project",
  pilot: "A limited-scope pilot or proof of concept",
  ai: "AI & intelligent automation",
  engineering: "Digital engineering & cloud",
  cybersecurity: "Cybersecurity & resilience",
  advisory: "Technology advisory & managed services",
  gcc: "Work in Saudi Arabia or the GCC",
  references: "Client references or project detail",
  "due-diligence": "Supplier due diligence or an RFP",
  leadership: "Leadership and team profiles",
  demo: "A live technical demonstration",
} as const;

export type Topic = keyof typeof topics;

export const isTopic = (value: unknown): value is Topic =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(topics, value);

export const contactHref = (topic: Topic) => `/contact?topic=${topic}`;

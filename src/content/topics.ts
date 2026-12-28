/** Enquiry topics: used by the contact form and by every call to action. Their names are in content/<version>/ui.ts. */
export const topicKeys = ["project", "pilot", "ai", "engineering", "cybersecurity", "advisory", "references", "due-diligence", "leadership", "demo"] as const;
export type Topic = (typeof topicKeys)[number];

export const isTopic = (value: unknown): value is Topic => topicKeys.includes(value as Topic);

export const contactHref = (topic: Topic) => `/contact?topic=${topic}`;

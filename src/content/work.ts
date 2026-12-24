/**
 * Engagements and case studies.
 *
 * An entry gets its own case-study page only when `caseStudy` is filled in,
 * which needs the evidence listed in CASE_STUDY_EVIDENCE and the client's permission.
 */
export interface CaseStudy {
  challenge: string;
  solution: string;
  architecture: string[];
  /** e.g. "March to September 2025" */
  dates: string;
  scope: string;
  outcomes: { measure: string; before: string; after: string; method: string }[];
  /** Named person or organization who agreed to be a reference. */
  reference: string;
  quote?: { text: string; name: string; title: string };
}

export interface Engagement {
  slug: string;
  sector: string;
  client: string;
  title: string;
  summary: string;
  /** Company-reported result. Leave undefined if it can't be stated precisely. */
  reported?: { value: string; label: string };
  industryHref: string;
  caseStudy?: CaseStudy;
}

export const engagements: Engagement[] = [
  {
    slug: "retail-demand-forecasting",
    sector: "Retail",
    client: "Retail chain",
    title: "AI demand forecasting",
    summary: "Forecasting models that estimate product demand, so buying and stock decisions start from data.",
    reported: { value: "35%", label: "cost savings (company-reported)" },
    industryHref: "/industries/retail",
  },
  {
    slug: "logistics-conversational-ai",
    sector: "Logistics",
    client: "Logistics provider",
    title: "Conversational AI for customer enquiries",
    summary: "An AI assistant that handles routine customer questions and passes the rest to staff.",
    reported: { value: "65%", label: "faster response time (company-reported)" },
    industryHref: "/industries",
  },
  {
    slug: "finance-omnichannel",
    sector: "Financial services",
    client: "Financial institution",
    title: "Omnichannel customer experience",
    summary: "One view of the customer across channels, so a conversation can move between them without starting again.",
    industryHref: "/industries/finance",
  },
];

export const CASE_STUDY_EVIDENCE = [
  "Business challenge and implementation scope",
  "Project dates and duration",
  "Technical architecture",
  "Measurement baseline and method",
  "Measured outcomes",
  "A client reference who has agreed to be contacted",
];

export const publishedCaseStudies = () => engagements.filter((e) => e.caseStudy);
export const getCaseStudy = (slug: string) => engagements.find((e) => e.slug === slug && e.caseStudy);

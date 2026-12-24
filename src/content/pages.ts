import { solutions } from "./solutions";
import { articleTopics } from "./article-topics";
import { articlesInTopic, publishedArticles } from "./articles";
import { publishedCaseStudies } from "./work";

export interface PageEntry {
  path: string;
  title: string;
  /** ISO date of the last change, where one is known. */
  changed?: string;
}

/** Every public page. Feeds /sitemap and /sitemap.xml. A function, so articles dated for later join on their day. */
export const pageGroups = (): { group: string; pages: PageEntry[] }[] => [
  {
    group: "Solutions",
    pages: [{ path: "/solutions", title: "All solutions" }, ...solutions.map((s) => ({ path: `/solutions/${s.slug}`, title: s.title }))],
  },
  {
    group: "Services",
    pages: [
      { path: "/services/ai-automation", title: "AI & Automation" },
      { path: "/services/integration-and-professional-services", title: "Integration & Professional Services" },
      { path: "/services/development", title: "Development" },
      { path: "/services/cloud-infrastructure", title: "Cloud & Infrastructure" },
      { path: "/services/cybersecurity", title: "Cybersecurity" },
      { path: "/services/consultation", title: "Consultation" },
      { path: "/services/fractional-cto", title: "Fractional CTO" },
      { path: "/services/fractional-cfo", title: "Fractional CFO" },
      { path: "/services/business-transformation", title: "Business Transformation" },
      { path: "/services/business-process-outsourcing", title: "Business Process Outsourcing" },
    ],
  },
  {
    group: "Industries",
    pages: [
      { path: "/industries", title: "All industries" },
      { path: "/industries/finance", title: "Finance" },
      { path: "/industries/retail", title: "Retail & E-commerce" },
      { path: "/industries/manufacturing", title: "Industrial & Manufacturing" },
      { path: "/industries/government", title: "Government" },
      { path: "/industries/healthcare", title: "Healthcare" },
      { path: "/industries/education", title: "Education" },
    ],
  },
  {
    group: "Our work",
    pages: [
      { path: "/work", title: "Our work" },
      ...publishedCaseStudies().map((e) => ({ path: `/work/${e.slug}`, title: `${e.sector}: ${e.title}` })),
      { path: "/lab", title: "Innovation Lab" },
    ],
  },
  {
    group: "Company",
    pages: [
      { path: "/about", title: "About" },
      { path: "/about/leadership", title: "Leadership" },
      { path: "/about/credentials", title: "Credentials & due diligence" },
      { path: "/about/locations", title: "Locations" },
      { path: "/careers", title: "Careers" },
      { path: "/contact", title: "Contact" },
    ],
  },
  {
    group: "Insights",
    pages: [
      { path: "/insights", title: "All insights", changed: publishedArticles()[0]?.published },
      ...articleTopics.filter((t) => articlesInTopic(t.key).length).map((t) => ({ path: `/insights/topics/${t.slug}`, title: t.title, changed: articlesInTopic(t.key)[0].published })),
    ],
  },
  ...articleTopics.filter((t) => articlesInTopic(t.key).length).map((t) => ({
    group: `Guides: ${t.title}`,
    pages: articlesInTopic(t.key).map((a) => ({ path: `/insights/${a.slug}`, title: a.title, changed: a.updated || a.published })),
  })),
  {
    group: "Saudi Arabia & GCC",
    pages: [
      { path: "/saudi-arabia-gcc", title: "Saudi Arabia & GCC" },
      { path: "/ar/saudi-arabia-gcc", title: "المملكة العربية السعودية ودول الخليج" },
    ],
  },
  {
    group: "Legal",
    pages: [
      { path: "/privacy-policy", title: "Privacy Policy" },
      { path: "/terms-conditions", title: "Terms & Conditions" },
      { path: "/terms-of-sale", title: "Terms of Sale" },
      { path: "/refund-policy", title: "Refund Policy" },
    ],
  },
];

export const allPages = () => pageGroups().flatMap((g) => g.pages);

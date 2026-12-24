import { media } from "./media";
import { solutions } from "./solutions";

export interface NavChild {
  title: string;
  href: string;
  text?: string;
}
export interface NavItem {
  title: string;
  href: string;
  /** Mega menu: a line beside the links, the label of the overview link, and a photo card. */
  intro?: string;
  allLabel?: string;
  feature?: { image: string; text: string; href: string };
  children?: NavChild[];
}

export const nav: NavItem[] = [
  {
    title: "Solutions",
    href: "/solutions",
    intro: "Four areas of work, each with a clear first step.",
    allLabel: "All solutions",
    feature: { image: media.server.src, text: "Try our AI demos in the Innovation Lab", href: "/lab" },
    children: solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}`, text: s.summary })),
  },
  {
    title: "Industries",
    href: "/industries",
    intro: "The sectors we work in most.",
    allLabel: "All industries",
    feature: { image: media.riyadh.src, text: "Working in Saudi Arabia and the Gulf", href: "/saudi-arabia-gcc" },
    children: [
      { title: "Finance", href: "/industries/finance", text: "Banking, payments and fraud control" },
      { title: "Retail & E-commerce", href: "/industries/retail", text: "Commerce, inventory and forecasting" },
      { title: "Industrial & Manufacturing", href: "/industries/manufacturing", text: "Maintenance, quality and supply chain" },
      { title: "Government", href: "/industries/government", text: "Digital services and document handling" },
      { title: "Healthcare", href: "/industries/healthcare", text: "Patient systems and secure data" },
      { title: "Education", href: "/industries/education", text: "Learning platforms and administration" },
    ],
  },
  {
    title: "Our Work",
    href: "/work",
    intro: "Selected projects, client references and demos.",
    allLabel: "All our work",
    feature: { image: media.logistics.src, text: "Faster customer response in logistics", href: "/work#case-studies" },
    children: [
      { title: "Case studies", href: "/work#case-studies", text: "Selected engagements and results" },
      { title: "References", href: "/work#references", text: "Organizations we've worked with" },
      { title: "Innovation Lab", href: "/lab", text: "Working demos and reference architectures" },
    ],
  },
  {
    title: "Company",
    href: "/about",
    intro: "Who we are and how to check us out.",
    allLabel: "About us",
    feature: { image: media.meeting.src, text: "What to ask before you award work", href: "/about/credentials" },
    children: [
      { title: "Leadership", href: "/about/leadership", text: "The people accountable for delivery" },
      { title: "Credentials", href: "/about/credentials", text: "Legal entities, assurance and due diligence" },
      { title: "Locations", href: "/about/locations", text: "Offices in Canada and India" },
      { title: "Careers", href: "/careers", text: "Open roles" },
    ],
  },
  { title: "Insights", href: "/insights" },
  { title: "Saudi & GCC", href: "/saudi-arabia-gcc" },
];

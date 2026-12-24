import { solutions } from "./solutions";

export interface NavChild {
  title: string;
  href: string;
  text?: string;
}
export interface NavItem {
  title: string;
  href: string;
  children?: NavChild[];
}

export const nav: NavItem[] = [
  {
    title: "Solutions",
    href: "/solutions",
    children: solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}`, text: s.summary })),
  },
  {
    title: "Industries",
    href: "/industries",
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
    children: [
      { title: "Case studies", href: "/work#case-studies", text: "Selected engagements and results" },
      { title: "References", href: "/work#references", text: "Organizations we've worked with" },
      { title: "Innovation Lab", href: "/lab", text: "Working demos and reference architectures" },
    ],
  },
  {
    title: "Company",
    href: "/about",
    children: [
      { title: "About", href: "/about", text: "History and how we work" },
      { title: "Leadership", href: "/about/leadership", text: "The people accountable for delivery" },
      { title: "Credentials", href: "/about/credentials", text: "Legal entities, assurance and due diligence" },
      { title: "Locations", href: "/about/locations", text: "Offices in Canada and India" },
      { title: "Careers", href: "/careers", text: "Open roles" },
    ],
  },
  { title: "Insights", href: "/insights" },
  { title: "Saudi & GCC", href: "/saudi-arabia-gcc" },
];

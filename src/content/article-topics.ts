import { media, type Photo } from "./media";

export interface ArticleTopic {
  /** Used as `topic` in the articles. */
  key: string;
  /** Address: /insights/topics/<slug> */
  slug: string;
  title: string;
  heading: string;
  /** Search description, 110 to 160 characters. */
  description: string;
  intro: string;
  photo: Photo;
  /** Site pages about the same subject, most relevant first. */
  pages: { title: string; href: string }[];
}

export const articleTopics: ArticleTopic[] = [
  { key: "ai", slug: "ai-automation", title: "AI & automation", heading: "AI and automation, without the guesswork", description: "Guides to AI agents, invoice processing, private models and pilots: what they cost, how to test them and when a simpler rule is the better choice.", intro: "What AI projects cost, how to test them, and when a simple rule does the job better.", photo: { src: media.dusk.src }, pages: [{ title: "AI & Automation services", href: "/services/ai-automation" }, { title: "Enterprise AI solutions", href: "/solutions/ai-automation" }, { title: "Working demos", href: "/lab" }] },
  { key: "integration", slug: "systems-integration", title: "Systems integration", heading: "Getting business systems to work together", description: "How to connect ERP, CRM and older systems: options, limits and costs, which system should own the data, and what to do when there is no API.", intro: "Connecting ERP, CRM and older systems, and deciding which one owns the data.", photo: { src: media.bridge.src, focus: "10% 50%" }, pages: [{ title: "Integration services", href: "/services/integration-and-professional-services" }, { title: "Digital engineering & cloud", href: "/solutions/digital-engineering-cloud" }] },
  { key: "software", slug: "software-projects", title: "Software projects", heading: "Buying, building and owning software", description: "What custom software costs, who owns the code, how to write acceptance criteria and how to change developers without losing what you paid for.", intro: "What custom software costs, who owns the code, and how to keep control of it.", photo: { src: media.hero.src, focus: "72% 60%" }, pages: [{ title: "Software development", href: "/services/development" }, { title: "Digital engineering & cloud", href: "/solutions/digital-engineering-cloud" }] },
  { key: "cloud", slug: "cloud", title: "Cloud & infrastructure", heading: "Cloud decisions, with the numbers", description: "Plan a cloud move with a budget, recovery targets and a way back. Practical guides to migration cost, end-of-support deadlines and cutting the bill.", intro: "Moving to the cloud, paying less for it, and getting back up when something fails.", photo: { src: media.dawn.src }, pages: [{ title: "Cloud & infrastructure services", href: "/services/cloud-infrastructure" }, { title: "Digital engineering & cloud", href: "/solutions/digital-engineering-cloud" }] },
  { key: "security", slug: "cybersecurity", title: "Cybersecurity", heading: "Security you can show evidence for", description: "Guides to MFA, penetration testing, SOC 2 and ISO 27001, cyber insurance evidence, breach notification and rehearsing a ransomware attack.", intro: "What insurers, customers and regulators ask for, and how to be ready for a bad day.", photo: { src: media.datacentre.src }, pages: [{ title: "Cybersecurity services", href: "/services/cybersecurity" }, { title: "Cybersecurity & resilience", href: "/solutions/cybersecurity-resilience" }] },
  { key: "leadership", slug: "leadership-sourcing", title: "Leadership & sourcing", heading: "Who should lead it, and who should run it", description: "When to hire a fractional CTO or CFO, how to score vendors, what to put in an outsourcing contract and how to bring work back in-house.", intro: "Fractional leaders, vendor choices and outsourcing contracts that keep you in control.", photo: { src: media.meeting.src, focus: "82% 40%" }, pages: [{ title: "Fractional CTO", href: "/services/fractional-cto" }, { title: "Fractional CFO", href: "/services/fractional-cfo" }, { title: "Consultation", href: "/services/consultation" }, { title: "Business process outsourcing", href: "/services/business-process-outsourcing" }, { title: "Business transformation", href: "/services/business-transformation" }, { title: "Advisory & managed services", href: "/solutions/advisory-managed-services" }] },
  { key: "industries", slug: "industry-guides", title: "Industry guides", heading: "Guides for your sector", description: "Sector guides for finance, retail, manufacturing, government, healthcare and education, from fraud alerts and stock to clinic records and accessibility.", intro: "Fraud alerts, stock, machines, clinic records and school software, one sector at a time.", photo: { src: media.factory.src, focus: "40% 34%" }, pages: [{ title: "Finance", href: "/industries/finance" }, { title: "Retail & e-commerce", href: "/industries/retail" }, { title: "Manufacturing", href: "/industries/manufacturing" }, { title: "Government", href: "/industries/government" }, { title: "Healthcare", href: "/industries/healthcare" }, { title: "Education", href: "/industries/education" }, { title: "All industries", href: "/industries" }] },
  { key: "rules", slug: "canada-saudi-rules", title: "Rules in Canada & Saudi Arabia", heading: "The rules that shape technology projects", description: "Plain guides to Quebec Law 25, SR&ED, web accessibility dates, Saudi PDPL transfers and procurement law, with links to the official sources.", intro: "Privacy, accessibility, tax credits and procurement, explained with links to the official text.", photo: { src: media.columns.src, focus: "70% 60%" }, pages: [{ title: "Saudi Arabia & GCC", href: "/saudi-arabia-gcc" }, { title: "Credentials & due diligence", href: "/about/credentials" }] },
];

/** Shown first on the Insights page. */
export const featured = ["invoice-processing-automation-cost", "windows-server-2016-end-of-support", "who-owns-outsourced-source-code-canada", "how-to-set-rto-and-rpo", "fractional-cto-vs-it-director", "before-you-start-an-ai-pilot"];

/** Where the subject of a photo sits, so cards and headers crop around it. Photos not listed are centred. */
export const imageFocus: Record<string, string> = {
  advisor: "22% 26%", briefing: "42% 34%", "boardroom-poster": "50% 40%", "bridge-wide": "10% 50%", "callcentre-r": "30% 30%", coffee: "56% 24%", columns: "70% 60%", datacentre: "70% 50%", dawn: "50% 70%", developer: "62% 30%", education: "20% 34%", factory: "40% 34%", finance: "40% 46%", "gulf-lead": "60% 22%", healthcare: "64% 34%", hero: "62% 30%", "hero-team": "72% 60%", logistics: "34% 28%", meeting: "82% 34%", "overlook-r": "30% 34%", pair: "58% 40%", paperwork: "64% 34%", payment: "40% 55%", planning: "80% 40%", retail: "50% 20%", riyadh: "50% 40%", "robots-poster": "40% 40%", server: "76% 26%", soc: "66% 22%", summit: "52% 46%", support: "46% 28%", thinker: "42% 18%", toronto: "60% 60%", "warehouse-poster": "54% 26%", workshop: "78% 44%",
};

export const topicByKey = (key: string) => articleTopics.find((t) => t.key === key) || articleTopics[0];
export const topicBySlug = (slug: string) => articleTopics.find((t) => t.slug === slug);
export const topicForPage = (path: string) => articleTopics.find((t) => t.pages.some((p) => p.href === path))?.key;

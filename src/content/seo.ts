/**
 * Search titles and descriptions for every fixed page, in one place.
 *
 * Titles: up to 40 characters, because " | Virtual Xcellence" is added after them.
 * Descriptions: 110 to 160 characters. Say what the page gives the reader.
 * A row for the same address in the admin SEO panel takes priority over these.
 */
export const seo: Record<string, { title: string; description: string }> = {
  "/": { title: "AI, Software & Cloud Consulting", description: "We modernize critical systems, put AI to work and secure the result, with one named person accountable for delivery. Based in Canada, with a team in India." },

  "/solutions": { title: "AI, Cloud, Security & Advisory Solutions", description: "Four ways we help: AI and automation, digital engineering and cloud, cybersecurity, and technology leadership. Pick your problem and see where to start." },
  "/solutions/ai-automation": { title: "Enterprise AI & Intelligent Automation", description: "Knowledge assistants, AI agents, forecasting and private AI, connected to the systems you already run and approved by your people. Start with one pilot." },
  "/solutions/digital-engineering-cloud": { title: "Digital Engineering & Cloud Solutions", description: "Custom software, legacy modernization, integration and cloud migration, delivered in stages you can test. You own the code from the first week." },
  "/solutions/cybersecurity-resilience": { title: "Cybersecurity & Resilience Solutions", description: "Risk assessment, security architecture, compliance evidence and tested recovery plans. See where you're exposed and what to fix first." },
  "/solutions/advisory-managed-services": { title: "Technology Advisory & Managed Services", description: "Fractional CTO and CFO leadership, transformation planning, vendor selection and outsourced operations, with a named lead and agreed measures." },

  "/services/ai-automation": { title: "AI Agents & Automation Services", description: "AI agents, chat and voice assistants, document processing and forecasting, built into your current systems and measured against how you work today." },
  "/services/integration-and-professional-services": { title: "System & API Integration Services", description: "Connect Zoho, SAP, Salesforce, OpenAI and other platforms so data is entered once. Every integration comes with alerts, documentation and a handover." },
  "/services/development": { title: "Custom Software Development Services", description: "Web, mobile and enterprise software shaped around how your teams work. Short releases you can test, automated checks, and code in your own repository." },
  "/services/cloud-infrastructure": { title: "Cloud Migration & Managed Cloud Services", description: "Plan, move and run workloads on AWS, Azure or Google Cloud, with a tested way back for every move and monthly control of what it costs." },
  "/services/cybersecurity": { title: "Cybersecurity Services & Risk Assessment", description: "Find the weak points first: risk assessments, access control, monitoring, compliance support and rehearsed incident response for growing organizations." },
  "/services/consultation": { title: "IT & Technology Consulting Services", description: "Independent advice on strategy, architecture, products and suppliers, with costs, risks and an exit plan written down so your board can decide." },
  "/services/fractional-cto": { title: "Fractional CTO Services in Canada", description: "Part-time senior technology leadership for strategy, vendor decisions, architecture and hiring. Meet the person first, and agree the days in writing." },
  "/services/fractional-cfo": { title: "Fractional CFO Services in Canada", description: "Part-time senior finance leadership for cash forecasting, reporting, fundraising and board packs. The first 90 days are agreed in writing." },
  "/services/business-transformation": { title: "Business Transformation Consulting", description: "Redesign processes, automate the routine and bring people with you. A roadmap with owners, costs and decision points instead of one big launch." },
  "/services/business-process-outsourcing": { title: "Business Process Outsourcing Services", description: "Customer support, back-office work and technical support run to agreed service levels. You keep the data, the procedures and the right to take it back." },

  "/industries": { title: "Technology Solutions by Industry", description: "Technology for finance, retail, manufacturing, government, healthcare and education, planned around the rules and busy days of your sector." },
  "/industries/finance": { title: "Banking & Finance Technology Services", description: "Digital banking, payments, fraud control and compliance reporting for banks and financial service providers, modernized one part at a time." },
  "/industries/retail": { title: "Retail & E-commerce Technology Services", description: "Online stores, one view of stock, demand forecasting and customer service for retailers selling in shops and online. Try the reorder calculator." },
  "/industries/manufacturing": { title: "Manufacturing Technology & Industry 4.0", description: "Connect older machines, predict faults, check quality with cameras and plan production with live data. See what one early warning is worth." },
  "/industries/government": { title: "Government Technology & Digital Services", description: "Accessible online services, document processing, knowledge search and in-country hosting for public bodies. Start with a contained pilot." },
  "/industries/healthcare": { title: "Healthcare Technology Solutions", description: "Patient portals, scheduling, telemedicine and secure record access for clinics and hospitals. Clinicians decide, and every record access is logged." },
  "/industries/education": { title: "Education Technology Solutions", description: "Learning platforms, virtual classrooms and student administration that staff and students can use without training, with student data protected." },

  "/work": { title: "Our Work: AI, Retail & Finance Projects", description: "Selected projects in retail forecasting, logistics support and banking, the organizations we've worked with, and how to speak to a reference." },
  "/lab": { title: "AI Innovation Lab: Try Working Demos", description: "Try a knowledge search that respects permissions, an invoice agent that knows when to stop, and a before-and-after calculator. No sign-up needed." },

  "/about": { title: "About Our Technology Consulting Company", description: "Founded in India in 2005 and headquartered in Mississauga, Canada. Read our history, the six rules we work by and where our teams are based." },
  "/about/leadership": { title: "Leadership & Engagement Leads", description: "Every engagement has one named lead. See how to read their CV, interview them and call a reference before you sign with us." },
  "/about/credentials": { title: "Credentials & Supplier Due Diligence", description: "Legal entities, how we describe client relationships, security commitments and a ready-made request list for your supplier review." },
  "/about/locations": { title: "Offices in Canada & India", description: "Office addresses and phone numbers in Mississauga, Calgary, Ahmic Harbour and Delhi NCR, with local times and the legal entity behind each one." },
  "/careers": { title: "Careers in AI, Software & Consulting", description: "Open roles for engineers, analysts and consultants in Canada and India. See what you'd work on, how we work and how to apply or introduce yourself." },
  "/contact": { title: "Contact Us & Book a Consultation", description: "Tell us what you're trying to fix. We'll say whether we can help and suggest a first step. Offices in Mississauga, Calgary and Delhi NCR." },
  "/insights": { title: "Insights on AI, Cloud, Security & Cost", description: "Practical guides on AI projects, software contracts, cloud costs, security and Canadian and Saudi rules, with worked examples and linked sources." },

  "/saudi-arabia-gcc": { title: "IT & AI Services in Saudi Arabia & GCC", description: "AI, software and cybersecurity for Saudi Arabia and the GCC, planned around data location, NCA and PDPL requirements and Arabic-speaking users." },
  "/ar/saudi-arabia-gcc": { title: "حلول تقنية وذكاء اصطناعي في السعودية", description: "حلول الذكاء الاصطناعي والبرمجيات والأمن السيبراني في المملكة العربية السعودية ودول الخليج، وفق متطلبات حماية البيانات والأمن السيبراني والمستخدم العربي." },

  "/privacy-policy": { title: "Privacy Policy", description: "What personal information Virtual Xcellence collects, why we use it, who can see it, how long we keep it and how to ask for access or deletion." },
  "/terms-conditions": { title: "Terms & Conditions", description: "The terms that apply when you use the Virtual Xcellence website, including your responsibilities, intellectual property, liability and governing law." },
  "/terms-of-sale": { title: "Terms of Sale", description: "The terms that apply when you buy products or services from Virtual Xcellence: billing, trial offers, returns, refunds and customer service." },
  "/refund-policy": { title: "Refund Policy", description: "How returns, cancellations and refunds work for products and services bought from Virtual Xcellence, including time limits and how to ask." },
  "/sitemap": { title: "Sitemap: Every Page on This Site", description: "A full list of our solutions, services, industries, articles, company pages and legal information, grouped so you can find what you need." },
};

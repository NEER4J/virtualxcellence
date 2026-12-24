import type { Topic } from "./topics";

export interface TitledText { title: string; text: string }
export interface TitledList { title: string; items: string[] }
export interface Question { question: string; answer: string }

export interface Service {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  lead: string;
  topic: Topic;
  /** Falls back to the situations of the parent solution. */
  problems?: { title: string; intro: string; items: string[] };
  /** Five offers. The page adds a photo as the sixth tile. */
  offers: { title: string; text: string; items: string[] }[];
  steps: { intro: string; items: TitledText[] };
  results: { title: string; text: string; more: string };
  usedFor: string;
  approach: string[];
  audience?: TitledText[];
  tools: TitledList[];
  faq: Question[];
  /** Heading of the closing call to action. */
  cta: string;
}

/** One entry per /services page. */
export const services: Service[] = [
  {
    slug: "ai-automation",
    title: "AI & Automation",
    metaDescription: "Conversational AI, document processing, forecasting and generative AI, built into the systems you already use and measured against a baseline.",
    keywords: ["Virtual Xcellence AI automation", "AI services", "intelligent automation", "conversational AI", "business process automation", "predictive analytics", "machine learning services", "generative AI solutions", "RPA services", "AI strategy consulting", "voice automation", "document processing AI", "AI chatbots", "automation platforms", "AI transformation"],
    lead: "Assistants, document processing, forecasting and generative AI, built into the systems you already use.",
    topic: "ai",
    offers: [
      {
        title: "Conversational AI and voice",
        text: "Chat and voice assistants that answer routine questions.",
        items: ["AI-driven call center automation", "Multilingual support for global markets", "Outbound lead qualification through AI voice agents"]
      },
      {
        title: "Process automation",
        text: "Software robots and document reading for repetitive work.",
        items: ["AI-driven workflow optimization", "Intelligent document processing", "End-to-end operational automation"]
      },
      {
        title: "Forecasting and machine learning",
        text: "Models that estimate demand and flag risk.",
        items: ["Risk and fraud detection", "AI-powered decision support", "Recommendation systems"]
      },
      {
        title: "Generative AI",
        text: "Assistants that draft, summarize and find information.",
        items: ["Content & report automation", "AI-powered creative tools", "Code generation & developer productivity"]
      },
      {
        title: "AI strategy",
        text: "A plan for where AI helps and where it doesn't.",
        items: ["Responsible AI & governance frameworks", "Industry-specific AI accelerators", "Pilot-to-scale implementation guidance"]
      }
    ],
    steps: {
      intro: "From assessment to live operation, with a decision point at each step.",
      items: [
        { title: "Assess", text: "Analyze current processes and AI readiness" },
        { title: "Design", text: "Define AI strategy and solution architecture" },
        { title: "Develop", text: "Build and train AI models and automation workflows" },
        { title: "Deploy", text: "Implement solutions with monitoring and governance" },
        { title: "Optimize", text: "Continuously improve performance and scale" }
      ]
    },
    results: {
      title: "What changes, and how you know",
      text: "Good candidates for automation are frequent, rule-based and slow today. We measure time per case, error rate and cost before we start, so the result can be compared with something.",
      more: "If the pilot misses the target you set, you stop there and keep what was built."
    },
    usedFor: "Common uses include patient scheduling in healthcare, fraud detection in finance, demand forecasting in retail, predictive maintenance in manufacturing, document handling in government and learning support in education.",
    approach: ["We start with the process and choose the technology second. Sometimes a simple rule does the job better than a model, and we will say so.", "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout."],
    tools: [
      { title: "AI Frameworks", items: ["TensorFlow", "PyTorch", "Keras"] },
      { title: "Automation Platforms", items: ["UiPath", "Automation Anywhere", "Power Automate"] },
      { title: "Cloud AI Services", items: ["Azure AI", "AWS AI/ML", "Google Vertex AI"] },
      { title: "Conversational AI", items: ["Dialogflow", "Rasa", "OpenAI APIs", "Twilio Voice AI"] }
    ],
    faq: [
      { question: "Can AI replace my employees?", answer: "It can take over tasks, and that changes some roles. We help you decide which cases stay with people and plan the change with the staff involved." },
      { question: "Do you offer custom AI solutions?", answer: "Yes. We usually start with an existing model connected to your data, and train a custom one only when testing shows it's worth the cost." },
      { question: "How secure are AI-driven solutions?", answer: "That depends on the design. We limit what the system can access, keep a log of what it does and can host it privately. You receive the security documentation before launch." }
    ],
    cta: "Have a process in mind?"
  },
  {
    slug: "integration-and-professional-services",
    title: "Integration & Professional Services",
    metaDescription: "Integration of Zoho, OpenAI, Datadog and other platforms with your business systems.",
    keywords: ["Virtual Xcellence integration services", "Zoho integration", "OpenAI integration", "DataDog monitoring", "Google Gemma 2 integration", "Meta AI services", "Command R+ integration", "BLOOM AI platform", "AI platform integration", "professional consulting services", "data analytics integration", "machine learning integration", "AI workflow automation", "enterprise AI solutions", "AI consulting services"],
    lead: "We connect platforms such as Zoho, OpenAI and Datadog with the business systems you already run.",
    topic: "engineering",
    problems: {
      title: "Signs your systems need connecting",
      intro: "We connect these systems so data is entered once and stays consistent.",
      items: ["AI tools and business systems hold separate data", "People copy data by hand and make mistakes", "Platforms you chose separately don't work together", "An AI integration needs skills your team doesn't have", "Older systems can't talk to newer platforms"]
    },
    offers: [
      {
        title: "Zoho",
        text: "Connect Zoho CRM, Books, Creator and Analytics to the rest of your business.",
        items: ["Zoho CRM integration and automation", "Zoho Books API integration", "Custom Zoho Creator applications", "Zoho Analytics dashboard development"]
      },
      {
        title: "OpenAI",
        text: "Bring OpenAI models into your systems and workflows.",
        items: ["OpenAI API integration and customization", "GPT model fine-tuning and optimization", "Custom AI workflow development", "AI-powered automation solutions"]
      },
      {
        title: "Datadog",
        text: "Set up monitoring that shows problems early.",
        items: ["DataDog dashboard configuration", "Custom metrics and alerting setup", "Log aggregation and analysis", "Performance monitoring optimization"]
      },
      {
        title: "Google Gemma 2",
        text: "Run and tune an open model on infrastructure you choose.",
        items: ["Gemma 2 model deployment and optimization", "Custom AI model fine-tuning", "Enterprise AI workflow integration", "Performance optimization and scaling"]
      },
      {
        title: "Meta AI and Command R+",
        text: "Connect other model platforms through one approach.",
        items: ["Meta AI platform integration", "Command R+ API development", "BLOOM AI model integration", "Multi-platform AI orchestration"]
      }
    ],
    steps: {
      intro: "Map, connect, test with real data, then hand over.",
      items: [
        { title: "AI Platform Analysis & Planning", text: "Understanding your current AI tools and integration requirements" },
        { title: "Integration Architecture Design", text: "Designing platform connections and data flow" },
        { title: "Development & Testing", text: "Building and testing AI integrations in controlled environments" },
        { title: "Deployment & Migration", text: "Smooth deployment with minimal business disruption" },
        { title: "Monitoring & Support", text: "Ongoing monitoring and maintenance of AI integrations" }
      ]
    },
    results: {
      title: "What to measure",
      text: "Count the re-keying, exports and manual checks an integration removes, and the errors that disappear with them.",
      more: "We record those figures first and report them again once the connection is live."
    },
    usedFor: "Examples include linking patient data in healthcare, risk checks in finance, customer analytics in retail, quality data in manufacturing and document analysis in professional services.",
    approach: ["We use supported interfaces wherever they exist, so a vendor upgrade is less likely to break the connection.", "Each integration comes with monitoring, error alerts and a guide for the team that looks after it."],
    tools: [
      { title: "AI Platforms", items: ["OpenAI", "Google Gemma 2", "Meta AI", "BLOOM"] },
      { title: "Business Platforms", items: ["Zoho Suite", "Command R+", "DataDog", "Custom APIs"] },
      { title: "Integration Tools", items: ["Zapier", "Microsoft Power Automate", "MuleSoft", "Custom Middleware"] },
      { title: "Development Tools", items: ["Postman", "Insomnia", "Swagger", "Git"] },
      { title: "Cloud Platforms", items: ["AWS", "Azure", "Google Cloud", "Zoho Cloud"] }
    ],
    faq: [
      { question: "Do you specialize in Zoho platform integration?", answer: "Yes. We work with Zoho CRM, Books, Creator and Analytics." },
      { question: "How long does a typical AI integration project take?", answer: "Most AI integrations are completed within 6-10 weeks, depending on complexity and AI model requirements." },
      { question: "Can you integrate OpenAI with other AI platforms?", answer: "Yes. We connect OpenAI with Zoho, Datadog and other platforms through APIs and middleware." },
      { question: "Do you provide ongoing support for AI integrations?", answer: "Yes, we offer comprehensive monitoring, maintenance, and optimization services for all our AI platform integrations." },
      { question: "What AI platforms do you work with?", answer: "We specialize in OpenAI, Google Gemma 2, Meta AI, Command R+, BLOOM, and custom AI model integrations." }
    ],
    cta: "Which systems should be talking to each other?"
  },
  {
    slug: "development",
    title: "Software Development",
    metaDescription: "Custom web, mobile and enterprise software, legacy modernization and integration from Virtual Xcellence.",
    keywords: ["Virtual Xcellence development", "custom software development", "web application development", "mobile app development", "cloud-native development", "AI-powered applications", "enterprise software solutions", "digital transformation", "software modernization", "MVP development", "legacy system migration", "progressive web apps", "microservices architecture", "blockchain solutions", "IoT applications"],
    lead: "Custom web, mobile and enterprise software, delivered in short stages you can see and test.",
    topic: "engineering",
    problems: {
      title: "Why teams come to us",
      intro: "We build custom software that your own team can maintain afterwards.",
      items: ["An older system makes every change slow", "People avoid the tool because it's hard to use", "Applications don't share data with each other", "Development and maintenance costs keep rising", "The skills you need aren't in-house"]
    },
    offers: [
      {
        title: "Web and mobile apps",
        text: "Applications people can use without training.",
        items: ["Progressive Web Apps (PWA)", "Native & cross-platform mobile apps (iOS, Android, Flutter, React Native)", "Enterprise portals and intranet systems"]
      },
      {
        title: "Cloud-native software",
        text: "Built to scale up and down with demand.",
        items: ["Serverless architectures", "Microservices-based applications", "Containerization (Docker, Kubernetes)"]
      },
      {
        title: "AI and data applications",
        text: "Prediction, language and vision inside your software.",
        items: ["AI-powered chatbots and voice assistants", "Predictive analytics and machine learning models", "Computer vision and NLP applications"]
      },
      {
        title: "Enterprise systems",
        text: "ERP, CRM and workflow tools shaped around your process.",
        items: ["ERP, CRM, HRMS, and workflow automation", "Integration with third-party systems (SAP, Salesforce, Oracle)", "Business intelligence dashboards"]
      },
      {
        title: "Emerging technology",
        text: "Blockchain, IoT and AR/VR where there is a clear use.",
        items: ["Blockchain solutions (smart contracts, digital identity)", "IoT-enabled applications", "AR/VR for training, retail, and healthcare"]
      }
    ],
    steps: {
      intro: "Short releases, each one tested and shown to you.",
      items: [
        { title: "Discovery & Consulting", text: "Understanding business goals" },
        { title: "Design & Prototyping", text: "Wireframes, mockups, and UX-first design" },
        { title: "Development & Testing", text: "Iterative builds with continuous integration" },
        { title: "Deployment & Monitoring", text: "Cloud-enabled, secure delivery" },
        { title: "Maintenance & Scaling", text: "Long-term support and feature upgrades" }
      ]
    },
    results: {
      title: "What to measure",
      text: "We agree what the software has to improve, such as time to complete a task, errors or support requests, and check it after each release.",
      more: "You see working software early, while changing direction is still cheap."
    },
    usedFor: "We build patient portals in healthcare, mobile banking in finance, commerce platforms in retail, citizen portals in government and equipment dashboards in manufacturing.",
    approach: ["Code goes into your repository from the first week, with automated tests and reviews on every change.", "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout."],
    tools: [
      { title: "Frontend Technologies", items: ["React", "Angular", "Vue.js"] },
      { title: "Backend Technologies", items: ["Node.js", "Python", ".NET", "Java"] },
      { title: "Mobile Development", items: ["Flutter", "React Native", "Swift", "Kotlin"] },
      { title: "Cloud Platforms", items: ["AWS", "Azure", "Google Cloud"] },
      { title: "AI/ML Technologies", items: ["TensorFlow", "PyTorch", "OpenAI APIs"] }
    ],
    faq: [
      { question: "Do you build custom enterprise applications?", answer: "Yes. Most of our development work is custom." },
      { question: "How long does it take to develop an MVP?", answer: "Typically 8–12 weeks, depending on complexity." },
      { question: "Can you modernize legacy systems?", answer: "Yes. We replace older systems in stages so the business keeps running." }
    ],
    cta: "Have something to build or replace?"
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    metaDescription: "Cloud assessment, migration, DevOps and managed infrastructure across AWS, Azure and Google Cloud.",
    keywords: ["Virtual Xcellence cloud services", "cloud migration services", "infrastructure modernization", "hybrid cloud solutions", "DevOps automation", "cloud security services", "AWS migration", "Azure cloud services", "Google Cloud Platform", "infrastructure as code", "cloud managed services", "multi-cloud solutions", "cloud compliance", "cloud cost optimization", "cloud architecture"],
    lead: "Assessment, migration, release automation and managed operations across AWS, Azure and Google Cloud.",
    topic: "engineering",
    problems: {
      title: "When infrastructure gets in the way",
      intro: "We start with what you run today, then move only what is worth moving.",
      items: ["Older systems are slow and expensive to change", "Outages or slow pages cost you customers", "Regulated data needs controls you can prove", "AI and automation projects are waiting for a modern platform"]
    },
    offers: [
      {
        title: "Migration and modernization",
        text: "Move from older systems to AWS, Azure or Google Cloud.",
        items: ["Application re-architecture for cloud-native models", "Data migration, integration, and governance", "Legacy system modernization"]
      },
      {
        title: "Hybrid and multi-cloud",
        text: "Place each workload where it runs best.",
        items: ["Balance workloads across public, private, and hybrid clouds", "Vendor-agnostic architecture tailored to business needs", "Multi-cloud governance and management"]
      },
      {
        title: "DevOps and automation",
        text: "Pipelines that make releases routine.",
        items: ["Infrastructure as Code (IaC) with Terraform, Ansible", "Automated deployments and monitoring for faster innovation", "Container orchestration with Kubernetes"]
      },
      {
        title: "Security and compliance",
        text: "Zero-trust access and controls you can show an auditor.",
        items: ["Controls mapped to GDPR, HIPAA and ISO 27001", "Identity & access management (IAM) solutions", "Cloud security monitoring and threat detection"]
      },
      {
        title: "Managed hosting",
        text: "Operations and monitoring to agreed service hours.",
        items: ["Backup, disaster recovery, and business continuity", "Performance tuning and cost optimization", "Managed cloud operations and support"]
      }
    ],
    steps: {
      intro: "Small, reversible steps from assessment to steady operation.",
      items: [
        { title: "Assess", text: "Evaluate current infrastructure and cloud readiness" },
        { title: "Plan", text: "Design cloud architecture and migration strategy" },
        { title: "Migrate", text: "Move workloads in small groups with planned downtime" },
        { title: "Optimize", text: "Fine-tune performance, security, and costs" },
        { title: "Manage", text: "Provide ongoing monitoring and support" }
      ]
    },
    results: {
      title: "What to measure",
      text: "Before moving anything we record current cost, availability and release frequency. The migration plan states what each should be afterwards.",
      more: "Some workloads are better left where they are. The assessment tells you which."
    },
    usedFor: "We plan hosting around HIPAA requirements in healthcare, transaction loads in finance, data residency in government, seasonal peaks in retail and connected equipment in manufacturing.",
    approach: ["We move workloads in small groups with a tested way back for each one, and your team works alongside ours.", "Infrastructure is defined in code that you own, so another supplier could take it over."],
    tools: [
      { title: "Cloud Providers", items: ["AWS", "Azure", "Google Cloud", "Oracle Cloud"] },
      { title: "Automation & DevOps", items: ["Terraform", "Ansible", "Jenkins", "Kubernetes", "Docker"] },
      { title: "Security Tools", items: ["Palo Alto", "Fortinet", "CrowdStrike", "Okta"] },
      { title: "Monitoring & Optimization", items: ["Datadog", "New Relic", "Prometheus", "Grafana"] }
    ],
    faq: [
      { question: "How long does a typical cloud migration take?", answer: "It depends on the number of systems and how they connect. The assessment gives you a timeline, including any planned downtime." },
      { question: "Can you work with our in-house IT team?", answer: "Yes. Your team is involved from the assessment onwards and takes part in each move." },
      { question: "Is cloud really secure?", answer: "Yes, when it's set up properly. Most cloud incidents come from configuration and access mistakes, so we check both continuously." }
    ],
    cta: "Planning a migration, or fixing one?"
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    metaDescription: "Risk assessment, security architecture, monitoring, compliance support and incident readiness.",
    keywords: ["Virtual Xcellence cybersecurity", "cybersecurity services", "digital security solutions", "threat protection", "cyber defense", "security consulting", "vulnerability assessment", "penetration testing", "security monitoring", "incident response", "cyber risk management", "data protection"],
    lead: "Risk assessment, security architecture, monitoring, compliance support and incident readiness.",
    topic: "cybersecurity",
    problems: {
      title: "The risks we see most often",
      intro: "We match the controls to the risks that matter for your organization.",
      items: ["Ransomware and phishing aimed at employees", "Cloud settings that leave critical data exposed", "Insiders or old accounts with too much access", "HIPAA, PCI DSS, GDPR or ISO requirements to meet", "No single view of how secure you are"]
    },
    offers: [
      {
        title: "Managed security",
        text: "Monitoring and threat detection with tools such as Splunk and QRadar.",
        items: ["Security operations monitoring", "Real-time threat intelligence", "Automated response workflows"]
      },
      {
        title: "Risk and compliance",
        text: "Find the gaps and rank them against the framework you follow.",
        items: ["Gap analysis against global standards (ISO 27001, NIST)", "Penetration testing & vulnerability assessments", "Data protection & privacy compliance"]
      },
      {
        title: "Cloud and infrastructure security",
        text: "Protection for AWS, Azure, Google Cloud and hybrid systems.",
        items: ["Cloud Security Posture Management (CSPM)", "Zero Trust access architecture", "Container & DevSecOps security"]
      },
      {
        title: "Identity and access",
        text: "The right people get in, and only as far as they need.",
        items: ["Multi-Factor Authentication (MFA)", "Privileged Access Management (PAM)", "Single Sign-On (SSO)"]
      },
      {
        title: "Incident response",
        text: "Contain an incident, recover and learn from it.",
        items: ["Agreed response times and escalation", "Digital forensics to trace root cause", "Business continuity planning"]
      }
    ],
    steps: {
      intro: "Assess, fix what matters first, then test it.",
      items: [
        { title: "Assess", text: "Understand your current security posture" },
        { title: "Protect", text: "Deploy safeguards and policies" },
        { title: "Detect", text: "Continuous monitoring for threats" },
        { title: "Respond", text: "Rapid containment of incidents" },
        { title: "Evolve", text: "Ongoing adaptation as threats grow" }
      ]
    },
    results: {
      title: "What to measure",
      text: "Useful security figures are specific: how many high-risk findings are open and for how long, how quickly incidents are contained, and how long recovery takes in a rehearsal.",
      more: "We report those rather than counting alerts."
    },
    usedFor: "We help organizations work towards HIPAA requirements in healthcare, PCI DSS in finance and retail, and national cybersecurity controls in government.",
    approach: ["Security has to work for the people using the system, or they will go around it. We design controls with that in mind.", "Monitoring hours, response times and escalation contacts are written into the agreement, so everyone knows what happens at 3 a.m."],
    tools: [
      { title: "SIEM & Monitoring", items: ["Splunk", "QRadar", "Elastic Security"] },
      { title: "Cloud Security", items: ["Prisma Cloud", "Azure Security Center", "AWS GuardDuty"] },
      { title: "IAM", items: ["Okta", "Microsoft Entra", "CyberArk"] },
      { title: "Endpoint Security", items: ["CrowdStrike", "SentinelOne"] }
    ],
    faq: [
      { question: "How quickly can you respond to a breach?", answer: "Monitoring hours and response times are set in your service agreement. Ask us for the options and what each one covers." },
      { question: "Do you offer compliance audits?", answer: "Yes. We help you prepare for frameworks such as GDPR, HIPAA, PCI DSS and ISO 27001. Certification itself comes from an independent assessor." },
      { question: "Can you secure hybrid environments?", answer: "Yes, including environments that combine the two." }
    ],
    cta: "Need to know where you stand?"
  },
  {
    slug: "consultation",
    title: "Technology Consultation",
    metaDescription: "Independent advice on technology strategy, architecture, products and suppliers.",
    keywords: ["Virtual Xcellence consultation", "digital transformation consulting", "technology advisory services", "business process re-engineering", "enterprise architecture consulting", "IT strategy consulting", "digital transformation roadmap", "cloud adoption consulting", "AI strategy consulting", "innovation consulting", "technology assessment", "legacy modernization consulting", "change management consulting", "digital strategy planning", "technology ROI optimization"],
    lead: "Independent advice on strategy, architecture, products and suppliers, written so your board can act on it.",
    topic: "advisory",
    problems: {
      title: "Decisions we're asked to help with",
      intro: "You bring the decision. We test the options and put our recommendation in writing.",
      items: ["The transformation roadmap isn't clear, or nobody owns it", "A past technology investment didn't pay back", "AI, cloud and automation options change faster than you can assess them", "IT spending and business goals have drifted apart", "One vendor has become too hard to leave"]
    },
    offers: [
      {
        title: "Transformation strategy",
        text: "Decide what to change, in which order and why.",
        items: ["Transformation roadmap design", "Process optimization & automation", "Innovation workshops and change management"]
      },
      {
        title: "Technology advice",
        text: "Assess, compare and choose the right products.",
        items: ["IT infrastructure assessment", "Cloud adoption consulting", "AI & automation strategy"]
      },
      {
        title: "Process redesign",
        text: "Find the waste before you automate it.",
        items: ["Process gap analysis", "Automation strategy with RPA/AI", "KPI-driven improvements"]
      },
      {
        title: "Architecture and integration",
        text: "Design systems that share data reliably.",
        items: ["Legacy modernization", "API-led integration strategies", "Hybrid IT roadmaps"]
      },
      {
        title: "Emerging technology",
        text: "A sober look at what is ready to use.",
        items: ["AI, IoT, Blockchain adoption planning", "Cybersecurity & risk management", "Sustainability consulting (Green IT, digital efficiency)"]
      }
    ],
    steps: {
      intro: "Short, focused stages that end in a decision.",
      items: [
        { title: "Assess", text: "Understand current IT & business landscape" },
        { title: "Strategize", text: "Define long-term goals & short-term wins" },
        { title: "Design", text: "Blueprint for digital transformation" },
        { title: "Implement", text: "Partner through rollout & change adoption" },
        { title: "Evolve", text: "Continuous improvement & scaling" }
      ]
    },
    results: {
      title: "What you get",
      text: "A clear recommendation, the options we rejected and why, and the cost and risk of each. You can act on it with us, with another supplier or on your own.",
      more: "Targets such as cost, delivery time or risk reduction are agreed at the start and used to judge the advice later."
    },
    usedFor: "Recent topics for buyers include patient systems in healthcare, digital banking in finance, service platforms in government and connected production in manufacturing.",
    approach: ["We tell you when the best answer is to change a process, use what you already have or do nothing yet.", "If we could also deliver the work we recommend, we say so openly, and we are happy for you to take the plan to tender."],
    tools: [
      { title: "Process Improvement", items: ["Lean Six Sigma", "BPMN"] },
      { title: "Enterprise Architecture", items: ["TOGAF", "Zachman"] },
      { title: "Cloud Strategy", items: ["AWS Well-Architected", "Azure CAF"] },
      { title: "Agile Consulting", items: ["Scrum", "SAFe", "DevOps"] }
    ],
    faq: [
      { question: "How do you ensure consulting delivers measurable results?", answer: "We define KPIs upfront (cost reduction, efficiency, revenue growth) and track progress." },
      { question: "Can you work alongside our existing IT vendors?", answer: "Yes. We can help you compare bids, review contracts and check progress." },
      { question: "Do you provide consulting only, or also execution?", answer: "Both, we consult, design, and can execute through our development and transformation teams." }
    ],
    cta: "Facing a decision you want tested?"
  },
  {
    slug: "fractional-cto",
    title: "Fractional CTO",
    metaDescription: "Part-time senior technology leadership for strategy, vendor decisions, architecture and team building.",
    keywords: ["Virtual Xcellence Fractional CTO", "fractional CTO services", "technology leadership consulting", "interim CTO services", "startup technology advisor", "CTO as a service", "technology strategy consulting", "product development oversight", "IT governance consulting", "technology roadmap planning", "vendor management consulting", "team leadership mentoring", "scaling technology infrastructure", "digital transformation leadership", "technology executive services"],
    lead: "Part-time senior technology leadership for strategy, vendor decisions, architecture and team building.",
    topic: "advisory",
    problems: {
      title: "Signs you need senior technology help",
      intro: "Choose the level that fits: weekly, monthly or for one project.",
      items: ["Nobody at leadership level owns technology", "IT spending and business strategy don't match", "The platform won't keep up with growth", "Early technology choices have locked you in", "Security and compliance risks have no owner"]
    },
    offers: [
      {
        title: "Strategy and roadmap",
        text: "A technology plan tied to business goals.",
        items: ["Long-term IT vision aligned with business goals", "Cloud adoption and digital transformation roadmaps", "Budgeting and cost optimization strategies"]
      },
      {
        title: "Product oversight",
        text: "Senior direction for what gets built.",
        items: ["MVP design & validation for startups", "Scaling SaaS platforms and enterprise solutions", "Agile development team management"]
      },
      {
        title: "Vendors and partners",
        text: "Better choices, contracts and supplier performance.",
        items: ["Vendor evaluation and negotiation", "Technology stack selection", "Outsourcing strategy & governance"]
      },
      {
        title: "Governance and compliance",
        text: "Clear rules for risk, data and security.",
        items: ["Cybersecurity oversight", "Compliance frameworks (ISO, GDPR, HIPAA)", "Data privacy & governance policies"]
      },
      {
        title: "Team leadership",
        text: "Interim leadership and coaching for your engineers.",
        items: ["Interim CTO role while recruiting permanent leadership", "Coaching internal teams on Agile, DevOps, and best practices", "Building a strong engineering culture"]
      }
    ],
    steps: {
      intro: "From first review to a steady leadership rhythm.",
      items: [
        { title: "Assess", text: "Understand current IT and business challenges" },
        { title: "Define", text: "Build a strategic roadmap" },
        { title: "Lead", text: "Provide executive-level guidance on projects" },
        { title: "Support", text: "Mentor internal teams, manage vendors" },
        { title: "Scale", text: "Ensure long-term growth and sustainability" }
      ]
    },
    results: {
      title: "What to expect",
      text: "A technology plan your board understands, clear ownership of technical decisions and fewer surprises from suppliers.",
      more: "We agree the first 90 days with you in writing, including the decisions that need to be made and who makes them."
    },
    usedFor: "This suits startups preparing for investment, mid-sized companies changing core systems, and larger companies between CTOs.",
    approach: ["You choose the person. See the CV, interview them and speak to a reference before anyone starts.", "Days per month, decision rights and notice period are set out in the contract."],
    tools: [
      { title: "Cloud & Infrastructure", items: ["AWS", "Azure", "GCP"] },
      { title: "Agile & DevOps", items: ["Scrum", "Kanban", "CI/CD Pipelines"] },
      { title: "Product Strategy", items: ["Design Thinking", "Lean Startup"] },
      { title: "Security & Compliance", items: ["NIST", "ISO", "HIPAA"] }
    ],
    faq: [
      { question: "How is a Fractional CTO different from a consultant?", answer: "A consultant advises; a Fractional CTO leads and executes like part of your executive team." },
      { question: "Can we scale up from Fractional CTO to full-time later?", answer: "Yes, our model adapts as your company grows." },
      { question: "Do you work with startups raising funding?", answer: "Yes. We prepare the technical part of your pitch and help you answer due diligence questions." }
    ],
    cta: "Need a CTO for a few days a month?"
  },
  {
    slug: "fractional-cfo",
    title: "Fractional CFO",
    metaDescription: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising.",
    keywords: ["Virtual Xcellence Fractional CFO", "fractional CFO services", "financial leadership consulting", "interim CFO services", "startup financial advisor", "CFO as a service", "financial planning consulting", "cash flow management", "fundraising support", "financial modeling", "compliance consulting", "M&A advisory", "investor relations", "financial forecasting", "working capital management"],
    lead: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising.",
    topic: "advisory",
    problems: {
      title: "Signs you need senior finance help",
      intro: "You get an experienced finance leader for the days you need, without a full-time hire.",
      items: ["You can't see far enough ahead to plan", "Cash flow surprises put operations at risk", "An investment round or acquisition is coming", "Tax and compliance rules differ between regions", "Growth plans aren't backed by a financial plan"]
    },
    offers: [
      {
        title: "Planning and analysis",
        text: "Forecasts and budgets you can run the business on.",
        items: ["Defining KPIs and financial dashboards", "Scenario modeling for growth decisions", "Budget planning and variance analysis"]
      },
      {
        title: "Cash flow",
        text: "See what is coming in, going out and tied up.",
        items: ["Debt and credit management strategies", "Vendor payment and collection strategies", "Working capital optimization"]
      },
      {
        title: "Fundraising",
        text: "Preparation for seed, Series A and later rounds.",
        items: ["Financial due diligence readiness", "Investor pitch and financial modeling support", "Valuation and term sheet analysis"]
      },
      {
        title: "Compliance and audit",
        text: "Records and policies ready for tax and audit.",
        items: ["Audit preparation and governance policies", "Risk assessment and mitigation frameworks", "Cross-border compliance support"]
      },
      {
        title: "Acquisitions and expansion",
        text: "Financial models for buying, merging or entering a market.",
        items: ["Valuation support and transaction advisory", "Market entry feasibility studies (esp. Middle East)", "Due diligence and integration planning"]
      }
    ],
    steps: {
      intro: "From first review to a steady monthly rhythm.",
      items: [
        { title: "Assess", text: "Review financial health and key pain points" },
        { title: "Plan", text: "Define short-term goals and long-term financial roadmap" },
        { title: "Execute", text: "Oversee accounting, reporting, and cash flow" },
        { title: "Scale", text: "Support fundraising, expansion, and strategic decisions" },
        { title: "Monitor", text: "Provide ongoing reporting and risk management" }
      ]
    },
    results: {
      title: "What to expect",
      text: "Reliable monthly figures, a cash forecast you can plan with and a clear view of what drives your margin.",
      more: "We agree the first 90 days with you in writing, including which reports you will have and when."
    },
    usedFor: "This suits startups preparing to raise money, growing companies that need financial discipline, larger companies between CFOs, and businesses expanding into the Middle East or North America.",
    approach: ["You choose the person. See the CV, interview them and speak to a reference before anyone starts.", "Days per month, decision rights and notice period are set out in the contract."],
    audience: [
      { title: "Startups", text: "Needing fundraising, investor-ready models" },
      { title: "SMEs", text: "Wanting to scale profitably with financial discipline" },
      { title: "Enterprises", text: "Requiring interim CFO during leadership transitions" },
      { title: "Global Expansions", text: "Companies entering the Middle East & North America" }
    ],
    tools: [
      { title: "Accounting & Finance Tools", items: ["QuickBooks", "Xero", "SAP", "Oracle NetSuite"] },
      { title: "Forecasting & Modeling", items: ["Excel Advanced Models", "Adaptive Insights"] },
      { title: "BI & Dashboards", items: ["Power BI", "Tableau", "Google Data Studio"] },
      { title: "Compliance & Audit", items: ["IFRS", "GAAP", "SOX Frameworks"] }
    ],
    faq: [
      { question: "How flexible is your engagement model?", answer: "We offer part-time, project-based, or interim CFO roles." },
      { question: "Do you work with investor-backed startups?", answer: "Yes. We help with financial models, investor reporting and preparation for due diligence." },
      { question: "Can you support cross-border compliance?", answer: "We can support expansion in the Middle East and North America, and work with local tax and legal advisers on regulation." }
    ],
    cta: "Need a finance leader for a few days a month?"
  },
  {
    slug: "business-transformation",
    title: "Business Transformation",
    metaDescription: "Process redesign, automation and change management, sequenced into a roadmap with owners, costs and decision points.",
    keywords: ["Virtual Xcellence business transformation", "digital transformation services", "business process automation", "digital process automation", "organizational change management", "AI integration services", "cloud modernization", "sustainability transformation", "green IT consulting", "digital culture building", "workflow orchestration", "predictive analytics", "change adoption frameworks", "digital-first transformation", "business model innovation"],
    lead: "Process redesign, automation and change management, sequenced into a roadmap with owners, costs and decision points.",
    topic: "advisory",
    problems: {
      title: "What usually holds companies back",
      intro: "Strategy, delivery and change management are planned together, so one doesn't stall the others.",
      items: ["Older processes slow every change down", "Separate systems hold different versions of the truth", "AI, automation and cloud projects don't connect to daily work", "Costs rise without a matching return", "Teams aren't involved early enough to support the change"]
    },
    offers: [
      {
        title: "Process automation",
        text: "Simplify a workflow first, then automate it.",
        items: ["Robotic Process Automation (RPA)", "AI-driven decision-making", "End-to-end workflow orchestration"]
      },
      {
        title: "Data and AI integration",
        text: "Put your data where decisions are made.",
        items: ["Predictive analytics and BI dashboards", "AI-powered customer experience personalization", "Industry-specific AI models (healthcare, finance, retail)"]
      },
      {
        title: "Cloud modernization",
        text: "Move to platforms that grow with you.",
        items: ["Cloud migration (AWS, Azure, GCP)", "Hybrid cloud and edge computing strategies", "Cost optimization and governance"]
      },
      {
        title: "Change management",
        text: "Help people adopt the new way of working.",
        items: ["Change adoption frameworks", "Employee reskilling and digital culture building", "Stakeholder alignment and governance"]
      },
      {
        title: "Sustainable IT",
        text: "Use less paper, energy and hardware.",
        items: ["Paperless office digitization", "Energy-efficient cloud and data centers", "Smart city and green IT consulting"]
      }
    ],
    steps: {
      intro: "Five stages, each ending in a decision to continue, change or stop.",
      items: [
        { title: "Assess", text: "Analyze current processes, culture, and systems" },
        { title: "Design", text: "Define target operating model" },
        { title: "Implement", text: "Deploy solutions (AI, cloud, automation)" },
        { title: "Adopt", text: "Drive people & process alignment" },
        { title: "Optimize", text: "Continuously improve for long-term ROI" }
      ]
    },
    results: {
      title: "What to measure",
      text: "Each change on the roadmap is tied to a figure you already track, such as cycle time, cost per transaction or days to launch.",
      more: "We record where that figure stands today and review it with you at every decision point. Work that is not moving it gets changed or stopped."
    },
    usedFor: "Typical programmes include digital patient records in healthcare, automated compliance reporting in finance, online citizen services in government, joined-up stores and e-commerce in retail, and connected production in manufacturing.",
    approach: ["Transformation programmes often fail on adoption, so training and communication are planned with the technology.", "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout."],
    tools: [
      { title: "Automation", items: ["UiPath", "Automation Anywhere", "Power Automate"] },
      { title: "Data & AI", items: ["TensorFlow", "PyTorch", "Azure AI", "OpenAI APIs"] },
      { title: "Cloud", items: ["AWS", "Azure", "GCP", "Oracle Cloud"] },
      { title: "BI & Analytics", items: ["Tableau", "Power BI", "Qlik"] },
      { title: "Change Management", items: ["Prosci ADKAR", "Agile Frameworks"] }
    ],
    faq: [
      { question: "How do you ensure employees adopt digital transformation?", answer: "We combine training, change management, and leadership alignment to reduce resistance." },
      { question: "Do you work only with large enterprises?", answer: "No, we work with startups, SMEs, governments, and enterprises alike." },
      { question: "How soon can we see ROI from transformation projects?", answer: "Typically within 6–12 months, depending on project scale." }
    ],
    cta: "Not sure which project should come first?"
  },
  {
    slug: "business-process-outsourcing",
    title: "Business Process Outsourcing",
    metaDescription: "Customer support, back-office operations and technical support from Virtual Xcellence, run to agreed service levels.",
    keywords: ["Virtual Xcellence BPO services", "business process outsourcing", "customer support outsourcing", "back-office operations", "sales lead generation", "technical support outsourcing", "AI-powered outsourcing", "conversational AI agents", "call center solutions", "data entry processing", "document management", "HR recruitment outsourcing", "telemarketing services", "helpdesk services", "cost-effective outsourcing", "scalable business operations", "multichannel support", "intelligent ticket routing", "customer behavior analytics"],
    lead: "Customer support, back-office work and technical support, run to service levels you agree in the contract.",
    topic: "advisory",
    problems: {
      title: "When outsourcing makes sense",
      intro: "You hand over the routine work and keep the control, the data and the reporting.",
      items: ["Support or back-office work grows faster than you can hire", "Volumes rise and fall with the season", "Costs climb while service quality stays the same", "Routine steps are still done by hand", "Security and privacy rules differ from process to process"]
    },
    offers: [
      {
        title: "Customer support",
        text: "Voice, email, chat and social media, handled by one team.",
        items: ["Inbound & Outbound Call Center Solutions", "Complaint Management & Resolution", "Customer Retention Programs"]
      },
      {
        title: "Back-office operations",
        text: "Data, documents, billing and HR administration.",
        items: ["Data Entry & Processing", "Document Management", "Billing, Accounting & Payroll Support", "HR & Recruitment Process Outsourcing"]
      },
      {
        title: "Sales and lead generation",
        text: "Outbound calling and appointment setting.",
        items: ["Appointment Scheduling", "Lead Qualification & Nurturing", "Upselling & Cross-Selling Campaigns"]
      },
      {
        title: "Technical support",
        text: "First and second-line helpdesk.",
        items: ["Remote IT Support", "Product Setup & Troubleshooting", "Knowledge Base & FAQ Development"]
      },
      {
        title: "AI-assisted support",
        text: "An AI agent answers first and passes the rest to people.",
        items: ["Intelligent Ticket Routing & Automation", "Customer Behavior Insights & Predictive Analytics"]
      }
    ],
    steps: {
      intro: "A phased handover, so service to your customers continues throughout.",
      items: [
        { title: "Assess", text: "Analyze your current operations and identify outsourcing opportunities" },
        { title: "Design", text: "Create tailored BPO solutions aligned with your business needs" },
        { title: "Implement", text: "Deploy scalable teams and technology-driven processes" },
        { title: "Optimize", text: "Continuously improve efficiency and service quality" },
        { title: "Scale", text: "Grow your operations with flexible, on-demand support" }
      ]
    },
    results: {
      title: "What you should see",
      text: "Outsourcing should give you predictable cost, agreed response times and more attention for your core work. We report on all three every month.",
      more: "Current volumes, response times and cost per case are recorded before the handover, so you can see whether the service is better."
    },
    usedFor: "We support patient enquiries and medical billing in healthcare, customer service in finance, order processing in retail, technical support in technology companies and administrative work in government.",
    approach: ["We document each process before we take it over, simplify it where we can, then automate the routine parts.", "You keep access to the data, the procedures and the reporting, so moving the work back in-house stays possible."],
    tools: [
      { title: "Customer Support", items: ["Zendesk", "Freshdesk", "Intercom", "LiveChat"] },
      { title: "Communication", items: ["Twilio", "RingCentral", "Slack", "Microsoft Teams"] },
      { title: "CRM & Sales", items: ["Salesforce", "HubSpot", "Pipedrive", "Zoho CRM"] },
      { title: "AI & Automation", items: ["Dialogflow", "IBM Watson", "Microsoft Bot Framework", "Rasa"] },
      { title: "Analytics & Reporting", items: ["Google Analytics", "Tableau", "Power BI"] }
    ],
    faq: [
      { question: "What types of business processes can you outsource?", answer: "We handle customer support, back-office operations, sales & lead generation, technical support, and AI-powered solutions across multiple industries." },
      { question: "How do you ensure data security and compliance?", answer: "We agree access rules, data handling and audit rights with you before the handover, and work inside your systems where possible." },
      { question: "Can you scale your services based on our business needs?", answer: "Yes, we provide flexible, on-demand workforce solutions that can scale up or down based on your business cycles and requirements." },
      { question: "What makes your BPO services technology-driven?", answer: "We use automation for routine steps and keep people on the cases that need judgement." }
    ],
    cta: "Which process takes too much of your time?"
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

import type { Question, TitledList } from "./services";

export interface Industry {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  lead: string;
  /** One line for the overview page. */
  summary: string;
  /** Two sentences: the pressure on the sector, then what we do about it. */
  overview: [string, string];
  challenges: string[];
  aims?: string[];
  offers: { title: string; text: string; items: string[] }[];
  tools?: TitledList[];
  faq?: Question[];
}

/** One entry per /industries page. */
export const industries: Industry[] = [
  {
    slug: "finance",
    title: "Finance",
    metaDescription: "Digital banking, payments, fraud control and compliance reporting for banks and financial service providers.",
    keywords: ["Virtual Xcellence financial services", "fintech solutions", "digital banking platforms", "payment processing systems", "financial technology consulting", "banking software development", "financial data analytics", "regulatory compliance solutions", "blockchain financial services", "mobile banking apps", "financial cybersecurity", "trading platform development", "wealth management software", "insurance technology", "financial AI solutions"],
    lead: "Digital banking, payments, fraud control and compliance reporting for banks and financial service providers.",
    summary: "Digital banking, payments, fraud control and compliance reporting.",
    overview: ["Banks and financial service providers have to improve digital services while meeting strict security and reporting rules.", "We help modernize one part at a time, with controls documented as we go."],
    challenges: ["Meeting strict regulatory compliance requirements (SOX, PCI-DSS, GDPR)", "Ensuring robust cybersecurity and fraud prevention", "Modernizing legacy banking systems and infrastructure", "Giving customers consistent digital service", "Managing complex risk assessment and reporting"],
    aims: ["Enhanced customer satisfaction and digital engagement", "Lower cost for routine processing", "Improved fraud detection and risk management", "Streamlined compliance and regulatory reporting"],
    offers: [
      {
        title: "Digital banking",
        text: "Secure mobile and online banking.",
        items: ["Secure mobile banking applications", "Online banking portals with advanced features"]
      },
      {
        title: "Payments",
        text: "Gateways, wallets and processing.",
        items: ["Payment gateway integration and processing", "Digital wallet and cryptocurrency solutions"]
      },
      {
        title: "Risk and compliance",
        text: "Fraud detection and automated reporting.",
        items: ["Automated compliance monitoring and reporting", "AI-powered fraud detection and prevention"]
      },
      {
        title: "Customer analytics",
        text: "A clearer view of what customers need.",
        items: ["Customer behavior analytics and insights", "Personalized financial product recommendations"]
      },
      {
        title: "Core banking",
        text: "Modernize and connect core systems.",
        items: ["Core banking system modernization", "Third-party API integration and management"]
      }
    ],
    tools: [
      { title: "Banking Platforms", items: ["Core Banking Systems", "Payment Gateways", "Blockchain"] },
      { title: "AI/ML", items: ["TensorFlow", "PyTorch", "Fraud Detection APIs"] },
      { title: "Cloud & Security", items: ["AWS Financial Services", "Azure Financial Services", "End-to-End Encryption"] },
      { title: "Compliance & Security", items: ["PCI-DSS Compliance", "SOX Compliance", "Multi-Factor Authentication"] },
      { title: "Mobile & Web", items: ["React Native", "Progressive Web Apps"] }
    ],
    faq: [
      { question: "How do you ensure PCI-DSS compliance in financial solutions?", answer: "We design so that card data stays out of your systems wherever possible, which reduces what PCI DSS applies to. We then document the controls for your assessor." },
      { question: "Can you integrate with existing banking core systems?", answer: "Yes, through the interfaces your core banking vendor supports." },
      { question: "Do you provide mobile banking app development?", answer: "Yes. We build mobile banking applications with features like account management, payments, and financial planning tools." },
      { question: "How do you handle financial data security and compliance?", answer: "We use encryption, multi-factor authentication, least-privilege access and audit logs, and map them to the regulations that apply to you." }
    ]
  },
  {
    slug: "retail",
    title: "Retail & E-commerce",
    metaDescription: "Commerce platforms, inventory, demand forecasting and customer service across stores and online.",
    keywords: ["Virtual Xcellence retail ecommerce", "e-commerce platform development", "omnichannel retail solutions", "digital commerce technology", "retail technology consulting", "e-commerce software development", "customer experience optimization", "inventory management systems", "payment processing solutions", "retail analytics", "mobile commerce apps", "retail automation", "e-commerce cybersecurity", "personalization engines", "retail AI solutions"],
    lead: "Commerce platforms, inventory, demand forecasting and customer service across stores and online.",
    summary: "Commerce platforms, inventory, demand forecasting and customer service.",
    overview: ["Retailers have to keep stock, prices and customer service consistent across stores, websites and marketplaces.", "We connect those channels and use the data to plan better."],
    challenges: ["Keeping service consistent across channels", "Managing complex inventory across multiple channels", "Personalizing customer interactions at scale", "Ensuring secure payment processing and PCI compliance", "Optimizing supply chain and logistics operations"],
    aims: ["Increased conversion rates and customer satisfaction", "Lower stock-holding and handling costs", "Enhanced personalization leading to higher customer lifetime value", "Streamlined inventory management and reduced stockouts"],
    offers: [
      {
        title: "E-commerce",
        text: "Online stores and marketplaces.",
        items: ["Custom e-commerce website development", "Multi-vendor marketplace solutions"]
      },
      {
        title: "One view of stock and customers",
        text: "The same answer in store, on the web and on the phone.",
        items: ["Unified customer data platforms", "Cross-channel inventory management systems"]
      },
      {
        title: "Personalization",
        text: "Recommendations based on real behaviour.",
        items: ["Recommendation engines and personalization", "Customer behavior analytics and insights"]
      },
      {
        title: "Mobile shopping",
        text: "Native apps and fast web apps.",
        items: ["Native and cross-platform mobile apps", "Progressive Web App (PWA) solutions"]
      },
      {
        title: "Payments and security",
        text: "Safe checkout with fraud checks.",
        items: ["Secure payment gateway integration", "Fraud detection and prevention systems"]
      }
    ],
    tools: [
      { title: "E-commerce Platforms", items: ["Shopify", "Magento", "WooCommerce"] },
      { title: "AI/ML", items: ["TensorFlow", "PyTorch", "Recommendation APIs"] },
      { title: "Cloud & Infrastructure", items: ["AWS Commerce", "Google Cloud"] },
      { title: "Payment & Security", items: ["Stripe", "PayPal", "PCI-DSS compliance"] },
      { title: "Mobile Development", items: ["React Native", "Flutter"] }
    ],
    faq: [
      { question: "How do you create omnichannel retail experiences?", answer: "We develop integrated solutions that connect online and offline channels, so stock, prices and customer history match on web, mobile and in store." },
      { question: "Can you integrate with existing e-commerce platforms?", answer: "Yes. We work with Shopify, Magento, WooCommerce and custom platforms." },
      { question: "Do you provide mobile commerce app development?", answer: "Yes. We build native and cross-platform shopping apps with features like product catalogs, secure payments, and personalized shopping experiences." },
      { question: "How do you handle retail data security and PCI compliance?", answer: "We use an established payment provider so card data doesn't pass through your systems, and protect customer data with encryption and access controls." }
    ]
  },
  {
    slug: "manufacturing",
    title: "Industrial & Manufacturing",
    metaDescription: "Predictive maintenance, quality control, connected equipment and supply chain systems.",
    keywords: ["Virtual Xcellence manufacturing", "Industry 4.0 solutions", "smart factory automation", "IoT manufacturing", "manufacturing technology consulting", "production optimization", "predictive maintenance", "manufacturing software development", "supply chain automation", "quality control systems", "manufacturing data analytics", "robotic process automation", "manufacturing cybersecurity", "digital twin solutions", "manufacturing AI"],
    lead: "Predictive maintenance, quality control, connected equipment and supply chain systems.",
    summary: "Predictive maintenance, quality control and supply chain systems.",
    overview: ["Manufacturers need less unplanned downtime, steadier quality and better use of the data their equipment already produces.", "We connect new tools to existing machines and systems."],
    challenges: ["Implementing Industry 4.0 and smart factory technologies", "Optimizing production efficiency and reducing downtime", "Ensuring quality control and compliance standards", "Managing complex supply chain operations", "Integrating legacy systems with modern technology"],
    aims: ["Less unplanned equipment downtime", "Improved production efficiency and throughput", "Enhanced quality control and defect reduction", "Optimized supply chain and inventory management"],
    offers: [
      {
        title: "Connected factory",
        text: "Sensors and equipment data in one place.",
        items: ["IoT sensor networks for real-time monitoring", "Connected equipment and production line automation"]
      },
      {
        title: "Predictive maintenance",
        text: "Spot a failure before it stops the line.",
        items: ["AI-powered equipment failure prediction", "Maintenance scheduling optimization"]
      },
      {
        title: "Quality control",
        text: "Cameras and data that catch defects early.",
        items: ["Automated quality inspection using computer vision", "Real-time quality monitoring and reporting"]
      },
      {
        title: "Supply chain",
        text: "See stock and movement end to end.",
        items: ["End-to-end supply chain visibility", "Automated inventory optimization"]
      },
      {
        title: "Production planning",
        text: "Schedules that match capacity.",
        items: ["AI-driven production scheduling", "Resource allocation and capacity planning"]
      }
    ],
    tools: [
      { title: "IoT & Sensors", items: ["Industrial IoT", "Edge Computing", "Sensor Networks"] },
      { title: "AI/ML", items: ["TensorFlow", "PyTorch", "Computer Vision"] },
      { title: "Cloud & Analytics", items: ["AWS IoT", "Azure IoT", "Time Series Analytics"] },
      { title: "Automation", items: ["PLC Integration", "SCADA Systems", "RPA for Manufacturing"] },
      { title: "Security", items: ["Industrial Cybersecurity", "Network Segmentation"] }
    ],
    faq: [
      { question: "How do you implement Industry 4.0 solutions in manufacturing?", answer: "We help manufacturers implement Industry 4.0 by integrating IoT sensors, AI-powered analytics, and automation systems to create smart, connected production facilities." },
      { question: "Can you integrate with existing manufacturing equipment?", answer: "Yes. We usually add sensors or gateways to existing equipment before recommending a replacement." },
      { question: "Do you provide predictive maintenance solutions?", answer: "Yes. Predictive maintenance needs enough failure history to learn from, so we check your data first." },
      { question: "How do you ensure manufacturing data security?", answer: "We implement comprehensive security measures including network segmentation, data encryption, and access controls to protect your manufacturing data and intellectual property." }
    ]
  },
  {
    slug: "government",
    title: "Government",
    metaDescription: "Online public services, document handling and secure hosting for government organizations.",
    keywords: [],
    lead: "Online public services, faster document handling and hosting that meets national rules.",
    summary: "Online services, document handling and secure hosting.",
    overview: ["Public services have to work for everyone, protect sensitive data and stand up to scrutiny.", "We start with a contained pilot, so you can check our work before anything critical is involved."],
    challenges: ["Citizens repeat the same information to several departments", "Applications arrive on paper or as scans and are typed in by hand", "Data must stay in the country and on approved infrastructure", "Services have to work for everyone, in more than one language"],
    offers: [
      {
        title: "Digital public services",
        text: "Applications, bookings and status updates that work on a phone and meet accessibility standards.",
        items: []
      },
      {
        title: "Document processing",
        text: "Reading and routing forms, with unclear cases sent to an officer.",
        items: []
      },
      {
        title: "Knowledge search",
        text: "Staff find the current policy or procedure, with its source, according to their access rights.",
        items: []
      },
      {
        title: "Systems integration",
        text: "Data shared between departments under agreed rules and logged.",
        items: []
      },
      {
        title: "Secure hosting",
        text: "On-premises or in-country cloud designs matched to your data classification.",
        items: []
      },
      {
        title: "Skills transfer",
        text: "Training and documentation so your own team can run the service.",
        items: []
      }
    ]
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    metaDescription: "Patient systems, telemedicine, scheduling and secure data handling for healthcare providers.",
    keywords: ["Virtual Xcellence healthcare", "healthcare technology solutions", "digital health transformation", "AI healthcare applications", "patient management systems", "healthcare automation", "medical software development", "healthcare data analytics", "telemedicine solutions", "healthcare data security", "healthcare cloud solutions", "medical device integration", "healthcare cybersecurity", "electronic health records", "healthcare AI consulting"],
    lead: "Patient systems, telemedicine, scheduling and secure data handling for healthcare providers.",
    summary: "Patient systems, telemedicine, scheduling and secure data handling.",
    overview: ["Healthcare providers have to protect patient data, connect systems that were never designed to work together and reduce time spent on paperwork.", "Clinical decisions stay with clinicians."],
    challenges: ["Rising patient expectations for digital-first engagement", "Strict compliance requirements (HIPAA, PHIPA, GDPR)", "Inefficient manual processes & paper-based workflows", "Data silos limiting care coordination", "Cybersecurity risks targeting sensitive health data"],
    aims: ["Improved patient care delivery & satisfaction", "Less manual scheduling and data entry", "Stronger compliance posture & reduced data breach risks", "Better decision-making with real-time insights"],
    offers: [
      {
        title: "Clinical decision support",
        text: "Tools that inform clinicians, who make the decision.",
        items: ["ML models for early disease detection & risk stratification", "AI-assisted imaging & lab analysis"]
      },
      {
        title: "Patient access",
        text: "Appointments, prescriptions and billing in one portal.",
        items: ["Mobile patient portals for appointments, prescriptions, billing", "AI assistants for routine patient queries"]
      },
      {
        title: "Health data and planning",
        text: "Dashboards and forecasts for managers.",
        items: ["Predictive analytics for disease outbreaks & resource allocation", "Real-time dashboards for clinical & operational insights"]
      },
      {
        title: "Telemedicine",
        text: "Secure video visits and remote monitoring.",
        items: ["Secure video consultation platforms", "IoT-enabled wearable integration for chronic disease management"]
      },
      {
        title: "Security and compliance",
        text: "Hosting and controls for sensitive records.",
        items: ["Data encryption, access control, and audit trails", "Cloud hosting designed for HIPAA and PHIPA requirements"]
      }
    ],
    tools: [
      { title: "AI/ML", items: ["TensorFlow", "PyTorch", "OpenAI APIs"] },
      { title: "Cloud", items: ["Microsoft Azure Health Cloud", "Google Cloud Healthcare API"] },
      { title: "EHR/EMR Integration", items: ["HL7", "FHIR standards"] },
      { title: "Cybersecurity", items: ["SOC2 frameworks", "Zero-Trust architecture"] },
      { title: "Automation", items: ["RPA for claims & billing processes"] }
    ],
    faq: [
      { question: "How do you ensure HIPAA compliance in healthcare solutions?", answer: "HIPAA covers how your whole organization handles health data, so software alone can't make you compliant. We design for its requirements, including encryption, access control and audit trails, and document how each is met." },
      { question: "Can you integrate with existing EHR systems?", answer: "Yes, through the interfaces those systems support. We confirm what your vendor allows before quoting." },
      { question: "Do you provide telemedicine platform development?", answer: "Yes. We build telemedicine platforms with video conferencing, appointment scheduling, and patient management features." },
      { question: "How do you handle healthcare data security?", answer: "We implement multi-layered security including encryption, secure APIs, regular security audits, and compliance with healthcare data protection standards." }
    ]
  },
  {
    slug: "education",
    title: "Education",
    metaDescription: "Learning platforms, virtual classrooms and administration systems that staff and students can use without training.",
    keywords: ["Virtual Xcellence education", "EdTech solutions", "learning management systems", "virtual classroom platforms", "educational technology consulting", "online learning platforms", "student information systems", "educational software development", "learning analytics", "educational AI solutions", "school management systems", "educational cybersecurity", "digital learning tools", "educational data analytics", "e-learning platforms"],
    lead: "Learning platforms, virtual classrooms and administration systems that staff and students can use without training.",
    summary: "Learning platforms, virtual classrooms and administration systems.",
    overview: ["Schools, universities and training providers have to support remote and in-person learning while administration grows.", "We build and connect the systems behind both."],
    challenges: ["Adapting to hybrid and remote learning environments", "Ensuring student data privacy and FERPA compliance", "Managing diverse learning styles and accessibility needs", "Integrating technology with existing educational systems", "Measuring and improving learning outcomes effectively"],
    aims: ["Enhanced student engagement and learning outcomes", "Less time spent on administration", "Improved accessibility for diverse learning needs", "Better data-driven insights for educational decision-making"],
    offers: [
      {
        title: "Learning platforms",
        text: "Virtual classrooms and progress tracking.",
        items: ["Interactive virtual classroom platforms with video conferencing", "AI-powered learning analytics and progress tracking"]
      },
      {
        title: "Student administration",
        text: "Records and enrolment without re-keying.",
        items: ["Comprehensive student information management", "Automated enrollment and academic record keeping"]
      },
      {
        title: "Mobile and accessible learning",
        text: "Courses that work for every student, on any device.",
        items: ["Cross-platform mobile learning applications", "Accessibility features for diverse learning needs"]
      },
      {
        title: "Assessment",
        text: "Automated grading and outcome reports.",
        items: ["Automated grading and feedback systems", "Learning outcome analytics and reporting"]
      },
      {
        title: "Content and collaboration",
        text: "Create, share and work together online.",
        items: ["Digital content creation and distribution platforms", "Collaborative learning and project management tools"]
      }
    ],
    tools: [
      { title: "Learning Platforms", items: ["Moodle", "Canvas LMS", "Blackboard"] },
      { title: "AI/ML", items: ["TensorFlow", "PyTorch", "OpenAI APIs"] },
      { title: "Cloud", items: ["AWS Education", "Google Workspace"] },
      { title: "Security & Compliance", items: ["FERPA compliance", "Data encryption"] },
      { title: "Mobile Development", items: ["React Native", "Flutter"] }
    ],
    faq: [
      { question: "How do you create engaging virtual learning experiences?", answer: "We develop interactive virtual classroom platforms with features like video conferencing, real-time collaboration tools, and AI-powered learning analytics to enhance student engagement." },
      { question: "Can you integrate with existing school management systems?", answer: "Yes, through the interfaces your current system supports." },
      { question: "Do you provide mobile learning app development?", answer: "Yes. We build mobile learning applications that let students read course materials, join discussions and complete assignments on any device." },
      { question: "How do you ensure student data privacy and FERPA compliance?", answer: "We use encryption, role-based access and audit logs, and design around the privacy law that applies to you, such as FERPA." }
    ]
  }
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

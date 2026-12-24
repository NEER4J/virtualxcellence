import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'
import Breadcrumb from "@/components/AiAgency/common/Breadcrumb";

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'
import ServiceChallengeSection, { ServiceSection, BusinessImpactSection, IndustryApplicationsSection, WhyWorkWithUsSection } from "@/components/Services/ServiceSection";
import ServiceProcessSection from "@/components/Services/ProcessSection";
import ServiceToolsSection from "@/components/Services/ToolsSection";
import ServiceFaqSection from "@/components/Services/FaqSection";
import FooterSection from "@/components/Home/FooterSection";

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/services/consultation', {
    title: "Technology Consultation | Virtual Xcellence",
    description: "Independent advice on technology strategy, architecture, products and suppliers.",
    keywords: [
      "Virtual Xcellence consultation",
      "digital transformation consulting",
      "technology advisory services",
      "business process re-engineering",
      "enterprise architecture consulting",
      "IT strategy consulting",
      "digital transformation roadmap",
      "cloud adoption consulting",
      "AI strategy consulting",
      "innovation consulting",
      "technology assessment",
      "legacy modernization consulting",
      "change management consulting",
      "digital strategy planning",
      "technology ROI optimization",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/consultation"
  });
}

const ConsultationPage = (): ReactElement => {
  // Challenge Data for Consultation
  const challengeData = {
    subtitle: "",
    title: "Challenges Businesses Face",
    description: "Virtual Xcellence bridges these gaps with end-to-end consulting, from vision to execution.",
    challenges: [
      "Lack of clarity in digital transformation roadmaps",
      "High cost of failed technology investments",
      "Rapidly changing tech trends (AI, cloud, automation)",
      "Difficulty in aligning IT with business goals",
      "Vendor dependency and poor ROI on past projects",
    ],
  };

  // Service Data for Consultation
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Consultation Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Digital Transformation Strategy",
        description: "Helping organizations reimagine processes, people, and platforms.",
        items: [
          "Transformation roadmap design",
          "Process optimization & automation",
          "Innovation workshops and change management"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/consultation/transform.png"
      },
      {
        id: 2,
        number: "02",
        title: "Technology Advisory",
        description: "Evaluating, selecting, and implementing the right technologies.",
        items: [
          "IT infrastructure assessment",
          "Cloud adoption consulting",
          "AI & automation strategy"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/consultation/tech-advisory.png"
      },
      {
        id: 3,
        number: "03",
        title: "Business Process Re-engineering (BPR)",
        description: "Re-designing workflows to increase efficiency and reduce cost.",
        items: [
          "Process gap analysis",
          "Automation strategy with RPA/AI",
          "KPI-driven improvements"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/consultation/business-process.png"
      },
      {
        id: 4,
        number: "04",
        title: "Enterprise Architecture & Integration",
        description: "Ensuring technology systems share data reliably.",
        items: [
          "Legacy modernization",
          "API-led integration strategies",
          "Hybrid IT roadmaps"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/consultation/enterprise-architecutre.png"
      },
      {
        id: 5,
        number: "05",
        title: "Innovation & Future-Readiness",
        description: "Advisory on emerging technologies and market disruptions.",
        items: [
          "AI, IoT, Blockchain adoption planning",
          "Cybersecurity & risk management",
          "Sustainability consulting (Green IT, digital efficiency)"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/consultation/transform.png"
      }
    ]
  };

  // Process Data for Consultation
  const processData = [
    {
      title: "Assess",
      text: "Understand current IT & business landscape",
      number: "01"
    },
    {
      title: "Strategize", 
      text: "Define long-term goals & short-term wins",
      number: "02"
    },
    {
      title: "Design",
      text: "Blueprint for digital transformation",
      number: "03"
    },
    {
      title: "Implement",
      text: "Partner through rollout & change adoption",
      number: "04"
    },
    {
      title: "Evolve",
      text: "Continuous improvement & scaling",
      number: "05"
    }
  ];


  // Tools Data for Consultation
  const toolsData = [
    {
      title: "Process Improvement",
      tools: [
        { name: "Lean Six Sigma", icon: "/assets/imgs/tools/lean-six-sigma.png" },
        { name: "BPMN", icon: "/assets/imgs/tools/bpnm.png" }
      ]
    },
    {
      title: "Enterprise Architecture", 
      tools: [
        { name: "TOGAF", icon: "/assets/imgs/tools/togaf.png" },
        { name: "Zachman", icon: "/assets/imgs/tools/zachman.png" }
      ]
    },
    {
      title: "Cloud Strategy",
      tools: [
        { name: "AWS Well-Architected", icon: "/assets/imgs/tools/aws-well-architected.png" },
        { name: "Azure CAF", icon: "/assets/imgs/tools/azure-caf.png" }
      ]
    },
    {
      title: "Agile Consulting",
      tools: [
        { name: "Scrum", icon: "/assets/imgs/tools/scrum.png" },
        { name: "SAFe", icon: "/assets/imgs/tools/safe.png" },
        { name: "DevOps", icon: "/assets/imgs/tools/devops.png" }
      ]
    }
  ];

  // Business Impact Data for Consultation
  const businessImpactData = {
    title: "What you get",
    description: "A clear recommendation, the options we rejected and why, and the cost and risk of each. You can act on it with us, with another supplier or on your own.",
    description2: "Targets such as cost, delivery time or risk reduction are agreed at the start and used to judge the advice later.",
  };

  // Industry Applications Data for Consultation
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "Recent topics for buyers include patient systems in healthcare, digital banking in finance, service platforms in government and connected production in manufacturing.",
  };

  // Why Work With Us Data for Consultation
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "We tell you when the best answer is to change a process, use what you already have or do nothing yet.",
    description2: "If we could also deliver the work we recommend, we say so openly, and we are happy for you to take the plan to tender.",
  };

  // FAQ Data for Consultation
  const faqData = [
    {
      question: "How do you ensure consulting delivers measurable results?",
      answer: "We define KPIs upfront (cost reduction, efficiency, revenue growth) and track progress.",
    },
    {
      question: "Can you work alongside our existing IT vendors?",
      answer: "Yes. We can help you compare bids, review contracts and check progress.",
    },
    {
      question: "Do you provide consulting only, or also execution?",
      answer: "Both, we consult, design, and can execute through our development and transformation teams.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Technology Consultation"
            subtext="Independent advice on strategy, architecture, products and suppliers, written so your board can act on it."
            trail={[{ label: "Solutions", href: "/solutions" }, { label: "Technology Advisory & Managed Services", href: "/solutions/advisory-managed-services" }]}
          />
          <ServiceChallengeSection 
            challengeData={challengeData} 
          />
          <ServiceSection serviceData={serviceData} />
          <BusinessImpactSection 
            impactData={businessImpactData} 
          />
          <ServiceProcessSection 
            processData={processData}
            sectionTitle="Our Consulting Approach"
            sectionSubtitle="Short, focused stages that end in a decision"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
          <ServiceToolsSection 
            toolsData={toolsData}
            sectionTitle="Tools & Frameworks We Use"
          />
          <WhyWorkWithUsSection 
            whyWorkWithUsData={whyWorkWithUsData} 
          />
          <ServiceFaqSection 
            faqData={faqData}
            type={2}
            sectionTitle="Consultation FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Facing a decision you want tested?"
          buttonLink="/contact?topic=advisory"
        />
    </div>
  );
};

export default ConsultationPage;

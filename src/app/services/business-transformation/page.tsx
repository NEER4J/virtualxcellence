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
  return createRuntimePageMetadata('/services/business-transformation', {
    title: "Business Transformation | Virtual Xcellence",
    description: "Process redesign, automation and change management, sequenced into a roadmap with owners, costs and decision points.",
    keywords: [
      "Virtual Xcellence business transformation",
      "digital transformation services",
      "business process automation",
      "digital process automation",
      "organizational change management",
      "AI integration services",
      "cloud modernization",
      "sustainability transformation",
      "green IT consulting",
      "digital culture building",
      "workflow orchestration",
      "predictive analytics",
      "change adoption frameworks",
      "digital-first transformation",
      "business model innovation",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/business-transformation"
  });
}

const BusinessTransformationPage = (): ReactElement => {
  // Challenge Data for Business Transformation
  const challengeData = {
    subtitle: "",
    title: "The Challenges Businesses Face",
    description: "Our Business Transformation framework combines strategy, execution, and change management to deliver measurable impact.",
    challenges: [
      "Legacy processes slowing down agility",
      "Fragmented systems creating inefficiencies",
      "Difficulty integrating AI, automation, and cloud technologies",
      "Rising costs without proportional returns",
      "Resistance to organizational change",
    ],
  };

  // Service Data for Business Transformation
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Business Transformation Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Digital Process Automation",
        description: "Reimagine workflows with intelligent automation.",
        items: [
          "Robotic Process Automation (RPA)",
          "AI-driven decision-making",
          "End-to-end workflow orchestration"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-transformation/digital-process.png"
      },
      {
        id: 2,
        number: "02",
        title: "Data & AI Integration",
        description: "Make data a competitive advantage.",
        items: [
          "Predictive analytics and BI dashboards",
          "AI-powered customer experience personalization",
          "Industry-specific AI models (healthcare, finance, retail)"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-transformation/data-ai-integration.png"
      },
      {
        id: 3,
        number: "03",
        title: "Cloud & Infrastructure Modernization",
        description: "Scale your business on resilient platforms.",
        items: [
          "Cloud migration (AWS, Azure, GCP)",
          "Hybrid cloud and edge computing strategies",
          "Cost optimization and governance"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-transformation/cloud.png"
      },
      {
        id: 4,
        number: "04",
        title: "Organizational Change Management",
        description: "Ensure people and processes evolve with technology.",
        items: [
          "Change adoption frameworks",
          "Employee reskilling and digital culture building",
          "Stakeholder alignment and governance"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-transformation/organizational.png"
      },
      {
        id: 5,
        number: "05",
        title: "Sustainability & Green Transformation",
        description: "Future-proof your business with sustainable IT.",
        items: [
          "Paperless office digitization",
          "Energy-efficient cloud and data centers",
          "Smart city and green IT consulting"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-transformation/sustainability.png"
      }
    ]
  };

  // Process Data for Business Transformation
  const processData = [
    {
      title: "Assess",
      text: "Analyze current processes, culture, and systems",
      number: "01"
    },
    {
      title: "Design", 
      text: "Define target operating model",
      number: "02"
    },
    {
      title: "Implement",
      text: "Deploy solutions (AI, cloud, automation)",
      number: "03"
    },
    {
      title: "Adopt",
      text: "Drive people & process alignment",
      number: "04"
    },
    {
      title: "Optimize",
      text: "Continuously improve for long-term ROI",
      number: "05"
    }
  ];


  // Tools Data for Business Transformation
  const toolsData = [
    {
      title: "Automation",
      tools: [
        { name: "UiPath", icon: "/assets/imgs/tools/uipath.png" },
        { name: "Automation Anywhere", icon: "/assets/imgs/tools/automation-anywhere.png" },
        { name: "Power Automate", icon: "/assets/imgs/tools/power-automate.png" }
      ]
    },
    {
      title: "Data & AI", 
      tools: [
        { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
        { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
        { name: "Azure AI", icon: "/assets/imgs/tools/azure.png" },
        { name: "OpenAI APIs", icon: "/assets/imgs/tools/openai.png" }
      ]
    },
    {
      title: "Cloud",
      tools: [
        { name: "AWS", icon: "/assets/imgs/tools/aws.png" },
        { name: "Azure", icon: "/assets/imgs/tools/azure.png" },
        { name: "GCP", icon: "/assets/imgs/tools/google-cloude.png" },
        { name: "Oracle Cloud", icon: "/assets/imgs/tools/oracle-cloud.png" }
      ]
    },
    {
      title: "BI & Analytics",
      tools: [
        { name: "Tableau", icon: "/assets/imgs/tools/tableau.png" },
        { name: "Power BI", icon: "/assets/imgs/tools/power=bi.png" },
        { name: "Qlik", icon: "/assets/imgs/tools/qlik.png" }
      ]
    },
    {
      title: "Change Management",
      tools: [
        { name: "Prosci ADKAR", icon: "/assets/imgs/tools/prosci-adkar.png" },
        { name: "Agile Frameworks", icon: "/assets/imgs/tools/agile-frameworks.png" }
      ]
    }
  ];

  // Business Impact Data for Business Transformation
  const businessImpactData = {
    title: "What to measure",
    description: "Each change on the roadmap is tied to a figure you already track, such as cycle time, cost per transaction or days to launch.",
    description2: "We record where that figure stands today and review it with you at every decision point. Work that is not moving it gets changed or stopped.",
  };

  // Industry Applications Data for Business Transformation
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "Typical programmes include digital patient records in healthcare, automated compliance reporting in finance, online citizen services in government, joined-up stores and e-commerce in retail, and connected production in manufacturing.",
  };

  // Why Work With Us Data for Business Transformation
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "Transformation programmes often fail on adoption, so training and communication are planned with the technology.",
    description2: "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout.",
  };

  // FAQ Data for Business Transformation
  const faqData = [
    {
      question: "How do you ensure employees adopt digital transformation?",
      answer: "We combine training, change management, and leadership alignment to reduce resistance.",
    },
    {
      question: "Do you work only with large enterprises?",
      answer: "No, we work with startups, SMEs, governments, and enterprises alike.",
    },
    {
      question: "How soon can we see ROI from transformation projects?",
      answer: "Typically within 6–12 months, depending on project scale.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Business Transformation"
            subtext="Process redesign, automation and change management, sequenced into a roadmap with owners, costs and decision points."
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
            sectionTitle="Our Approach"
            sectionSubtitle="Five stages, each ending in a decision to continue, change or stop"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
        
          <ServiceToolsSection 
            toolsData={toolsData}
            sectionTitle="Tools and technologies"
          />
          <WhyWorkWithUsSection 
            whyWorkWithUsData={whyWorkWithUsData} 
          />
          <ServiceFaqSection 
            faqData={faqData}
            type={2}
            sectionTitle="Business Transformation FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Not sure which project should come first?"
          buttonLink="/contact?topic=advisory"
        />
    </div>
  );
};

export default BusinessTransformationPage;

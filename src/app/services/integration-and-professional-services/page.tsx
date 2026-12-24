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
  return createRuntimePageMetadata('/services/integration-and-professional-services', {
    title: "Integration & Professional Services | Virtual Xcellence",
    description: "Integration of Zoho, OpenAI, Datadog and other platforms with your business systems.",
    keywords: [
      "Virtual Xcellence integration services",
      "Zoho integration",
      "OpenAI integration",
      "DataDog monitoring",
      "Google Gemma 2 integration",
      "Meta AI services",
      "Command R+ integration",
      "BLOOM AI platform",
      "AI platform integration",
      "professional consulting services",
      "data analytics integration",
      "machine learning integration",
      "AI workflow automation",
      "enterprise AI solutions",
      "AI consulting services",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/integration-and-professional-services"
  });
}

const IntegrationAndProfessionalServicesPage = (): ReactElement => {
  // Challenge Data for Integration and Professional Services
  const challengeData = {
    subtitle: "",
    title: "The Integration Challenges Businesses Face",
    description: "We connect these systems so data is entered once and stays consistent.",
    challenges: [
      "Disconnected AI platforms causing data silos and inefficiency",
      "Manual data processing leading to errors and time waste",
      "Incompatible AI tools and platforms hindering growth",
      "Complex AI integrations requiring specialized expertise",
      "Legacy systems that don't communicate with modern AI platforms",
    ],
  };

  // Service Data for Integration and Professional Services
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Integration & Professional Services",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Zoho Platform Integration",
        description: "Comprehensive Zoho suite integration and professional services.",
        items: [
          "Zoho CRM integration and automation",
          "Zoho Books API integration",
          "Custom Zoho Creator applications",
          "Zoho Analytics dashboard development"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/integration-and-professional-services/zoho.png"
      },
      {
        id: 2,
        number: "02",
        title: "OpenAI Integration Services",
        description: "Seamless OpenAI integration with your business systems and workflows.",
        items: [
          "OpenAI API integration and customization",
          "GPT model fine-tuning and optimization",
          "Custom AI workflow development",
          "AI-powered automation solutions"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/integration-and-professional-services/open-ai.png"
      },
      {
        id: 3,
        number: "03",
        title: "DataDog Monitoring & Analytics",
        description: "Professional DataDog integration for comprehensive monitoring and analytics.",
        items: [
          "DataDog dashboard configuration",
          "Custom metrics and alerting setup",
          "Log aggregation and analysis",
          "Performance monitoring optimization"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/integration-and-professional-services/datadogs.png"
      },
      {
        id: 4,
        number: "04",
        title: "Google Gemma 2 Integration",
        description: "Advanced Google Gemma 2 model integration for enterprise AI solutions.",
        items: [
          "Gemma 2 model deployment and optimization",
          "Custom AI model fine-tuning",
          "Enterprise AI workflow integration",
          "Performance optimization and scaling"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/integration-and-professional-services/gemma.png"
      },
      {
        id: 5,
        number: "05",
        title: "Meta AI & Command R+ Integration",
        description: "Professional integration services for Meta AI and Command R+ platforms.",
        items: [
          "Meta AI platform integration",
          "Command R+ API development",
          "BLOOM AI model integration",
          "Multi-platform AI orchestration"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/integration-and-professional-services/meta-ai.png"
      }
    ]
  };

  // Process Data for Integration and Professional Services
  const processData = [
    {
      title: "AI Platform Analysis & Planning",
      text: "Understanding your current AI tools and integration requirements",
      number: "01"
    },
    {
      title: "Integration Architecture Design", 
      text: "Designing platform connections and data flow",
      number: "02"
    },
    {
      title: "Development & Testing",
      text: "Building and testing AI integrations in controlled environments",
      number: "03"
    },
    {
      title: "Deployment & Migration",
      text: "Smooth deployment with minimal business disruption",
      number: "04"
    },
    {
      title: "Monitoring & Support",
      text: "Ongoing monitoring and maintenance of AI integrations",
      number: "05"
    }
  ];

  // Tools Data for Integration and Professional Services
  const toolsData = [
    {
      title: "AI Platforms",
      tools: [
        { name: "OpenAI", icon: "/assets/imgs/tools/openai.png" },
        { name: "Google Gemma 2", icon: "/assets/imgs/tools/google-gemma-2.png" },
        { name: "Meta AI", icon: "/assets/imgs/tools/meta-ai.png" },
        { name: "BLOOM", icon: "/assets/imgs/tools/bloom.png" }
      ]
    },
    {
      title: "Business Platforms", 
      tools: [
        { name: "Zoho Suite", icon: "/assets/imgs/tools/zoho-suite.png" },
        { name: "Command R+", icon: "/assets/imgs/tools/command-r-plus.png" },
        { name: "DataDog", icon: "/assets/imgs/tools/datadog.png" },
        { name: "Custom APIs", icon: "/assets/imgs/tools/api.png" }
      ]
    },
    {
      title: "Integration Tools",
      tools: [
        { name: "Zapier", icon: "/assets/imgs/tools/zapier.png" },
        { name: "Microsoft Power Automate", icon: "/assets/imgs/tools/power-automate.png" },
        { name: "MuleSoft", icon: "/assets/imgs/tools/mulesoft.png" },
        { name: "Custom Middleware", icon: "/assets/imgs/tools/custom-middleware.png" }
      ]
    },
    {
      title: "Development Tools",
      tools: [
        { name: "Postman", icon: "/assets/imgs/tools/postman.png" },
        { name: "Insomnia", icon: "/assets/imgs/tools/insomnia.png" },
        { name: "Swagger", icon: "/assets/imgs/tools/swagger.png" },
        { name: "Git", icon: "/assets/imgs/tools/git.png" }
      ]
    },
    {
      title: "Cloud Platforms",
      tools: [
        { name: "AWS", icon: "/assets/imgs/tools/aws.png" },
        { name: "Azure", icon: "/assets/imgs/tools/azure.png" },
        { name: "Google Cloud", icon: "/assets/imgs/tools/google-cloude.png" },
        { name: "Zoho Cloud", icon: "/assets/imgs/tools/zoho-cloud.png" }
      ]
    }
  ];

  // Business Impact Data for Integration and Professional Services
  const businessImpactData = {
    title: "What to measure",
    description: "Count the re-keying, exports and manual checks an integration removes, and the errors that disappear with them.",
    description2: "We record those figures first and report them again once the connection is live.",
  };

  // Industry Applications Data for Integration and Professional Services
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "Examples include linking patient data in healthcare, risk checks in finance, customer analytics in retail, quality data in manufacturing and document analysis in professional services.",
  };

  // Why Work With Us Data for Integration and Professional Services
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "We use supported interfaces wherever they exist, so a vendor upgrade is less likely to break the connection.",
    description2: "Each integration comes with monitoring, error alerts and a guide for the team that looks after it.",
  };

  // FAQ Data for Integration and Professional Services
  const faqData = [
    {
      question: "Do you specialize in Zoho platform integration?",
      answer: "Yes. We work with Zoho CRM, Books, Creator and Analytics.",
    },
    {
      question: "How long does a typical AI integration project take?",
      answer: "Most AI integrations are completed within 6-10 weeks, depending on complexity and AI model requirements.",
    },
    {
      question: "Can you integrate OpenAI with other AI platforms?",
      answer: "Yes. We connect OpenAI with Zoho, Datadog and other platforms through APIs and middleware.",
    },
    {
      question: "Do you provide ongoing support for AI integrations?",
      answer: "Yes, we offer comprehensive monitoring, maintenance, and optimization services for all our AI platform integrations.",
    },
    {
      question: "What AI platforms do you work with?",
      answer: "We specialize in OpenAI, Google Gemma 2, Meta AI, Command R+, BLOOM, and custom AI model integrations.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Integration & Professional Services"
            subtext="We connect platforms such as Zoho, OpenAI and Datadog with the business systems you already run."
            trail={[{ label: "Solutions", href: "/solutions" }, { label: "Digital Engineering & Cloud", href: "/solutions/digital-engineering-cloud" }]}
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
            sectionTitle="Our AI Integration Approach"
            sectionSubtitle="Map, connect, test with real data, then hand over"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
          <ServiceToolsSection 
            toolsData={toolsData}
            sectionTitle="AI Platforms & Tools We Work With"
          />
          <WhyWorkWithUsSection 
            whyWorkWithUsData={whyWorkWithUsData} 
          />
          <ServiceFaqSection 
            faqData={faqData}
            type={2}
            sectionTitle="Integration & Professional Services FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Which systems should be talking to each other?"
          buttonLink="/contact?topic=engineering"
        />
    </div>
  );
};

export default IntegrationAndProfessionalServicesPage;

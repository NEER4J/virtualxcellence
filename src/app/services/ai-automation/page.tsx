import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'
import Breadcrumb from "@/components/AiAgency/common/Breadcrumb";
import AISecuritySection from "@/components/Services/AISecuritySection";
import { ServiceSection, BusinessImpactSection, IndustryApplicationsSection, WhyWorkWithUsSection } from "@/components/Services/ServiceSection";
import ServiceProcessSection from "@/components/Services/ProcessSection";
import ServiceToolsSection from "@/components/Services/ToolsSection";
import ServiceFaqSection from "@/components/Services/FaqSection";
import FooterSection from "@/components/Home/FooterSection";

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/services/ai-automation', {
    title: "AI & Automation | Virtual Xcellence",
    description: "Conversational AI, document processing, forecasting and generative AI, built into the systems you already use and measured against a baseline.",
    keywords: [
      "Virtual Xcellence AI automation",
      "AI services",
      "intelligent automation",
      "conversational AI",
      "business process automation",
      "predictive analytics",
      "machine learning services",
      "generative AI solutions",
      "RPA services",
      "AI strategy consulting",
      "voice automation",
      "document processing AI",
      "AI chatbots",
      "automation platforms",
      "AI transformation",
    ],
    ogImage: "https://virtualxcellence.com/assets/imgs/services/ai-automation/og-image.png",
    canonicalUrl: "https://virtualxcellence.com/services/ai-automation"
  });
}

const AIAutomationPage = (): ReactElement => {

  // Service Data for AI & Automation
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our AI & Automation Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Conversational AI & Voice Automation",
        description: "Smart chatbots & virtual assistants.",
        items: [
          "AI-driven call center automation",
          "Multilingual support for global markets",
          "Outbound lead qualification through AI voice agents"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/ai-automation/conversational-ai.png"
      },
      {
        id: 2,
        number: "02",
        title: "Business Process Automation",
        description: "Robotic Process Automation (RPA).",
        items: [
          "AI-driven workflow optimization",
          "Intelligent document processing",
          "End-to-end operational automation"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/ai-automation/business-process-automation.png"
      },
      {
        id: 3,
        number: "03",
        title: "Predictive Analytics & Machine Learning",
        description: "Demand forecasting.",
        items: [
          "Risk and fraud detection",
          "AI-powered decision support",
          "Recommendation systems"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/ai-automation/predictive-analytics.png"
      },
      {
        id: 4,
        number: "04",
        title: "Generative AI Solutions",
        description: "Knowledge management copilots.",
        items: [
          "Content & report automation",
          "AI-powered creative tools",
          "Code generation & developer productivity"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/ai-automation/genrative-ai.png"
      },
      {
        id: 5,
        number: "05",
        title: "AI Strategy & Consulting",
        description: "AI adoption roadmaps.",
        items: [
          "Responsible AI & governance frameworks",
          "Industry-specific AI accelerators",
          "Pilot-to-scale implementation guidance"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/ai-automation/ai-strategy.png"
      }
    ]
  };

  // Process Data for AI & Automation
  const processData = [
    {
      title: "Assess",
      text: "Analyze current processes and AI readiness",
      number: "01"
    },
    {
      title: "Design", 
      text: "Define AI strategy and solution architecture",
      number: "02"
    },
    {
      title: "Develop",
      text: "Build and train AI models and automation workflows",
      number: "03"
    },
    {
      title: "Deploy",
      text: "Implement solutions with monitoring and governance",
      number: "04"
    },
    {
      title: "Optimize",
      text: "Continuously improve performance and scale",
      number: "05"
    }
  ];


  // Tools Data for AI & Automation
  const toolsData = [
    {
      title: "AI Frameworks",
      tools: [
        { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
        { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
        { name: "Keras", icon: "/assets/imgs/tools/keras.png" }
      ]
    },
    {
      title: "Automation Platforms", 
      tools: [
        { name: "UiPath", icon: "/assets/imgs/tools/uipath.png" },
        { name: "Automation Anywhere", icon: "/assets/imgs/tools/automation-anywhere.png" },
        { name: "Power Automate", icon: "/assets/imgs/tools/power-automate.png" }
      ]
    },
    {
      title: "Cloud AI Services",
      tools: [
        { name: "Azure AI", icon: "/assets/imgs/tools/azure.png" },
        { name: "AWS AI/ML", icon: "/assets/imgs/tools/aws.png" },
        { name: "Google Vertex AI", icon: "/assets/imgs/tools/google-cloude.png" }
      ]
    },
    {
      title: "Conversational AI",
      tools: [
        { name: "Dialogflow", icon: "/assets/imgs/tools/dialogflow.png" },
        { name: "Rasa", icon: "/assets/imgs/tools/rasa.png" },
        { name: "OpenAI APIs", icon: "/assets/imgs/tools/openai.png" },
        { name: "Twilio Voice AI", icon: "/assets/imgs/tools/twilio-voice-ai.png" }
      ]
    }
  ];

  // Business Impact Data for AI & Automation
  const businessImpactData = {
    title: "What changes, and how you know",
    description: "Good candidates for automation are frequent, rule-based and slow today. We measure time per case, error rate and cost before we start, so the result can be compared with something.",
    description2: "If the pilot misses the target you set, you stop there and keep what was built.",
  };

  // Industry Applications Data for AI & Automation
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "Common uses include patient scheduling in healthcare, fraud detection in finance, demand forecasting in retail, predictive maintenance in manufacturing, document handling in government and learning support in education.",
  };

  // Why Work With Us Data for AI & Automation
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "We start with the process and choose the technology second. Sometimes a simple rule does the job better than a model, and we will say so.",
    description2: "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout.",
  };

  // FAQ Data for AI & Automation
  const faqData = [
    {
      question: "Can AI replace my employees?",
      answer: "It can take over tasks, and that changes some roles. We help you decide which cases stay with people and plan the change with the staff involved.",
    },
    {
      question: "Do you offer custom AI solutions?",
      answer: "Yes. We usually start with an existing model connected to your data, and train a custom one only when testing shows it's worth the cost.",
    },
    {
      question: "How secure are AI-driven solutions?",
      answer: "That depends on the design. We limit what the system can access, keep a log of what it does and can host it privately. You receive the security documentation before launch.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="AI & Automation"
            subtext="Assistants, document processing, forecasting and generative AI, built into the systems you already use."
            trail={[{ label: "Solutions", href: "/solutions" }, { label: "AI & Intelligent Automation", href: "/solutions/ai-automation" }]}
          />
          <BusinessImpactSection 
            impactData={businessImpactData} 
          />
          <ServiceSection serviceData={serviceData} />
          <AISecuritySection />
          
          <ServiceProcessSection 
            processData={processData}
            sectionTitle="Our AI Implementation Approach"
            sectionSubtitle="From assessment to live operation, with a decision point at each step"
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
            sectionTitle="AI & Automation FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Have a process in mind?"
          buttonLink="/contact?topic=ai"
        />
    </div>
  );
};

export default AIAutomationPage;

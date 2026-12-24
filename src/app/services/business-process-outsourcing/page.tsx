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
  return createRuntimePageMetadata('/services/business-process-outsourcing', {
    title: "Business Process Outsourcing | Virtual Xcellence",
    description: "Customer support, back-office operations and technical support from Virtual Xcellence, run to agreed service levels.",
    keywords: [
      "Virtual Xcellence BPO services",
      "business process outsourcing",
      "customer support outsourcing",
      "back-office operations",
      "sales lead generation",
      "technical support outsourcing",
      "AI-powered outsourcing",
      "conversational AI agents",
      "call center solutions",
      "data entry processing",
      "document management",
      "HR recruitment outsourcing",
      "telemarketing services",
      "helpdesk services",
      "cost-effective outsourcing",
      "scalable business operations",
      "multichannel support",
      "intelligent ticket routing",
      "customer behavior analytics",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/business-process-outsourcing"
  });
}

const BusinessProcessOutsourcingPage = (): ReactElement => {
  // Challenge Data for BPO
  const challengeData = {
    subtitle: "",
    title: "Why Choose VirtualXcellence for BPO?",
    description: "Focus on what matters most, growing your business. Leave the rest to us.",
    challenges: [
      "Proven Expertise → Over a decade of managing critical business functions",
      "Scalable Teams → On-demand workforce to match your business cycles",
      "Cost Savings → Reduce operational overhead while improving service quality",
      "Technology-Driven → AI, automation, and analytics integrated into every process",
      "Global Standards → Best practices in compliance, security, and data privacy",
    ],
  };

  // Service Data for BPO
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our BPO Service Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Customer Support Services",
        description: "Multichannel support by voice, email, chat and social media",
        items: [
          "Inbound & Outbound Call Center Solutions",
          "Complaint Management & Resolution",
          "Customer Retention Programs"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-process-outsourcing/customer-support.png"
      },
      {
        id: 2,
        number: "02",
        title: "Back-Office Operations",
        description: "Comprehensive data and document management solutions.",
        items: [
          "Data Entry & Processing",
          "Document Management",
          "Billing, Accounting & Payroll Support",
          "HR & Recruitment Process Outsourcing"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-process-outsourcing/back-office.png"
      },
      {
        id: 3,
        number: "03",
        title: "Sales & Lead Generation",
        description: "Outbound Telemarketing & Cold Calling",
        items: [
          "Appointment Scheduling",
          "Lead Qualification & Nurturing",
          "Upselling & Cross-Selling Campaigns"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-process-outsourcing/sales-and-leads.png"
      },
      {
        id: 4,
        number: "04",
        title: "Technical Support",
        description: "Tier 1 & Tier 2 Helpdesk Services",
        items: [
          "Remote IT Support",
          "Product Setup & Troubleshooting",
          "Knowledge Base & FAQ Development"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-process-outsourcing/tech-support.png"
      },
      {
        id: 5,
        number: "05",
        title: "AI-Powered Outsourcing Solutions",
        description: "Conversational AI Agents for First-Level Support",
        items: [
          "Intelligent Ticket Routing & Automation",
          "Customer Behavior Insights & Predictive Analytics"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/business-process-outsourcing/ai-outsourcing.png"
      }
    ]
  };

  // Process Data for BPO
  const processData = [
    {
      title: "Assess",
      text: "Analyze your current operations and identify outsourcing opportunities",
      number: "01"
    },
    {
      title: "Design", 
      text: "Create tailored BPO solutions aligned with your business needs",
      number: "02"
    },
    {
      title: "Implement",
      text: "Deploy scalable teams and technology-driven processes",
      number: "03"
    },
    {
      title: "Optimize",
      text: "Continuously improve efficiency and service quality",
      number: "04"
    },
    {
      title: "Scale",
      text: "Grow your operations with flexible, on-demand support",
      number: "05"
    }
  ];


  // Tools Data for BPO
  const toolsData = [
    {
      title: "Customer Support",
      tools: [
        { name: "Zendesk", icon: "/assets/imgs/tools/zendesk.png" },
        { name: "Freshdesk", icon: "/assets/imgs/tools/freshdesk.png" },
        { name: "Intercom", icon: "/assets/imgs/tools/intercom.png" },
        { name: "LiveChat", icon: "/assets/imgs/tools/livechat.png" }
      ]
    },
    {
      title: "Communication", 
      tools: [
        { name: "Twilio", icon: "/assets/imgs/tools/twilio.png" },
        { name: "RingCentral", icon: "/assets/imgs/tools/ringcentral.png" },
        { name: "Slack", icon: "/assets/imgs/tools/slack.jpg" },
        { name: "Microsoft Teams", icon: "/assets/imgs/tools/microsoft-teams.jpg" }
      ]
    },
    {
      title: "CRM & Sales",
      tools: [
        { name: "Salesforce", icon: "/assets/imgs/tools/salesforce.png" },
        { name: "HubSpot", icon: "/assets/imgs/tools/hubspot.png" },
        { name: "Pipedrive", icon: "/assets/imgs/tools/pipedrive.png" },
        { name: "Zoho CRM", icon: "/assets/imgs/tools/zoho-crm.png" }
      ]
    },
    {
      title: "AI & Automation",
      tools: [
        { name: "Dialogflow", icon: "/assets/imgs/tools/dialogflow.png" },
        { name: "IBM Watson", icon: "/assets/imgs/tools/ibm-watson.png" },
        { name: "Microsoft Bot Framework", icon: "/assets/imgs/tools/microsoft-bot-framework.png" },
        { name: "Rasa", icon: "/assets/imgs/tools/rasa.png" }
      ]
    },
    {
      title: "Analytics & Reporting",
      tools: [
        { name: "Google Analytics", icon: "/assets/imgs/tools/google-analytics.png" },
        { name: "Tableau", icon: "/assets/imgs/tools/tableau.png" },
        { name: "Power BI", icon: "/assets/imgs/tools/power=bi.png" }
      ]
    }
  ];

  // Business Impact Data for BPO
  const businessImpactData = {
    title: "What you should see",
    description: "Outsourcing should give you predictable cost, agreed response times and more attention for your core work. We report on all three every month.",
    description2: "Current volumes, response times and cost per case are recorded before the handover, so you can see whether the service is better.",
  };

  // Industry Applications Data for BPO
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "We support patient enquiries and medical billing in healthcare, customer service in finance, order processing in retail, technical support in technology companies and administrative work in government.",
  };

  // Why Work With Us Data for BPO
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "We document each process before we take it over, simplify it where we can, then automate the routine parts.",
    description2: "You keep access to the data, the procedures and the reporting, so moving the work back in-house stays possible.",
  };

  // FAQ Data for BPO
  const faqData = [
    {
      question: "What types of business processes can you outsource?",
      answer: "We handle customer support, back-office operations, sales & lead generation, technical support, and AI-powered solutions across multiple industries.",
    },
    {
      question: "How do you ensure data security and compliance?",
      answer: "We agree access rules, data handling and audit rights with you before the handover, and work inside your systems where possible.",
    },
    {
      question: "Can you scale your services based on our business needs?",
      answer: "Yes, we provide flexible, on-demand workforce solutions that can scale up or down based on your business cycles and requirements.",
    },
    {
      question: "What makes your BPO services technology-driven?",
      answer: "We use automation for routine steps and keep people on the cases that need judgement.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Business Process Outsourcing"
            subtext="Customer support, back-office work and technical support, run to service levels you agree in the contract."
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
            sectionTitle="Our BPO Approach"
            sectionSubtitle="A phased handover, so service to your customers continues throughout"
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
            sectionTitle="BPO & Support Services FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Which process takes too much of your time?"
          buttonLink="/contact?topic=advisory"
        />
    </div>
  );
};

export default BusinessProcessOutsourcingPage;

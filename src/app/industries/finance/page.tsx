import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'
import { media } from "@/content/media";
import Breadcrumb from "@/components/AiAgency/common/Breadcrumb";

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'
import IndustriesFaqSection from "@/components/Industries/FaqSection";
import FooterSection from "@/components/Home/FooterSection";
import IndustryOverview from "@/components/Industries/IndustryOverview";
import KeyChallenges from "@/components/Industries/KeyChallenges";
import OurSolutions from "@/components/Industries/OurSolutions";
import TechnologiesWeUse from "@/components/Industries/TechnologiesWeUse";
import ImpactWeDeliver from "@/components/Industries/ImpactWeDeliver";

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/industries/finance', {
    title: "Finance | Virtual Xcellence",
    description: "Digital banking, payments, fraud control and compliance reporting for banks and financial service providers.",
    keywords: [
      "Virtual Xcellence financial services",
      "fintech solutions",
      "digital banking platforms",
      "payment processing systems",
      "financial technology consulting",
      "banking software development",
      "financial data analytics",
      "regulatory compliance solutions",
      "blockchain financial services",
      "mobile banking apps",
      "financial cybersecurity",
      "trading platform development",
      "wealth management software",
      "insurance technology",
      "financial AI solutions",
    ],
    canonicalUrl: "https://virtualxcellence.com/industries/finance"
  });
}

const FinancialServicesPage = (): ReactElement => {
  // Financial Services Industry Data
  const industryData = {
    overview: {
      title: "Financial Services Industry",
      description: "Banks and financial service providers have to improve digital services while meeting strict security and reporting rules. We help modernize one part at a time, with controls documented as we go.",
      imageSrc: "/assets/imgs/industries/finance/industry.jpg",
      imageAlt: "Financial Services Technology Solutions"
    },
    challenges: {
      title: "Common challenges",
      challenges: [
        { text: "Meeting strict regulatory compliance requirements (SOX, PCI-DSS, GDPR)" },
        { text: "Ensuring robust cybersecurity and fraud prevention" },
        { text: "Modernizing legacy banking systems and infrastructure" },
        { text: "Giving customers consistent digital service" },
        { text: "Managing complex risk assessment and reporting" }
      ]
    },
    solutions: {
      title: "Where we can help",
      description: "The areas we most often work on in this sector.",
      solutions: [
        {
          title: "Digital Banking & Mobile Platforms",
          items: [
            "Secure mobile banking applications",
            "Online banking portals with advanced features"
          ]
        },
        {
          title: "Payment Processing & Fintech Solutions",
          items: [
            "Payment gateway integration and processing",
            "Digital wallet and cryptocurrency solutions"
          ]
        },
        {
          title: "Risk Management & Compliance",
          items: [
            "Automated compliance monitoring and reporting",
            "AI-powered fraud detection and prevention"
          ]
        },
        {
          title: "Customer Analytics & Personalization",
          items: [
            "Customer behavior analytics and insights",
            "Personalized financial product recommendations"
          ]
        },
        {
          title: "Core Banking & Integration",
          items: [
            "Core banking system modernization",
            "Third-party API integration and management"
          ]
        }
      ]
    },
    technologies: {
      title: "Tools and technologies",
      technologies: [
        {
          title: "Banking Platforms",
          technologies: [
            { name: "Core Banking Systems", icon: "/assets/imgs/tools/core-banking.png" },
            { name: "Payment Gateways", icon: "/assets/imgs/tools/payment-gateway.png" },
            { name: "Blockchain", icon: "/assets/imgs/tools/blockchain.png" }
          ]
        },
        {
          title: "AI/ML",
          technologies: [
            { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
            { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
            { name: "Fraud Detection APIs", icon: "/assets/imgs/tools/fraud-detection.png" }
          ]
        },
        {
          title: "Cloud & Security",
          technologies: [
            { name: "AWS Financial Services", icon: "/assets/imgs/tools/aws.png" },
            { name: "Azure Financial Services", icon: "/assets/imgs/tools/azure.png" },
            { name: "End-to-End Encryption", icon: "/assets/imgs/tools/encryption.png" }
          ]
        },
        {
          title: "Compliance & Security",
          technologies: [
            { name: "PCI-DSS Compliance", icon: "/assets/imgs/tools/pci-dss.png" },
            { name: "SOX Compliance", icon: "/assets/imgs/tools/sox.png" },
            { name: "Multi-Factor Authentication", icon: "/assets/imgs/tools/2fa.png" }
          ]
        },
        {
          title: "Mobile & Web",
          technologies: [
            { name: "React Native", icon: "/assets/imgs/tools/react-native.png" },
            { name: "Progressive Web Apps", icon: "/assets/imgs/tools/pwa.png" }
          ]
        }
      ]
    },
    impact: {
      title: "What clients aim for",
      impacts: [
        { text: "Enhanced customer satisfaction and digital engagement" },
        { text: "Lower cost for routine processing" },
        { text: "Improved fraud detection and risk management" },
        { text: "Streamlined compliance and regulatory reporting" }
      ]
    }
  };

  // FAQ Data for Financial Services
  const faqData = [
    {
      question: "How do you ensure PCI-DSS compliance in financial solutions?",
      answer: "We design so that card data stays out of your systems wherever possible, which reduces what PCI DSS applies to. We then document the controls for your assessor.",
    },
    {
      question: "Can you integrate with existing banking core systems?",
      answer: "Yes, through the interfaces your core banking vendor supports.",
    },
    {
      question: "Do you provide mobile banking app development?",
      answer: "Yes. We build mobile banking applications with features like account management, payments, and financial planning tools.",
    },
    {
      question: "How do you handle financial data security and compliance?",
      answer: "We use encryption, multi-factor authentication, least-privilege access and audit logs, and map them to the regulations that apply to you.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <Breadcrumb
          image={media.finance.src}
          title="Finance"
          subtext="Digital banking, payments, fraud control and compliance reporting for banks and financial service providers."
          trail={[{ label: "Industries", href: "/industries" }]}
        />
        
        {/* Industry Overview */}
        <IndustryOverview 
          title={industryData.overview.title}
          description={industryData.overview.description}
        />

        {/* Key Challenges */}
        <KeyChallenges 
          title={industryData.challenges.title}
          challenges={industryData.challenges.challenges}
        />

        {/* Our Solutions */}
        <OurSolutions 
          title={industryData.solutions.title}
          description={industryData.solutions.description}
          solutions={industryData.solutions.solutions}
        />

        {/* Tools and technologies */}
        <TechnologiesWeUse 
          title={industryData.technologies.title}
          technologies={industryData.technologies.technologies}
        />

        {/* Impact We Deliver */}
        <ImpactWeDeliver 
          title={industryData.impact.title}
          impacts={industryData.impact.impacts}
        />

        <IndustriesFaqSection 
          faqData={faqData}
          type={2}
          sectionTitle="Financial Services Technology FAQ"
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default FinancialServicesPage;

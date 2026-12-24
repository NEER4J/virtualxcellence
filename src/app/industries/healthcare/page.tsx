import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'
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
  return createRuntimePageMetadata('/industries/healthcare', {
    title: "Healthcare | Virtual Xcellence",
    description: "Patient systems, telemedicine, scheduling and secure data handling for healthcare providers.",
    keywords: [
      "Virtual Xcellence healthcare",
      "healthcare technology solutions",
      "digital health transformation",
      "AI healthcare applications",
      "patient management systems",
      "healthcare automation",
      "medical software development",
      "healthcare data analytics",
      "telemedicine solutions",
      "healthcare data security",
      "healthcare cloud solutions",
      "medical device integration",
      "healthcare cybersecurity",
      "electronic health records",
      "healthcare AI consulting",
    ],
    canonicalUrl: "https://virtualxcellence.com/industries/healthcare"
  });
}

const HealthcarePage = (): ReactElement => {
  // Healthcare Industry Data
  const industryData = {
    overview: {
      title: "Healthcare Industry",
      description: "Healthcare providers have to protect patient data, connect systems that were never designed to work together and reduce time spent on paperwork. Clinical decisions stay with clinicians.",
      imageSrc: "/assets/imgs/industries/healthcare/industry.jpg",
      imageAlt: "Healthcare Technology Solutions"
    },
    challenges: {
      title: "Common challenges",
      challenges: [
        { text: "Rising patient expectations for digital-first engagement" },
        { text: "Strict compliance requirements (HIPAA, PHIPA, GDPR)" },
        { text: "Inefficient manual processes & paper-based workflows" },
        { text: "Data silos limiting care coordination" },
        { text: "Cybersecurity risks targeting sensitive health data" }
      ]
    },
    solutions: {
      title: "Where we can help",
      description: "The areas we most often work on in this sector.",
      solutions: [
        {
          title: "AI-Powered Diagnostics & Clinical Decision Support",
          items: [
            "ML models for early disease detection & risk stratification",
            "AI-assisted imaging & lab analysis"
          ]
        },
        {
          title: "Patient Engagement & Experience Platforms",
          items: [
            "Mobile patient portals for appointments, prescriptions, billing",
            "AI assistants for routine patient queries"
          ]
        },
        {
          title: "Data Analytics & Population Health Management",
          items: [
            "Predictive analytics for disease outbreaks & resource allocation",
            "Real-time dashboards for clinical & operational insights"
          ]
        },
        {
          title: "Telemedicine & Remote Monitoring",
          items: [
            "Secure video consultation platforms",
            "IoT-enabled wearable integration for chronic disease management"
          ]
        },
        {
          title: "Cybersecurity & Compliance",
          items: [
            "Data encryption, access control, and audit trails",
            "Cloud hosting designed for HIPAA and PHIPA requirements"
          ]
        }
      ]
    },
    technologies: {
      title: "Tools and technologies",
      technologies: [
        {
          title: "AI/ML",
          technologies: [
            { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
            { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
            { name: "OpenAI APIs", icon: "/assets/imgs/tools/openai.png" }
          ]
        },
        {
          title: "Cloud",
          technologies: [
            { name: "Microsoft Azure Health Cloud", icon: "/assets/imgs/tools/azure.png" },
            { name: "Google Cloud Healthcare API", icon: "/assets/imgs/tools/google-cloude.png" }
          ]
        },
        {
          title: "EHR/EMR Integration",
          technologies: [
            { name: "HL7", icon: "/assets/imgs/tools/hl7.png" },
            { name: "FHIR standards", icon: "/assets/imgs/tools/fhir.png" }
          ]
        },
        {
          title: "Cybersecurity",
          technologies: [
            { name: "SOC2 frameworks", icon: "/assets/imgs/tools/soc2.png" },
            { name: "Zero-Trust architecture", icon: "/assets/imgs/tools/zero-trust.png" }
          ]
        },
        {
          title: "Automation",
          technologies: [
            { name: "RPA for claims & billing processes", icon: "/assets/imgs/tools/rpa.png" }
          ]
        }
      ]
    },
    impact: {
      title: "What clients aim for",
      impacts: [
        { text: "Improved patient care delivery & satisfaction" },
        { text: "Less manual scheduling and data entry" },
        { text: "Stronger compliance posture & reduced data breach risks" },
        { text: "Better decision-making with real-time insights" }
      ]
    }
  };

  // FAQ Data for Healthcare
  const faqData = [
    {
      question: "How do you ensure HIPAA compliance in healthcare solutions?",
      answer: "HIPAA covers how your whole organization handles health data, so software alone can't make you compliant. We design for its requirements, including encryption, access control and audit trails, and document how each is met.",
    },
    {
      question: "Can you integrate with existing EHR systems?",
      answer: "Yes, through the interfaces those systems support. We confirm what your vendor allows before quoting.",
    },
    {
      question: "Do you provide telemedicine platform development?",
      answer: "Yes. We build telemedicine platforms with video conferencing, appointment scheduling, and patient management features.",
    },
    {
      question: "How do you handle healthcare data security?",
      answer: "We implement multi-layered security including encryption, secure APIs, regular security audits, and compliance with healthcare data protection standards.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <Breadcrumb
          title="Healthcare"
          subtext="Patient systems, telemedicine, scheduling and secure data handling for healthcare providers."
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
          sectionTitle="FAQ's"
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default HealthcarePage;

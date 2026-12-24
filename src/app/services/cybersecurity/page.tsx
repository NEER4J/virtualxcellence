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
  return createRuntimePageMetadata('/services/cybersecurity', {
    title: "Cybersecurity | Virtual Xcellence",
    description: "Risk assessment, security architecture, monitoring, compliance support and incident readiness.",
    keywords: [
      "Virtual Xcellence cybersecurity",
      "cybersecurity services",
      "digital security solutions",
      "threat protection",
      "cyber defense",
      "security consulting",
      "vulnerability assessment",
      "penetration testing",
      "security monitoring",
      "incident response",
      "cyber risk management",
      "data protection",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/cybersecurity"
  });
}

const CybersecurityPage = (): ReactElement => {
  // Challenge Data for Cybersecurity
  const challengeData = {
    subtitle: "",
    title: "The Cybersecurity Challenges Businesses Face",
    description: "We understand these challenges and deliver tailored security frameworks to safeguard your assets.",
    challenges: [
      "Increasing ransomware and phishing attacks targeting employees",
      "Cloud misconfigurations leaving critical data exposed",
      "Insider threats leading to unauthorized access",
      "Regulatory compliance requirements (HIPAA, PCI-DSS, GDPR, ISO)",
      "Lack of visibility into security posture",
    ],
  };

  // Service Data for Cybersecurity
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Cybersecurity Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Managed Security Services (MSS)",
        description: "Round-the-clock monitoring of your IT environment with advanced SIEM (Splunk, IBM QRadar) and threat detection.",
        items: [
          "Security operations monitoring",
          "Real-time threat intelligence",
          "Automated response workflows"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cybersecurity/mss.png"
      },
      {
        id: 2,
        number: "02",
        title: "Risk Assessment & Compliance",
        description: "Comprehensive audits to identify vulnerabilities and align with compliance frameworks.",
        items: [
          "Gap analysis against global standards (ISO 27001, NIST)",
          "Penetration testing & vulnerability assessments",
          "Data protection & privacy compliance"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cybersecurity/risk-assessment.png"
      },
      {
        id: 3,
        number: "03",
        title: "Cloud & Infrastructure Security",
        description: "Protecting your cloud (AWS, Azure, GCP) and hybrid IT environments.",
        items: [
          "Cloud Security Posture Management (CSPM)",
          "Zero Trust access architecture",
          "Container & DevSecOps security"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cybersecurity/cloud.png"
      },
      {
        id: 4,
        number: "04",
        title: "Identity & Access Management (IAM)",
        description: "Securing access to critical systems with robust IAM solutions.",
        items: [
          "Multi-Factor Authentication (MFA)",
          "Privileged Access Management (PAM)",
          "Single Sign-On (SSO)"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cybersecurity/indentity.png"
      },
      {
        id: 5,
        number: "05",
        title: "Incident Response & Forensics",
        description: "Rapid detection, containment, and recovery from cyber incidents.",
        items: [
          "Agreed response times and escalation",
          "Digital forensics to trace root cause",
          "Business continuity planning"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cybersecurity/incident.png"
      }
    ]
  };

  // Process Data for Cybersecurity
  const processData = [
    {
      title: "Assess",
      text: "Understand your current security posture",
      number: "01"
    },
    {
      title: "Protect", 
      text: "Deploy safeguards and policies",
      number: "02"
    },
    {
      title: "Detect",
      text: "Continuous monitoring for threats",
      number: "03"
    },
    {
      title: "Respond",
      text: "Rapid containment of incidents",
      number: "04"
    },
    {
      title: "Evolve",
      text: "Ongoing adaptation as threats grow",
      number: "05"
    }
  ];


  // Tools Data for Cybersecurity
  const toolsData = [
    {
      title: "SIEM & Monitoring",
      tools: [
        { name: "Splunk", icon: "/assets/imgs/tools/splunk.png" },
        { name: "QRadar", icon: "/assets/imgs/tools/qradar.png" },
        { name: "Elastic Security", icon: "/assets/imgs/tools/elasic-security.png" }
      ]
    },
    {
      title: "Cloud Security", 
      tools: [
        { name: "Prisma Cloud", icon: "/assets/imgs/tools/prisma-cloude.png" },
        { name: "Azure Security Center", icon: "/assets/imgs/tools/azure-security-center.png" },
        { name: "AWS GuardDuty", icon: "/assets/imgs/tools/aws-guard-duty.png" }
      ]
    },
    {
      title: "IAM",
      tools: [
        { name: "Okta", icon: "/assets/imgs/tools/okta.png" },
        { name: "Microsoft Entra", icon: "/assets/imgs/tools/microsoft-entra.png" },
        { name: "CyberArk", icon: "/assets/imgs/tools/cyberark.png" }
      ]
    },
    {
      title: "Endpoint Security",
      tools: [
        { name: "CrowdStrike", icon: "/assets/imgs/tools/crowd-strike.png" },
        { name: "SentinelOne", icon: "/assets/imgs/tools/sentinelone.png" }
      ]
    }
  ];

  // Business Impact Data for Cybersecurity
  const businessImpactData = {
    title: "What to measure",
    description: "Useful security figures are specific: how many high-risk findings are open and for how long, how quickly incidents are contained, and how long recovery takes in a rehearsal.",
    description2: "We report those rather than counting alerts.",
  };

  // Industry Applications Data for Cybersecurity
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "We help organizations work towards HIPAA requirements in healthcare, PCI DSS in finance and retail, and national cybersecurity controls in government.",
  };

  // Why Work With Us Data for Cybersecurity
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "Security has to work for the people using the system, or they will go around it. We design controls with that in mind.",
    description2: "Monitoring hours, response times and escalation contacts are written into the agreement, so everyone knows what happens at 3 a.m.",
  };

  // FAQ Data for Cybersecurity
  const faqData = [
    {
      question: "How quickly can you respond to a breach?",
      answer: "Monitoring hours and response times are set in your service agreement. Ask us for the options and what each one covers.",
    },
    {
      question: "Do you offer compliance audits?",
      answer: "Yes. We help you prepare for frameworks such as GDPR, HIPAA, PCI DSS and ISO 27001. Certification itself comes from an independent assessor.",
    },
    {
      question: "Can you secure hybrid environments?",
      answer: "Yes, including environments that combine the two.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Cybersecurity"
            subtext="Risk assessment, security architecture, monitoring, compliance support and incident readiness."
            trail={[{ label: "Solutions", href: "/solutions" }, { label: "Cybersecurity & Resilience", href: "/solutions/cybersecurity-resilience" }]}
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
            sectionTitle="Our Cybersecurity Approach"
            sectionSubtitle="Assess, fix what matters first, then test it"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
          <ServiceToolsSection 
            toolsData={toolsData}
            sectionTitle="Security Tools & Technologies"
          />
          <WhyWorkWithUsSection 
            whyWorkWithUsData={whyWorkWithUsData} 
          />
          <ServiceFaqSection 
            faqData={faqData}
            type={2}
            sectionTitle="Cybersecurity FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Need to know where you stand?"
          buttonLink="/contact?topic=cybersecurity"
        />
    </div>
  );
};
export default CybersecurityPage;
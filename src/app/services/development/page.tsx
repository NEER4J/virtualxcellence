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
  return createRuntimePageMetadata('/services/development', {
    title: "Software Development | Virtual Xcellence",
    description: "Custom web, mobile and enterprise software, legacy modernization and integration from Virtual Xcellence.",
    keywords: [
      "Virtual Xcellence development",
      "custom software development",
      "web application development",
      "mobile app development",
      "cloud-native development",
      "AI-powered applications",
      "enterprise software solutions",
      "digital transformation",
      "software modernization",
      "MVP development",
      "legacy system migration",
      "progressive web apps",
      "microservices architecture",
      "blockchain solutions",
      "IoT applications",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/development"
  });
}

const DevelopmentPage = (): ReactElement => {
  // Challenge Data for Development
  const challengeData = {
    subtitle: "",
    title: "The Challenges Businesses Face",
    description: "We help you overcome these by building custom, cost-effective, and maintainable software.",
    challenges: [
      "Legacy systems that hinder agility and scalability",
      "Poor user experience leading to low adoption",
      "Fragmented systems with no integration",
      "Rising costs of software development and maintenance",
      "Lack of in-house technical expertise",
    ],
  };

  // Service Data for Development
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Development Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Web & Mobile App Development",
        description: "Crafting intuitive, responsive, and high-performance applications.",
        items: [
          "Progressive Web Apps (PWA)",
          "Native & cross-platform mobile apps (iOS, Android, Flutter, React Native)",
          "Enterprise portals and intranet systems"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/development/mob-web-dev.png"
      },
      {
        id: 2,
        number: "02",
        title: "Cloud-Native Development",
        description: "Leverage the power of the cloud for scalability and resilience.",
        items: [
          "Serverless architectures",
          "Microservices-based applications",
          "Containerization (Docker, Kubernetes)"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/development/cloud-dev.png"
      },
      {
        id: 3,
        number: "03",
        title: "AI & Data-Driven Applications",
        description: "Infusing intelligence into software to unlock automation and insights.",
        items: [
          "AI-powered chatbots and voice assistants",
          "Predictive analytics and machine learning models",
          "Computer vision and NLP applications"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/development/ai.png"
      },
      {
        id: 4,
        number: "04",
        title: "Custom Enterprise Solutions",
        description: "Solving complex enterprise challenges with tailored solutions.",
        items: [
          "ERP, CRM, HRMS, and workflow automation",
          "Integration with third-party systems (SAP, Salesforce, Oracle)",
          "Business intelligence dashboards"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/development/custom.png"
      },
      {
        id: 5,
        number: "05",
        title: "Emerging Tech & Innovation",
        description: "Stay ahead of the curve with next-gen technologies.",
        items: [
          "Blockchain solutions (smart contracts, digital identity)",
          "IoT-enabled applications",
          "AR/VR for training, retail, and healthcare"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/development/emerging.png"
      }
    ]
  };

  // Process Data for Development
  const processData = [
    {
      title: "Discovery & Consulting",
      text: "Understanding business goals",
      number: "01"
    },
    {
      title: "Design & Prototyping", 
      text: "Wireframes, mockups, and UX-first design",
      number: "02"
    },
    {
      title: "Development & Testing",
      text: "Iterative builds with continuous integration",
      number: "03"
    },
    {
      title: "Deployment & Monitoring",
      text: "Cloud-enabled, secure delivery",
      number: "04"
    },
    {
      title: "Maintenance & Scaling",
      text: "Long-term support and feature upgrades",
      number: "05"
    }
  ];


  // Tools Data for Development
  const toolsData = [
    {
      title: "Frontend Technologies",
      tools: [
        { name: "React", icon: "/assets/imgs/tools/react.jpg" },
        { name: "Angular", icon: "/assets/imgs/tools/angular.png" },
        { name: "Vue.js", icon: "/assets/imgs/tools/vue.jpg" }
      ]
    },
    {
      title: "Backend Technologies", 
      tools: [
        { name: "Node.js", icon: "/assets/imgs/tools/node.jpg" },
        { name: "Python", icon: "/assets/imgs/tools/paython.jpg" },
        { name: ".NET", icon: "/assets/imgs/tools/dotnet.jpg" },
        { name: "Java", icon: "/assets/imgs/tools/java.jpg" }
      ]
    },
    {
      title: "Mobile Development",
      tools: [
        { name: "Flutter", icon: "/assets/imgs/tools/flutter.png" },
        { name: "React Native", icon: "/assets/imgs/tools/react-native.png" },
        { name: "Swift", icon: "/assets/imgs/tools/swift.jpg" },
        { name: "Kotlin", icon: "/assets/imgs/tools/kotlin.jpg" }
      ]
    },
    {
      title: "Cloud Platforms",
      tools: [
        { name: "AWS", icon: "/assets/imgs/tools/aws.png" },
        { name: "Azure", icon: "/assets/imgs/tools/azure.png" },
        { name: "Google Cloud", icon: "/assets/imgs/tools/google-cloude.png" }
      ]
    },
    {
      title: "AI/ML Technologies",
      tools: [
        { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
        { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
        { name: "OpenAI APIs", icon: "/assets/imgs/tools/openai.png" }
      ]
    }
  ];

  // Business Impact Data for Development
  const businessImpactData = {
    title: "What to measure",
    description: "We agree what the software has to improve, such as time to complete a task, errors or support requests, and check it after each release.",
    description2: "You see working software early, while changing direction is still cheap.",
  };

  // Industry Applications Data for Development
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "We build patient portals in healthcare, mobile banking in finance, commerce platforms in retail, citizen portals in government and equipment dashboards in manufacturing.",
  };

  // Why Work With Us Data for Development
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "Code goes into your repository from the first week, with automated tests and reviews on every change.",
    description2: "You work with a named lead from the first meeting to handover. Code, documentation and accounts are yours throughout.",
  };

  // FAQ Data for Development
  const faqData = [
    {
      question: "Do you build custom enterprise applications?",
      answer: "Yes. Most of our development work is custom.",
    },
    {
      question: "How long does it take to develop an MVP?",
      answer: "Typically 8–12 weeks, depending on complexity.",
    },
    {
      question: "Can you modernize legacy systems?",
      answer: "Yes. We replace older systems in stages so the business keeps running.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Software Development"
            subtext="Custom web, mobile and enterprise software, delivered in short stages you can see and test."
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
            sectionTitle="Our Development Approach"
            sectionSubtitle="Short releases, each one tested and shown to you"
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
            sectionTitle="Development FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Have something to build or replace?"
          buttonLink="/contact?topic=engineering"
        />
    </div>
  );
};

export default DevelopmentPage;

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
  return createRuntimePageMetadata('/services/fractional-cto', {
    title: "Fractional CTO | Virtual Xcellence",
    description: "Part-time senior technology leadership for strategy, vendor decisions, architecture and team building.",
    keywords: [
      "Virtual Xcellence Fractional CTO",
      "fractional CTO services",
      "technology leadership consulting",
      "interim CTO services",
      "startup technology advisor",
      "CTO as a service",
      "technology strategy consulting",
      "product development oversight",
      "IT governance consulting",
      "technology roadmap planning",
      "vendor management consulting",
      "team leadership mentoring",
      "scaling technology infrastructure",
      "digital transformation leadership",
      "technology executive services",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/fractional-cto"
  });
}

const FractionalCTOPage = (): ReactElement => {
  // Challenge Data for Fractional CTO
  const challengeData = {
    subtitle: "",
    title: "The Challenges Businesses Face",
    description: "Our Fractional CTO model ensures you get strategic leadership at flexible engagement levels, weekly, monthly, or project-based.",
    challenges: [
      "Lack of technology leadership and vision",
      "Poor alignment between business strategy and IT investments",
      "Inability to scale tech infrastructure with business growth",
      "Vendor lock-in and costly mistakes in early-stage tech choices",
      "Cybersecurity and compliance risks unmanaged at leadership level",
    ],
  };

  // Service Data for Fractional CTO
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Fractional CTO Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Technology Strategy & Roadmap",
        description: "Crafting future-ready technology blueprints.",
        items: [
          "Long-term IT vision aligned with business goals",
          "Cloud adoption and digital transformation roadmaps",
          "Budgeting and cost optimization strategies"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cto/roadmap.png"
      },
      {
        id: 2,
        number: "02",
        title: "Product Development Oversight",
        description: "Providing leadership for product innovation.",
        items: [
          "MVP design & validation for startups",
          "Scaling SaaS platforms and enterprise solutions",
          "Agile development team management"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cto/development-oversight.png"
      },
      {
        id: 3,
        number: "03",
        title: "Vendor & Partner Management",
        description: "Ensuring you get the best out of your tech ecosystem.",
        items: [
          "Vendor evaluation and negotiation",
          "Technology stack selection",
          "Outsourcing strategy & governance"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cto/partner-management.png"
      },
      {
        id: 4,
        number: "04",
        title: "IT Governance & Compliance",
        description: "Bringing discipline and risk management to IT.",
        items: [
          "Cybersecurity oversight",
          "Compliance frameworks (ISO, GDPR, HIPAA)",
          "Data privacy & governance policies"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cto/it-governance.png"
      },
      {
        id: 5,
        number: "05",
        title: "Team Leadership & Mentorship",
        description: "Guiding your technical team towards excellence.",
        items: [
          "Interim CTO role while recruiting permanent leadership",
          "Coaching internal teams on Agile, DevOps, and best practices",
          "Building a strong engineering culture"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cto/team-leadership.png"
      }
    ]
  };

  // Process Data for Fractional CTO
  const processData = [
    {
      title: "Assess",
      text: "Understand current IT and business challenges",
      number: "01"
    },
    {
      title: "Define", 
      text: "Build a strategic roadmap",
      number: "02"
    },
    {
      title: "Lead",
      text: "Provide executive-level guidance on projects",
      number: "03"
    },
    {
      title: "Support",
      text: "Mentor internal teams, manage vendors",
      number: "04"
    },
    {
      title: "Scale",
      text: "Ensure long-term growth and sustainability",
      number: "05"
    }
  ];


  // Tools Data for Fractional CTO
  const toolsData = [
    {
      title: "Cloud & Infrastructure",
      tools: [
        { name: "AWS", icon: "/assets/imgs/tools/aws.png" },
        { name: "Azure", icon: "/assets/imgs/tools/azure.png" },
        { name: "GCP", icon: "/assets/imgs/tools/google-cloude.png" }
      ]
    },
    {
      title: "Agile & DevOps", 
      tools: [
        { name: "Scrum", icon: "/assets/imgs/tools/scrum.png" },
        { name: "Kanban", icon: "/assets/imgs/tools/kanban.png" },
        { name: "CI/CD Pipelines", icon: "/assets/imgs/tools/ci-cd-pipelines.png" }
      ]
    },
    {
      title: "Product Strategy",
      tools: [
        { name: "Design Thinking", icon: "/assets/imgs/tools/design-thinking.png" },
        { name: "Lean Startup", icon: "/assets/imgs/tools/lean-startup.png" }
      ]
    },
    {
      title: "Security & Compliance",
      tools: [
        { name: "NIST", icon: "/assets/imgs/tools/nist.png" },
        { name: "ISO", icon: "/assets/imgs/tools/iso.png" },
        { name: "HIPAA", icon: "/assets/imgs/tools/ferpa.png" }
      ]
    }
  ];

  // Business Impact Data for Fractional CTO
  const businessImpactData = {
    title: "What to expect",
    description: "A technology plan your board understands, clear ownership of technical decisions and fewer surprises from suppliers.",
    description2: "We agree the first 90 days with you in writing, including the decisions that need to be made and who makes them.",
  };

  // Industry Applications Data for Fractional CTO
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "This suits startups preparing for investment, mid-sized companies changing core systems, and larger companies between CTOs.",
  };

  // Why Work With Us Data for Fractional CTO
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "You choose the person. See the CV, interview them and speak to a reference before anyone starts.",
    description2: "Days per month, decision rights and notice period are set out in the contract.",
  };

  // FAQ Data for Fractional CTO
  const faqData = [
    {
      question: "How is a Fractional CTO different from a consultant?",
      answer: "A consultant advises; a Fractional CTO leads and executes like part of your executive team.",
    },
    {
      question: "Can we scale up from Fractional CTO to full-time later?",
      answer: "Yes, our model adapts as your company grows.",
    },
    {
      question: "Do you work with startups raising funding?",
      answer: "Yes. We prepare the technical part of your pitch and help you answer due diligence questions.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Fractional CTO"
            subtext="Part-time senior technology leadership for strategy, vendor decisions, architecture and team building."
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
            sectionSubtitle="From first review to a steady leadership rhythm"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
          <ServiceToolsSection 
            toolsData={toolsData}
            sectionTitle="Tools & Expertise We Bring"
          />
          <WhyWorkWithUsSection 
            whyWorkWithUsData={whyWorkWithUsData} 
          />
          <ServiceFaqSection 
            faqData={faqData}
            type={2}
            sectionTitle="Fractional CTO FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Need a CTO for a few days a month?"
          buttonLink="/contact?topic=advisory"
        />
    </div>
  );
};

export default FractionalCTOPage;

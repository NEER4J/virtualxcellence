import { ReactElement } from "react";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'
import Breadcrumb from "@/components/AiAgency/common/Breadcrumb";

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'
import ServiceChallengeSection, { ServiceSection, BusinessImpactSection, IndustryApplicationsSection, WhyWorkWithUsSection } from "@/components/Services/ServiceSection";
import ServiceProcessSection from "@/components/Services/ProcessSection";
import ServiceIndustrySection from "@/components/Services/IndustrySection";
import ServiceToolsSection from "@/components/Services/ToolsSection";
import ServiceFaqSection from "@/components/Services/FaqSection";
import FooterSection from "@/components/Home/FooterSection";

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/services/fractional-cfo', {
    title: "Fractional CFO | Virtual Xcellence",
    description: "Part-time senior finance leadership for planning, reporting, cash flow and fundraising.",
    keywords: [
      "Virtual Xcellence Fractional CFO",
      "fractional CFO services",
      "financial leadership consulting",
      "interim CFO services",
      "startup financial advisor",
      "CFO as a service",
      "financial planning consulting",
      "cash flow management",
      "fundraising support",
      "financial modeling",
      "compliance consulting",
      "M&A advisory",
      "investor relations",
      "financial forecasting",
      "working capital management",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/fractional-cfo"
  });
}

const FractionalCFOPage = (): ReactElement => {
  // Challenge Data for Fractional CFO
  const challengeData = {
    subtitle: "",
    title: "The Challenges Businesses Face",
    description: "Our Fractional CFO model bridges this gap by providing executive-level financial expertise at a fraction of the cost.",
    challenges: [
      "Lack of financial visibility and forecasting",
      "Poor cash flow management leading to operational risks",
      "Difficulty preparing for investment rounds or M&A",
      "Complex compliance and taxation requirements across regions",
      "Absence of strategic financial planning aligned to growth",
    ],
  };

  // Service Data for Fractional CFO
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Fractional CFO Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Financial Planning & Analysis (FP&A)",
        description: "Building accurate forecasts and budgets.",
        items: [
          "Defining KPIs and financial dashboards",
          "Scenario modeling for growth decisions",
          "Budget planning and variance analysis"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cfo/financial.png"
      },
      {
        id: 2,
        number: "02",
        title: "Cash Flow & Working Capital Management",
        description: "Cash flow monitoring and optimization.",
        items: [
          "Debt and credit management strategies",
          "Vendor payment and collection strategies",
          "Working capital optimization"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cfo/cash-flow.png"
      },
      {
        id: 3,
        number: "03",
        title: "Fundraising & Investor Relations",
        description: "Preparing for seed, Series A/B, and further funding rounds.",
        items: [
          "Financial due diligence readiness",
          "Investor pitch and financial modeling support",
          "Valuation and term sheet analysis"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cfo/fundraising.png"
      },
      {
        id: 4,
        number: "04",
        title: "Compliance, Audit & Risk Management",
        description: "Ensuring compliance with tax regulations across jurisdictions.",
        items: [
          "Audit preparation and governance policies",
          "Risk assessment and mitigation frameworks",
          "Cross-border compliance support"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cfo/compliance.png"
      },
      {
        id: 5,
        number: "05",
        title: "M&A & Expansion Strategy",
        description: "Financial modeling for mergers and acquisitions.",
        items: [
          "Valuation support and transaction advisory",
          "Market entry feasibility studies (esp. Middle East)",
          "Due diligence and integration planning"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/fractional-cfo/expansion.png"
      }
    ]
  };

  // Process Data for Fractional CFO
  const processData = [
    {
      title: "Assess",
      text: "Review financial health and key pain points",
      number: "01"
    },
    {
      title: "Plan", 
      text: "Define short-term goals and long-term financial roadmap",
      number: "02"
    },
    {
      title: "Execute",
      text: "Oversee accounting, reporting, and cash flow",
      number: "03"
    },
    {
      title: "Scale",
      text: "Support fundraising, expansion, and strategic decisions",
      number: "04"
    },
    {
      title: "Monitor",
      text: "Provide ongoing reporting and risk management",
      number: "05"
    }
  ];

  // Industry Data for Fractional CFO
  const industryData = [
    {
      title: "Startups",
      description: "Needing fundraising, investor-ready models",
      number: "01",
      link: "#",
      icon: "Rocket"
    },
    {
      title: "SMEs",
      description: "Wanting to scale profitably with financial discipline",
      number: "02",
      link: "#",
      icon: "Building2"
    },
    {
      title: "Enterprises",
      description: "Requiring interim CFO during leadership transitions",
      number: "03",
      link: "#",
      icon: "Users"
    },
    {
      title: "Global Expansions",
      description: "Companies entering the Middle East & North America",
      number: "04",
      link: "#",
      icon: "Globe"
    }
  ];

  // Tools Data for Fractional CFO
  const toolsData = [
    {
      title: "Accounting & Finance Tools",
      tools: [
        { name: "QuickBooks", icon: "/assets/imgs/tools/quickbooks.png" },
        { name: "Xero", icon: "/assets/imgs/tools/xero.png" },
        { name: "SAP", icon: "/assets/imgs/tools/sap.png" },
        { name: "Oracle NetSuite", icon: "/assets/imgs/tools/oracle-netsuite.png" }
      ]
    },
    {
      title: "Forecasting & Modeling", 
      tools: [
        { name: "Excel Advanced Models", icon: "/assets/imgs/tools/excel.png" },
        { name: "Adaptive Insights", icon: "/assets/imgs/tools/adaptive-insight.png" }
      ]
    },
    {
      title: "BI & Dashboards",
      tools: [
        { name: "Power BI", icon: "/assets/imgs/tools/power=bi.png" },
        { name: "Tableau", icon: "/assets/imgs/tools/tableau.png" },
        { name: "Google Data Studio", icon: "/assets/imgs/tools/google-data-studio.png" }
      ]
    },
    {
      title: "Compliance & Audit",
      tools: [
        { name: "IFRS", icon: "/assets/imgs/tools/IFRS.png" },
        { name: "GAAP", icon: "/assets/imgs/tools/gaap.png" },
        { name: "SOX Frameworks", icon: "/assets/imgs/tools/sox.png" }
      ]
    }
  ];

  // Business Impact Data for Fractional CFO
  const businessImpactData = {
    title: "What to expect",
    description: "Reliable monthly figures, a cash forecast you can plan with and a clear view of what drives your margin.",
    description2: "We agree the first 90 days with you in writing, including which reports you will have and when.",
  };

  // Industry Applications Data for Fractional CFO
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "This suits startups preparing to raise money, growing companies that need financial discipline, larger companies between CFOs, and businesses expanding into the Middle East or North America.",
  };

  // Why Work With Us Data for Fractional CFO
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "You choose the person. See the CV, interview them and speak to a reference before anyone starts.",
    description2: "Days per month, decision rights and notice period are set out in the contract.",
  };

  // FAQ Data for Fractional CFO
  const faqData = [
    {
      question: "How flexible is your engagement model?",
      answer: "We offer part-time, project-based, or interim CFO roles.",
    },
    {
      question: "Do you work with investor-backed startups?",
      answer: "Yes. We help with financial models, investor reporting and preparation for due diligence.",
    },
    {
      question: "Can you support cross-border compliance?",
      answer: "We can support expansion in the Middle East and North America, and work with local tax and legal advisers on regulation.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Fractional CFO"
            subtext="Part-time senior finance leadership for planning, reporting, cash flow and fundraising."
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
            sectionSubtitle="From first review to a steady monthly rhythm"
          />
          <IndustryApplicationsSection 
            applicationsData={industryApplicationsData} 
          />
          <ServiceIndustrySection 
            industryData={industryData}
            sectionTitle="Ideal for..."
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
            sectionTitle="Fractional CFO FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Need a finance leader for a few days a month?"
          buttonLink="/contact?topic=advisory"
        />
    </div>
  );
};

export default FractionalCFOPage;

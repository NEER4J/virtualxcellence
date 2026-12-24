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
  return createRuntimePageMetadata('/services/cloud-infrastructure', {
    title: "Cloud & Infrastructure | Virtual Xcellence",
    description: "Cloud assessment, migration, DevOps and managed infrastructure across AWS, Azure and Google Cloud.",
    keywords: [
      "Virtual Xcellence cloud services",
      "cloud migration services",
      "infrastructure modernization",
      "hybrid cloud solutions",
      "DevOps automation",
      "cloud security services",
      "AWS migration",
      "Azure cloud services",
      "Google Cloud Platform",
      "infrastructure as code",
      "cloud managed services",
      "multi-cloud solutions",
      "cloud compliance",
      "cloud cost optimization",
      "cloud architecture",
    ],
    canonicalUrl: "https://virtualxcellence.com/services/cloud-infrastructure"
  });
}

const CloudInfrastructurePage = (): ReactElement => {
  // Challenge Data for Cloud & Infrastructure
  const challengeData = {
    subtitle: "",
    title: "Why Cloud & Infrastructure Matter",
    description: "Virtual Xcellence provides the strategy, tools, and execution needed to transform IT into a competitive advantage.",
    challenges: [
      "Legacy systems slow down agility and increase costs",
      "Modern businesses demand always-on availability and global scalability",
      "Security and compliance are critical for regulated industries",
      "Cloud adoption accelerates innovation, automation, and AI integration",
    ],
  };

  // Service Data for Cloud & Infrastructure
  const serviceData = {
    sectionSubtitle: "",
    sectionTitle: "Our Cloud & Infrastructure Offerings",
    viewAllLink: "#",
    viewAllText: "View All Services",
    services: [
      {
        id: 1,
        number: "01",
        title: "Cloud Migration & Modernization",
        description: "Seamless migration from legacy to AWS, Azure, or GCP.",
        items: [
          "Application re-architecture for cloud-native models",
          "Data migration, integration, and governance",
          "Legacy system modernization"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cloud-infrastructure/cloud-migration.png"
      },
      {
        id: 2,
        number: "02",
        title: "Hybrid & Multi-Cloud Solutions",
        description: "Design resilient and cost-optimized IT ecosystems.",
        items: [
          "Balance workloads across public, private, and hybrid clouds",
          "Vendor-agnostic architecture tailored to business needs",
          "Multi-cloud governance and management"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cloud-infrastructure/hybrid-multi-cloud.png"
      },
      {
        id: 3,
        number: "03",
        title: "DevOps & Infrastructure Automation",
        description: "CI/CD pipeline design and management.",
        items: [
          "Infrastructure as Code (IaC) with Terraform, Ansible",
          "Automated deployments and monitoring for faster innovation",
          "Container orchestration with Kubernetes"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cloud-infrastructure/devops.png"
      },
      {
        id: 4,
        number: "04",
        title: "Security & Compliance",
        description: "Zero-trust cloud security frameworks.",
        items: [
          "Controls mapped to GDPR, HIPAA and ISO 27001",
          "Identity & access management (IAM) solutions",
          "Cloud security monitoring and threat detection"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cloud-infrastructure/security-compliance.png"
      },
      {
        id: 5,
        number: "05",
        title: "Scalable Hosting & Managed Services",
        description: "Cloud operations and monitoring to agreed service hours.",
        items: [
          "Backup, disaster recovery, and business continuity",
          "Performance tuning and cost optimization",
          "Managed cloud operations and support"
        ],
        detailsLink: "#",
        itemLink: "#",
        image: "/assets/imgs/services/cloud-infrastructure/scalable-hosting.png"
      }
    ]
  };

  // Process Data for Cloud & Infrastructure
  const processData = [
    {
      title: "Assess",
      text: "Evaluate current infrastructure and cloud readiness",
      number: "01"
    },
    {
      title: "Plan", 
      text: "Design cloud architecture and migration strategy",
      number: "02"
    },
    {
      title: "Migrate",
      text: "Move workloads in small groups with planned downtime",
      number: "03"
    },
    {
      title: "Optimize",
      text: "Fine-tune performance, security, and costs",
      number: "04"
    },
    {
      title: "Manage",
      text: "Provide ongoing monitoring and support",
      number: "05"
    }
  ];

  

  // Tools Data for Cloud & Infrastructure
  const toolsData = [
    {
      title: "Cloud Providers",
      tools: [
        { name: "AWS", icon: "/assets/imgs/tools/aws.png" },
        { name: "Azure", icon: "/assets/imgs/tools/azure.png" },
        { name: "Google Cloud", icon: "/assets/imgs/tools/google-cloude.png" },
        { name: "Oracle Cloud", icon: "/assets/imgs/tools/oracle-cloud.png" }
      ]
    },
    {
      title: "Automation & DevOps", 
      tools: [
        { name: "Terraform", icon: "/assets/imgs/tools/terraform.jpg" },
        { name: "Ansible", icon: "/assets/imgs/tools/ansible.jpg" },
        { name: "Jenkins", icon: "/assets/imgs/tools/jenkins.jpg" },
        { name: "Kubernetes", icon: "/assets/imgs/tools/kubernetes.jpg" },
        { name: "Docker", icon: "/assets/imgs/tools/docker.jpg" }
      ]
    },
    {
      title: "Security Tools",
      tools: [
        { name: "Palo Alto", icon: "/assets/imgs/tools/palo-alto.png" },
        { name: "Fortinet", icon: "/assets/imgs/tools/fortinet.png" },
        { name: "CrowdStrike", icon: "/assets/imgs/tools/crowd-strike.png" },
        { name: "Okta", icon: "/assets/imgs/tools/okta.png" }
      ]
    },
    {
      title: "Monitoring & Optimization",
      tools: [
        { name: "Datadog", icon: "/assets/imgs/tools/datadog.png" },
        { name: "New Relic", icon: "/assets/imgs/tools/new-relic.png" },
        { name: "Prometheus", icon: "/assets/imgs/tools/prometheus.png" },
        { name: "Grafana", icon: "/assets/imgs/tools/grafana.png" }
      ]
    }
  ];

  // Business Impact Data for Cloud & Infrastructure
  const businessImpactData = {
    title: "What to measure",
    description: "Before moving anything we record current cost, availability and release frequency. The migration plan states what each should be afterwards.",
    description2: "Some workloads are better left where they are. The assessment tells you which.",
  };

  // Industry Applications Data for Cloud & Infrastructure
  const industryApplicationsData = {
    title: "Where it is used",
    description: "Every sector has its own systems and rules, so we adapt the approach to yours.",
    description2: "We plan hosting around HIPAA requirements in healthcare, transaction loads in finance, data residency in government, seasonal peaks in retail and connected equipment in manufacturing.",
  };

  // Why Work With Us Data for Cloud & Infrastructure
  const whyWorkWithUsData = {
    title: "How we work with you",
    description: "We move workloads in small groups with a tested way back for each one, and your team works alongside ours.",
    description2: "Infrastructure is defined in code that you own, so another supplier could take it over.",
  };

  // FAQ Data for Cloud & Infrastructure
  const faqData = [
    {
      question: "How long does a typical cloud migration take?",
      answer: "It depends on the number of systems and how they connect. The assessment gives you a timeline, including any planned downtime.",
    },
    {
      question: "Can you work with our in-house IT team?",
      answer: "Yes. Your team is involved from the assessment onwards and takes part in each move.",
    },
    {
      question: "Is cloud really secure?",
      answer: "Yes, when it's set up properly. Most cloud incidents come from configuration and access mistakes, so we check both continuously.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
        <main>
          <Breadcrumb
            title="Cloud & Infrastructure"
            subtext="Assessment, migration, release automation and managed operations across AWS, Azure and Google Cloud."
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
            sectionTitle="Our Cloud Implementation Approach"
            sectionSubtitle="Small, reversible steps from assessment to steady operation"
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
            sectionTitle="Cloud & Infrastructure FAQ"
          />
        </main>
        <FooterSection
          ctaHeading="Planning a migration, or fixing one?"
          buttonLink="/contact?topic=engineering"
        />
    </div>
  );
};

export default CloudInfrastructurePage;

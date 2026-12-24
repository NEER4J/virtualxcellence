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
  return createRuntimePageMetadata('/industries/manufacturing', {
    title: "Industrial & Manufacturing | Virtual Xcellence",
    description: "Predictive maintenance, quality control, connected equipment and supply chain systems.",
    keywords: [
      "Virtual Xcellence manufacturing",
      "Industry 4.0 solutions",
      "smart factory automation",
      "IoT manufacturing",
      "manufacturing technology consulting",
      "production optimization",
      "predictive maintenance",
      "manufacturing software development",
      "supply chain automation",
      "quality control systems",
      "manufacturing data analytics",
      "robotic process automation",
      "manufacturing cybersecurity",
      "digital twin solutions",
      "manufacturing AI",
    ],
    canonicalUrl: "https://virtualxcellence.com/industries/manufacturing"
  });
}

const ManufacturingPage = (): ReactElement => {
  // Manufacturing Industry Data
  const industryData = {
    overview: {
      title: "Manufacturing Industry",
      description: "Manufacturers need less unplanned downtime, steadier quality and better use of the data their equipment already produces. We connect new tools to existing machines and systems.",
      imageSrc: "/assets/imgs/industries/manufacturing/industry.jpg",
      imageAlt: "Manufacturing Technology Solutions"
    },
    challenges: {
      title: "Common challenges",
      challenges: [
        { text: "Implementing Industry 4.0 and smart factory technologies" },
        { text: "Optimizing production efficiency and reducing downtime" },
        { text: "Ensuring quality control and compliance standards" },
        { text: "Managing complex supply chain operations" },
        { text: "Integrating legacy systems with modern technology" }
      ]
    },
    solutions: {
      title: "Where we can help",
      description: "The areas we most often work on in this sector.",
      solutions: [
        {
          title: "Smart Factory & IoT Integration",
          items: [
            "IoT sensor networks for real-time monitoring",
            "Connected equipment and production line automation"
          ]
        },
        {
          title: "Predictive Maintenance & Analytics",
          items: [
            "AI-powered equipment failure prediction",
            "Maintenance scheduling optimization"
          ]
        },
        {
          title: "Quality Control & Inspection Systems",
          items: [
            "Automated quality inspection using computer vision",
            "Real-time quality monitoring and reporting"
          ]
        },
        {
          title: "Supply Chain & Inventory Management",
          items: [
            "End-to-end supply chain visibility",
            "Automated inventory optimization"
          ]
        },
        {
          title: "Production Planning & Optimization",
          items: [
            "AI-driven production scheduling",
            "Resource allocation and capacity planning"
          ]
        }
      ]
    },
    technologies: {
      title: "Tools and technologies",
      technologies: [
        {
          title: "IoT & Sensors",
          technologies: [
            { name: "Industrial IoT", icon: "/assets/imgs/tools/industriai-iot.png" },
            { name: "Edge Computing", icon: "/assets/imgs/tools/edge-computing.png" },
            { name: "Sensor Networks", icon: "/assets/imgs/tools/sensor-netwrok.png" }
          ]
        },
        {
          title: "AI/ML",
          technologies: [
            { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
            { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
            { name: "Computer Vision", icon: "/assets/imgs/tools/computer-vison.png" }
          ]
        },
        {
          title: "Cloud & Analytics",
          technologies: [
            { name: "AWS IoT", icon: "/assets/imgs/tools/aws.png" },
            { name: "Azure IoT", icon: "/assets/imgs/tools/azure.png" },
            { name: "Time Series Analytics", icon: "/assets/imgs/tools/time-series-analytics.png" }
          ]
        },
        {
          title: "Automation",
          technologies: [
            { name: "PLC Integration", icon: "/assets/imgs/tools/plc.png" },
            { name: "SCADA Systems", icon: "/assets/imgs/tools/scada.png" },
            { name: "RPA for Manufacturing", icon: "/assets/imgs/tools/rpa.png" }
          ]
        },
        {
          title: "Security",
          technologies: [
            { name: "Industrial Cybersecurity", icon: "/assets/imgs/tools/industrial-cybersecurity.png" },
            { name: "Network Segmentation", icon: "/assets/imgs/tools/network-segmentation.png" }
          ]
        }
      ]
    },
    impact: {
      title: "What clients aim for",
      impacts: [
        { text: "Less unplanned equipment downtime" },
        { text: "Improved production efficiency and throughput" },
        { text: "Enhanced quality control and defect reduction" },
        { text: "Optimized supply chain and inventory management" }
      ]
    }
  };

  // FAQ Data for Manufacturing
  const faqData = [
    {
      question: "How do you implement Industry 4.0 solutions in manufacturing?",
      answer: "We help manufacturers implement Industry 4.0 by integrating IoT sensors, AI-powered analytics, and automation systems to create smart, connected production facilities.",
    },
    {
      question: "Can you integrate with existing manufacturing equipment?",
      answer: "Yes. We usually add sensors or gateways to existing equipment before recommending a replacement.",
    },
    {
      question: "Do you provide predictive maintenance solutions?",
      answer: "Yes. Predictive maintenance needs enough failure history to learn from, so we check your data first.",
    },
    {
      question: "How do you ensure manufacturing data security?",
      answer: "We implement comprehensive security measures including network segmentation, data encryption, and access controls to protect your manufacturing data and intellectual property.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <Breadcrumb
          image={media.logisticsHeader.src}
          title="Industrial & Manufacturing"
          subtext="Predictive maintenance, quality control, connected equipment and supply chain systems."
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
          sectionTitle="Manufacturing Technology FAQ"
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default ManufacturingPage;

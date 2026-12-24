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
  return createRuntimePageMetadata('/industries/retail', {
    title: "Retail & E-commerce | Virtual Xcellence",
    description: "Commerce platforms, inventory, demand forecasting and customer service across stores and online.",
    keywords: [
      "Virtual Xcellence retail ecommerce",
      "e-commerce platform development",
      "omnichannel retail solutions",
      "digital commerce technology",
      "retail technology consulting",
      "e-commerce software development",
      "customer experience optimization",
      "inventory management systems",
      "payment processing solutions",
      "retail analytics",
      "mobile commerce apps",
      "retail automation",
      "e-commerce cybersecurity",
      "personalization engines",
      "retail AI solutions",
    ],
    canonicalUrl: "https://virtualxcellence.com/industries/retail"
  });
}

const RetailEcommercePage = (): ReactElement => {
  // Retail & E-commerce Industry Data
  const industryData = {
    overview: {
      title: "Retail & E-commerce Industry",
      description: "Retailers have to keep stock, prices and customer service consistent across stores, websites and marketplaces. We connect those channels and use the data to plan better.",
      imageSrc: "/assets/imgs/industries/retail/industry.jpg",
      imageAlt: "Retail & E-commerce Technology Solutions"
    },
    challenges: {
      title: "Common challenges",
      challenges: [
        { text: "Keeping service consistent across channels" },
        { text: "Managing complex inventory across multiple channels" },
        { text: "Personalizing customer interactions at scale" },
        { text: "Ensuring secure payment processing and PCI compliance" },
        { text: "Optimizing supply chain and logistics operations" }
      ]
    },
    solutions: {
      title: "Where we can help",
      description: "The areas we most often work on in this sector.",
      solutions: [
        {
          title: "E-commerce Platforms & Marketplaces",
          items: [
            "Custom e-commerce website development",
            "Multi-vendor marketplace solutions"
          ]
        },
        {
          title: "Omnichannel Customer Experience",
          items: [
            "Unified customer data platforms",
            "Cross-channel inventory management systems"
          ]
        },
        {
          title: "AI-Powered Personalization & Analytics",
          items: [
            "Recommendation engines and personalization",
            "Customer behavior analytics and insights"
          ]
        },
        {
          title: "Mobile Commerce & Apps",
          items: [
            "Native and cross-platform mobile apps",
            "Progressive Web App (PWA) solutions"
          ]
        },
        {
          title: "Payment & Security Solutions",
          items: [
            "Secure payment gateway integration",
            "Fraud detection and prevention systems"
          ]
        }
      ]
    },
    technologies: {
      title: "Tools and technologies",
      technologies: [
        {
          title: "E-commerce Platforms",
          technologies: [
            { name: "Shopify", icon: "/assets/imgs/tools/shopify.png" },
            { name: "Magento", icon: "/assets/imgs/tools/magento.png" },
            { name: "WooCommerce", icon: "/assets/imgs/tools/woocommerce.png" }
          ]
        },
        {
          title: "AI/ML",
          technologies: [
            { name: "TensorFlow", icon: "/assets/imgs/tools/tensorflow.png" },
            { name: "PyTorch", icon: "/assets/imgs/tools/pytorch.png" },
            { name: "Recommendation APIs", icon: "/assets/imgs/tools/api.png" }
          ]
        },
        {
          title: "Cloud & Infrastructure",
          technologies: [
            { name: "AWS Commerce", icon: "/assets/imgs/tools/aws.png" },
            { name: "Google Cloud", icon: "/assets/imgs/tools/google-cloude.png" }
          ]
        },
        {
          title: "Payment & Security",
          technologies: [
            { name: "Stripe", icon: "/assets/imgs/tools/stripe.png" },
            { name: "PayPal", icon: "/assets/imgs/tools/paypal.png" },
            { name: "PCI-DSS compliance", icon: "/assets/imgs/tools/pci-dss.png" }
          ]
        },
        {
          title: "Mobile Development",
          technologies: [
            { name: "React Native", icon: "/assets/imgs/tools/react-native.png" },
            { name: "Flutter", icon: "/assets/imgs/tools/flutter.png" }
          ]
        }
      ]
    },
    impact: {
      title: "What clients aim for",
      impacts: [
        { text: "Increased conversion rates and customer satisfaction" },
        { text: "Lower stock-holding and handling costs" },
        { text: "Enhanced personalization leading to higher customer lifetime value" },
        { text: "Streamlined inventory management and reduced stockouts" }
      ]
    }
  };

  // FAQ Data for Retail & E-commerce
  const faqData = [
    {
      question: "How do you create omnichannel retail experiences?",
      answer: "We develop integrated solutions that connect online and offline channels, so stock, prices and customer history match on web, mobile and in store.",
    },
    {
      question: "Can you integrate with existing e-commerce platforms?",
      answer: "Yes. We work with Shopify, Magento, WooCommerce and custom platforms.",
    },
    {
      question: "Do you provide mobile commerce app development?",
      answer: "Yes. We build native and cross-platform shopping apps with features like product catalogs, secure payments, and personalized shopping experiences.",
    },
    {
      question: "How do you handle retail data security and PCI compliance?",
      answer: "We use an established payment provider so card data doesn't pass through your systems, and protect customer data with encryption and access controls.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <Breadcrumb
          image={media.retail.src}
          title="Retail & E-commerce"
          subtext="Commerce platforms, inventory, demand forecasting and customer service across stores and online."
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
          sectionTitle="Retail & E-commerce Technology FAQ"
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default RetailEcommercePage;

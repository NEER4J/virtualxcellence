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
  return createRuntimePageMetadata('/industries/education', {
    title: "Education | Virtual Xcellence",
    description: "Learning platforms, virtual classrooms and administration systems that staff and students can use without training.",
    keywords: [
      "Virtual Xcellence education",
      "EdTech solutions",
      "learning management systems",
      "virtual classroom platforms",
      "educational technology consulting",
      "online learning platforms",
      "student information systems",
      "educational software development",
      "learning analytics",
      "educational AI solutions",
      "school management systems",
      "educational cybersecurity",
      "digital learning tools",
      "educational data analytics",
      "e-learning platforms",
    ],
    canonicalUrl: "https://virtualxcellence.com/industries/education"
  });
}

const EducationPage = (): ReactElement => {
  // Education Industry Data
  const industryData = {
    overview: {
      title: "Education Industry",
      description: "Schools, universities and training providers have to support remote and in-person learning while administration grows. We build and connect the systems behind both.",
      imageSrc: "/assets/imgs/industries/education/industry.jpg",
      imageAlt: "Education Technology Solutions"
    },
    challenges: {
      title: "Common challenges",
      challenges: [
        { text: "Adapting to hybrid and remote learning environments" },
        { text: "Ensuring student data privacy and FERPA compliance" },
        { text: "Managing diverse learning styles and accessibility needs" },
        { text: "Integrating technology with existing educational systems" },
        { text: "Measuring and improving learning outcomes effectively" }
      ]
    },
    solutions: {
      title: "Where we can help",
      description: "The areas we most often work on in this sector.",
      solutions: [
        {
          title: "Learning Management Systems & Virtual Classrooms",
          items: [
            "Interactive virtual classroom platforms with video conferencing",
            "AI-powered learning analytics and progress tracking"
          ]
        },
        {
          title: "Student Information & Administrative Systems",
          items: [
            "Comprehensive student information management",
            "Automated enrollment and academic record keeping"
          ]
        },
        {
          title: "Mobile Learning & Accessibility Solutions",
          items: [
            "Cross-platform mobile learning applications",
            "Accessibility features for diverse learning needs"
          ]
        },
        {
          title: "Assessment & Analytics Platforms",
          items: [
            "Automated grading and feedback systems",
            "Learning outcome analytics and reporting"
          ]
        },
        {
          title: "Content Management & Collaboration Tools",
          items: [
            "Digital content creation and distribution platforms",
            "Collaborative learning and project management tools"
          ]
        }
      ]
    },
    technologies: {
      title: "Tools and technologies",
      technologies: [
        {
          title: "Learning Platforms",
          technologies: [
            { name: "Moodle", icon: "/assets/imgs/tools/moodle.png" },
            { name: "Canvas LMS", icon: "/assets/imgs/tools/canvas.png" },
            { name: "Blackboard", icon: "/assets/imgs/tools/blackboard.png" }
          ]
        },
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
            { name: "AWS Education", icon: "/assets/imgs/tools/aws.png" },
            { name: "Google Workspace", icon: "/assets/imgs/tools/google-wrokspace.png" }
          ]
        },
        {
          title: "Security & Compliance",
          technologies: [
            { name: "FERPA compliance", icon: "/assets/imgs/tools/ferpa.png" },
            { name: "Data encryption", icon: "/assets/imgs/tools/encryption.png" }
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
        { text: "Enhanced student engagement and learning outcomes" },
        { text: "Less time spent on administration" },
        { text: "Improved accessibility for diverse learning needs" },
        { text: "Better data-driven insights for educational decision-making" }
      ]
    }
  };

  // FAQ Data for Education
  const faqData = [
    {
      question: "How do you create engaging virtual learning experiences?",
      answer: "We develop interactive virtual classroom platforms with features like video conferencing, real-time collaboration tools, and AI-powered learning analytics to enhance student engagement.",
    },
    {
      question: "Can you integrate with existing school management systems?",
      answer: "Yes, through the interfaces your current system supports.",
    },
    {
      question: "Do you provide mobile learning app development?",
      answer: "Yes. We build mobile learning applications that let students read course materials, join discussions and complete assignments on any device.",
    },
    {
      question: "How do you ensure student data privacy and FERPA compliance?",
      answer: "We use encryption, role-based access and audit logs, and design around the privacy law that applies to you, such as FERPA.",
    },
  ];

  return (
    <div className="body-wrapper body-inner-page">
      <main>
        <Breadcrumb
          title="Education"
          subtext="Learning platforms, virtual classrooms and administration systems that staff and students can use without training."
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
          sectionTitle="Education Technology FAQ"
        />
      </main>
      
      <FooterSection />
    </div>
  );
};

export default EducationPage;

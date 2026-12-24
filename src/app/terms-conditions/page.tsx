import LegalPage from "@/components/site/LegalPage";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/terms-conditions', {
    title: "Terms & Conditions || Virtual Xcellence - AI, Automation & Business Transformation",
    description: "Read Virtual Xcellence's Terms & Conditions. Understand our terms of service, user agreements, and policies for using our digital solutions and services.",
    keywords: [
      "Virtual Xcellence terms and conditions",
      "technology consulting terms",
      "AI automation terms",
      "business transformation terms",
      "cybersecurity terms",
      "cloud consulting terms",
      "fractional CTO terms",
      "fractional CFO terms",
      "business process outsourcing terms",
      "digital transformation terms",
      "technology solutions terms",
      "terms of service",
      "user agreement",
      "legal terms",
      "service agreement",
    ],
    canonicalUrl: "https://virtualxcellence.com/terms-conditions"
  });
}

const contents = [
  { id: "introduction", label: "Introduction" },
  { id: "acceptance-of-terms", label: "Acceptance of Terms" },
  { id: "services-description", label: "Services Description" },
  { id: "user-responsibilities", label: "User Responsibilities" },
  { id: "service-availability", label: "Service Availability" },
  { id: "intellectual-property-rights", label: "Intellectual Property Rights" },
  { id: "limitation-of-liability", label: "Limitation of Liability" },
  { id: "privacy-policy", label: "Privacy Policy" },
  { id: "termination", label: "Termination" },
  { id: "changes-to-terms", label: "Changes to Terms" },
  { id: "contact-information", label: "Contact Information" },
  { id: "governing-law", label: "Governing Law" },
];

const TermsConditionsPage = () => (
  <LegalPage
    title="Terms and conditions"
    lead="Please read these terms and conditions carefully before using our services. By accessing or using Virtual Xcellence services, you agree to be bound by these terms."
    contents={contents}
    updated="2026-12-24"
    question="Have questions about our terms?"
  >
    <h2 id="introduction">1. Introduction</h2>
    <p>
    Welcome to Virtual Xcellence. These Terms of Service (&quot;Terms&quot;) govern your use of our website,
    services, and products operated by Virtual Xcellence (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) located at
    28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan.
    </p>
    <p>
    By accessing or using our services, you agree to be bound by these Terms. If you disagree with
    any part of these terms, then you may not access our services.
    </p>
    <h2 id="acceptance-of-terms">2. Acceptance of Terms</h2>
    <p>
    By using our services, you confirm that you have read, understood, and agree to be bound by these
    Terms and our Privacy Policy. These Terms constitute a legally binding agreement between you and
    Virtual Xcellence.
    </p>
    <h2 id="services-description">3. Services Description</h2>
    <p>
    Virtual Xcellence provides digital solutions, consulting, technology services, and outsourcing
    services including but not limited to:
    </p>
    <ul>
    <li>Digital Solution Development</li>
    <li>Technology Consulting</li>
    <li>System Integration</li>
    <li>Business Process Outsourcing (BPO)</li>
    <li>Knowledge Process Outsourcing (KPO)</li>
    <li>Training Services (Microsoft, SAP, Oracle, Project Management)</li>
    <li>AI & Automation Solutions</li>
    </ul>
    <h2 id="user-responsibilities">4. User Responsibilities</h2>
    <p>When using our services, you agree to:</p>
    <ul>
    <li>Provide accurate and complete information</li>
    <li>Use our services only for lawful purposes</li>
    <li>Respect intellectual property rights</li>
    <li>Not interfere with or disrupt our services</li>
    <li>Maintain the confidentiality of any login credentials</li>
    <li>Comply with all applicable laws and regulations</li>
    </ul>
    <h2 id="service-availability">5. Service Availability</h2>
    <p>
    We strive to provide continuous service availability, but we do not guarantee uninterrupted access.
    Our services may be temporarily unavailable due to:
    </p>
    <ul>
    <li>Scheduled maintenance and updates</li>
    <li>Technical difficulties or system failures</li>
    <li>Force majeure events beyond our control</li>
    <li>Third-party service dependencies</li>
    </ul>
    <h2 id="intellectual-property-rights">6. Intellectual Property Rights</h2>
    <p>
    All content, trademarks, and intellectual property on our website and in our services are owned by
    Virtual Xcellence or our licensors. You may not use, reproduce, or distribute any content without
    our written permission.
    </p>
    <h2 id="limitation-of-liability">7. Limitation of Liability</h2>
    <p>
    To the maximum extent permitted by law, Virtual Xcellence shall not be liable for any indirect,
    incidental, special, consequential, or punitive damages, including without limitation, loss of
    profits, data, use, goodwill, or other intangible losses.
    </p>
    <h2 id="privacy-policy">8. Privacy Policy</h2>
    <p>
    Your privacy is important to us. Please review our Privacy Policy, which also governs your use
    of our services, to understand our practices.
    </p>
    <h2 id="termination">9. Termination</h2>
    <p>
    We may terminate or suspend your access to our services immediately, without prior notice or
    liability, for any reason whatsoever, including without limitation if you breach the Terms.
    </p>
    <h2 id="changes-to-terms">10. Changes to Terms</h2>
    <p>
    We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
    If a revision is material, we will try to provide at least 30 days notice prior to any new
    terms taking effect.
    </p>
    <h2 id="contact-information">11. Contact Information</h2>
    <p>
    If you have any questions about these Terms & Conditions, please contact us:
    </p>
    <p><strong>Email:</strong> info@virtualxcellence.com</p>
    <p><strong>Canada:</strong> +1-905-823-7677</p>
    <p><strong>India:</strong> +91 84471 00088</p>
    <h2 id="governing-law">12. Governing Law</h2>
    <p>
    These Terms shall be interpreted and governed by the laws of the Province of Ontario, Canada,
    without regard to its conflict of law provisions.
    </p>
  </LegalPage>
);

export default TermsConditionsPage;

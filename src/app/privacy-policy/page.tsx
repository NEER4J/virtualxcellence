import LegalPage from "@/components/site/LegalPage";
import { Metadata } from "next";
import { generateSeoMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const fallbackMetadata: Metadata = {
    title: "Privacy Policy || Virtual Xcellence - AI, Automation & Business Transformation",
    description:
      "Read Virtual Xcellence's Privacy Policy. Learn how we collect, use, and protect your personal information when you use our digital solutions and services.",
    keywords: [
      "Virtual Xcellence privacy policy",
      "technology consulting privacy policy",
      "AI automation privacy policy",
      "business transformation privacy policy",
      "cybersecurity privacy policy",
      "cloud consulting privacy policy",
      "fractional CTO privacy policy",
      "fractional CFO privacy policy",
      "business process outsourcing privacy policy",
      "digital transformation privacy policy",
      "technology solutions privacy policy",
      "data protection",
      "privacy statement",
      "personal information",
      "data collection",
    ],
    creator: "Virtual Xcellence",
    other: {
      developer: "Virtual Xcellence",
      section: "Privacy Policy Page",
    },
  };

  return generateSeoMetadata('/privacy-policy', fallbackMetadata);
}

const contents = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-your-information", label: "How We Use Your Information" },
  { id: "information-sharing-and-disclosure", label: "Information Sharing and Disclosure" },
  { id: "data-security", label: "Data Security" },
  { id: "cookies-and-tracking-technologies", label: "Cookies and Tracking Technologies" },
  { id: "your-privacy-rights", label: "Your Privacy Rights" },
  { id: "data-retention", label: "Data Retention" },
  { id: "international-data-transfers", label: "International Data Transfers" },
  { id: "children-s-privacy", label: "Children's Privacy" },
  { id: "changes-to-this-privacy-policy", label: "Changes to This Privacy Policy" },
  { id: "contact-us", label: "Contact Us" },
];

const PrivacyPolicyPage = () => (
  <LegalPage
    title="Privacy policy"
    lead="We are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data."
    contents={contents}
    updated="2026-12-24"
    question="Questions about your privacy?"
  >
    <h2 id="introduction">1. Introduction</h2>
    <p>
    Virtual Xcellence (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy
    explains how we collect, use, disclose, and safeguard your information when you visit our website
    or use our services.
    </p>
    <p>
    Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy,
    please do not access our services.
    </p>
    <h2 id="information-we-collect">2. Information We Collect</h2>
    <h3>2.1 Personal Information</h3>
    <p>We may collect personal information that you voluntarily provide to us, including:</p>
    <ul>
    <li>Name and contact information (email, phone number, address)</li>
    <li>Company information and job title</li>
    <li>Payment and billing information</li>
    <li>Communication preferences</li>
    <li>Any other information you choose to provide</li>
    </ul>
    <h3>2.2 Automatically Collected Information</h3>
    <p>We may automatically collect certain information when you use our services:</p>
    <ul>
    <li>IP address and device information</li>
    <li>Browser type and version</li>
    <li>Operating system</li>
    <li>Website usage data and analytics</li>
    <li>Cookies and similar tracking technologies</li>
    </ul>
    <h2 id="how-we-use-your-information">3. How We Use Your Information</h2>
    <p>We use the information we collect for various purposes, including:</p>
    <ul>
    <li>Providing and maintaining our services</li>
    <li>Processing transactions and payments</li>
    <li>Communicating with you about our services</li>
    <li>Improving our website and services</li>
    <li>Sending marketing communications (with your consent)</li>
    <li>Complying with legal obligations</li>
    <li>Protecting our rights and preventing fraud</li>
    </ul>
    <h2 id="information-sharing-and-disclosure">4. Information Sharing and Disclosure</h2>
    <p>We may share your information in the following circumstances:</p>
    <ul>
    <li>With your explicit consent</li>
    <li>With service providers who assist us in operating our business</li>
    <li>To comply with legal obligations or court orders</li>
    <li>To protect our rights, property, or safety</li>
    <li>In connection with a business transfer or merger</li>
    </ul>
    <p>
    We do not sell, trade, or rent your personal information to third parties for marketing purposes.
    </p>
    <h2 id="data-security">5. Data Security</h2>
    <p>
    We implement appropriate technical and organizational security measures to protect your personal
    information against unauthorized access, alteration, disclosure, or destruction. However, no method
    of transmission over the internet or electronic storage is 100% secure.
    </p>
    <h2 id="cookies-and-tracking-technologies">6. Cookies and Tracking Technologies</h2>
    <p>
    We use cookies and similar tracking technologies to enhance your experience on our website.
    You can control cookie settings through your browser preferences.
    </p>
    <p>
    Types of cookies we use:
    </p>
    <ul>
    <li>Essential cookies (required for website functionality)</li>
    <li>Analytics cookies (help us understand website usage)</li>
    <li>Marketing cookies (used for targeted advertising)</li>
    </ul>
    <h2 id="your-privacy-rights">7. Your Privacy Rights</h2>
    <p>Depending on your location, you may have the following rights:</p>
    <ul>
    <li>Access to your personal information</li>
    <li>Correction of inaccurate information</li>
    <li>Deletion of your personal information</li>
    <li>Restriction of processing</li>
    <li>Data portability</li>
    <li>Objection to processing</li>
    <li>Withdrawal of consent</li>
    </ul>
    <h2 id="data-retention">8. Data Retention</h2>
    <p>
    We retain your personal information only for as long as necessary to fulfill the purposes outlined
    in this Privacy Policy, unless a longer retention period is required or permitted by law.
    </p>
    <h2 id="international-data-transfers">9. International Data Transfers</h2>
    <p>
    Your information may be transferred to and processed in countries other than your own. We ensure
    that such transfers comply with applicable data protection laws and implement appropriate safeguards.
    </p>
    <h2 id="children-s-privacy">10. Children&apos;s Privacy</h2>
    <p>
    Our services are not intended for children under 13 years of age. We do not knowingly collect
    personal information from children under 13. If you are a parent or guardian and believe your
    child has provided us with personal information, please contact us.
    </p>
    <h2 id="changes-to-this-privacy-policy">11. Changes to This Privacy Policy</h2>
    <p>
    We may update this Privacy Policy from time to time. We will notify you of any changes by posting
    the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
    </p>
    <h2 id="contact-us">12. Contact Us</h2>
    <p>
    If you have any questions about this Privacy Policy or our privacy practices, please contact us:
    </p>
    <p><strong>Email:</strong> info@virtualxcellence.com</p>
    <p><strong>Canada:</strong> +1-905-823-7677</p>
    <p><strong>India:</strong> +91 84471 00088</p>
  </LegalPage>
);

export default PrivacyPolicyPage;

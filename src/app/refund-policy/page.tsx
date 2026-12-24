import LegalPage from "@/components/site/LegalPage";
import { Metadata } from "next";
import { generateSeoMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const fallbackMetadata: Metadata = {
    title: "Refund Policy || Virtual Xcellence - AI, Automation & Business Transformation",
    description:
      "Read Virtual Xcellence's Refund Policy. Learn about our return and refund terms for products and services, including eligibility, timeframes, and process.",
    keywords: [
      "Virtual Xcellence refund policy",
      "technology consulting refund policy",
      "AI automation refund policy",
      "business transformation refund policy",
      "cybersecurity refund policy",
      "cloud consulting refund policy",
      "fractional CTO refund policy",
      "fractional CFO refund policy",
      "business process outsourcing refund policy",
      "digital transformation refund policy",
      "technology solutions refund policy",
      "return policy",
      "refund terms",
      "money back guarantee",
      "return process",
    ],
    creator: "Virtual Xcellence",
    other: {
      developer: "Virtual Xcellence",
      section: "Refund Policy Page",
    },
  };

  return generateSeoMetadata('/refund-policy', fallbackMetadata);
}

const contents = [
  { id: "introduction", label: "Introduction" },
  { id: "general-return-policy", label: "General Return Policy" },
  { id: "software-and-digital-products", label: "Software and Digital Products" },
  { id: "non-refundable-items", label: "Non-Refundable Items" },
  { id: "refund-process", label: "Refund Process" },
  { id: "refund-timeline", label: "Refund Timeline" },
  { id: "exchanges", label: "Exchanges" },
  { id: "damaged-or-defective-items", label: "Damaged or Defective Items" },
  { id: "your-statutory-rights", label: "Your Statutory Rights" },
  { id: "international-returns", label: "International Returns" },
  { id: "contact-us", label: "Contact Us" },
];

const RefundPolicyPage = () => (
  <LegalPage
    title="Refund policy"
    lead="We want you to be completely satisfied with your purchase. This policy outlines our return and refund terms for products and services."
    contents={contents}
    updated="2026-12-24"
    question="Need help with a return or refund?"
  >
    <h2 id="introduction">1. Introduction</h2>
    <p>
    At Virtual Xcellence, we strive to provide high-quality products and services that meet your expectations.
    This Refund Policy outlines the terms and conditions for returns and refunds for products and services
    purchased through our platform.
    </p>
    <p>
    Please read this policy carefully before making a purchase. By purchasing our products or services,
    you agree to the terms outlined in this Refund Policy.
    </p>
    <h2 id="general-return-policy">2. General Return Policy</h2>
    <p>
    We will accept returns and exchanges for eligible products for <strong>30 days</strong> from the date
    of purchase or download, as applicable. To be eligible for a return:
    </p>
    <ul>
    <li>The product must be returned in like-new condition</li>
    <li>All original packaging, parts, and components must be included</li>
    <li>Instruction manuals and documentation must be returned</li>
    <li>The return must be initiated within the 30-day window</li>
    </ul>
    <h2 id="software-and-digital-products">3. Software and Digital Products</h2>
    <p>
    For packaged software and digital products:
    </p>
    <ul>
    <li>Packaged software must be returned with seal intact</li>
    <li>All media and product keys must be included</li>
    <li>Opened software may be returned if you&apos;re unsatisfied with the license agreement</li>
    <li>No copies of the software may be made or retained</li>
    </ul>
    <h2 id="non-refundable-items">4. Non-Refundable Items</h2>
    <p>
    The following items are <strong>not eligible for return or refund</strong> unless otherwise provided by law:
    </p>
    <ul>
    <li>Digital apps, games, and in-app content</li>
    <li>Subscriptions and recurring services</li>
    <li>Consulting services that have been performed</li>
    <li>Special order products (unless part of a promotional offering)</li>
    <li>Services that have been consumed or delivered</li>
    <li>Custom-developed solutions</li>
    </ul>
    <h2 id="refund-process">5. Refund Process</h2>
    <p>
    To initiate a return or request a refund:
    </p>
    <ol>
    <li>Contact our customer service team at support@virtualxcellence.com</li>
    <li>Provide your order number and reason for return</li>
    <li>Follow the return instructions provided by our team</li>
    <li>Package the item securely with all original components</li>
    <li>Ship the item to the address provided by our team</li>
    </ol>
    <h2 id="refund-timeline">6. Refund Timeline</h2>
    <p>
    Once we receive your returned item and verify it meets our return criteria:
    </p>
    <ul>
    <li>Refunds will be processed within 3-5 business days</li>
    <li>Refunds will be credited to the original payment method</li>
    <li>Original shipping charges may be deducted (except for warranty/license issues)</li>
    <li>You will receive email confirmation once the refund is processed</li>
    </ul>
    <h2 id="exchanges">7. Exchanges</h2>
    <p>
    We offer exchanges for eligible products within the same 30-day return window. Exchange requests
    are subject to product availability and may require additional payment if the replacement item
    has a higher value.
    </p>
    <h2 id="damaged-or-defective-items">8. Damaged or Defective Items</h2>
    <p>
    If you receive a damaged or defective item:
    </p>
    <ul>
    <li>Contact us immediately at support@virtualxcellence.com</li>
    <li>Provide photos of the damage or defect</li>
    <li>We will arrange for a replacement or full refund</li>
    <li>Return shipping costs will be covered by Virtual Xcellence</li>
    </ul>
    <h2 id="your-statutory-rights">9. Your Statutory Rights</h2>
    <p>
    This Refund Policy does not affect your statutory rights as a consumer. You may have additional
    rights under applicable consumer protection laws that cannot be excluded or limited by this policy.
    </p>
    <h2 id="international-returns">10. International Returns</h2>
    <p>
    For international customers, return shipping costs are the responsibility of the customer unless
    the return is due to our error or a defective product. Customs duties and taxes are non-refundable.
    </p>
    <h2 id="contact-us">11. Contact Us</h2>
    <p>
    If you have any questions about our Refund Policy or need assistance with a return, please contact us:
    </p>
    <p><strong>Email:</strong> support@virtualxcellence.com</p>
    <p><strong>Canada:</strong> +1-905-823-7677</p>
    <p><strong>India:</strong> +91 84471 00088</p>
  </LegalPage>
);

export default RefundPolicyPage;

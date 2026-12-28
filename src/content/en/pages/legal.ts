/**
 * One piece of a legal text: a paragraph (with **bold** words where needed), a smaller heading, a list, numbered steps,
 * or a contact detail with its label.
 */
export type LegalBlock = string | { subtitle: string } | { list: string[] } | { steps: string[] } | { label: string; value: string };

export interface LegalText {
  title: string;
  lead: string;
  /** ISO date of the last change to the text. */
  updated: string;
  /** Above the button at the end of the page. */
  question: string;
  /** `id` is part of the address (#introduction), so it stays the same in every language. The contents list shows the titles without their numbers. */
  sections: { id: string; title: string; text: LegalBlock[] }[];
}

/** Legal wording. Change it only when the policy itself changes, and update the date with it. */
export const legal = {
  updated: "Last updated {date}",
  contact: { text: "Write to us and we'll answer by email.", button: "Contact us" },
  privacy: {
    title: "Privacy policy",
    lead: "We are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data.",
    updated: "2026-12-24",
    question: "Questions about your privacy?",
    sections: [
      { id: "introduction", title: "1. Introduction", text: [
        'Virtual Xcellence ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.',
        "Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access our services.",
      ] },
      { id: "information-we-collect", title: "2. Information We Collect", text: [
        { subtitle: "2.1 Personal Information" },
        "We may collect personal information that you voluntarily provide to us, including:",
        { list: [
          "Name and contact information (email, phone number, address)",
          "Company information and job title",
          "Payment and billing information",
          "Communication preferences",
          "Any other information you choose to provide",
        ] },
        { subtitle: "2.2 Automatically Collected Information" },
        "We may automatically collect certain information when you use our services:",
        { list: [
          "IP address and device information",
          "Browser type and version",
          "Operating system",
          "Website usage data and analytics",
          "Cookies and similar tracking technologies",
        ] },
      ] },
      { id: "how-we-use-your-information", title: "3. How We Use Your Information", text: [
        "We use the information we collect for various purposes, including:",
        { list: [
          "Providing and maintaining our services",
          "Processing transactions and payments",
          "Communicating with you about our services",
          "Improving our website and services",
          "Sending marketing communications (with your consent)",
          "Complying with legal obligations",
          "Protecting our rights and preventing fraud",
        ] },
      ] },
      { id: "information-sharing-and-disclosure", title: "4. Information Sharing and Disclosure", text: [
        "We may share your information in the following circumstances:",
        { list: [
          "With your explicit consent",
          "With service providers who assist us in operating our business",
          "To comply with legal obligations or court orders",
          "To protect our rights, property, or safety",
          "In connection with a business transfer or merger",
        ] },
        "We do not sell, trade, or rent your personal information to third parties for marketing purposes.",
      ] },
      { id: "data-security", title: "5. Data Security", text: [
        "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.",
      ] },
      { id: "cookies-and-tracking-technologies", title: "6. Cookies and Tracking Technologies", text: [
        "We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences.",
        "Types of cookies we use:",
        { list: [
          "Essential cookies (required for website functionality)",
          "Analytics cookies (help us understand website usage)",
          "Marketing cookies (used for targeted advertising)",
        ] },
      ] },
      { id: "your-privacy-rights", title: "7. Your Privacy Rights", text: [
        "Depending on your location, you may have the following rights:",
        { list: [
          "Access to your personal information",
          "Correction of inaccurate information",
          "Deletion of your personal information",
          "Restriction of processing",
          "Data portability",
          "Objection to processing",
          "Withdrawal of consent",
        ] },
      ] },
      { id: "data-retention", title: "8. Data Retention", text: [
        "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.",
      ] },
      { id: "international-data-transfers", title: "9. International Data Transfers", text: [
        "Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.",
      ] },
      { id: "children-s-privacy", title: "10. Children's Privacy", text: [
        "Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.",
      ] },
      { id: "changes-to-this-privacy-policy", title: "11. Changes to This Privacy Policy", text: [
        'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.',
      ] },
      { id: "contact-us", title: "12. Contact Us", text: [
        "If you have any questions about this Privacy Policy or our privacy practices, please contact us:",
        { label: "Email", value: "info@virtualxcellence.com" },
        { label: "Canada", value: "+1-905-823-7677" },
        { label: "India", value: "+91 84471 00088" },
      ] },
    ],
  } as LegalText,
  terms: {
    title: "Terms and conditions",
    lead: "Please read these terms and conditions carefully before using our services. By accessing or using Virtual Xcellence services, you agree to be bound by these terms.",
    updated: "2026-12-24",
    question: "Have questions about our terms?",
    sections: [
      { id: "introduction", title: "1. Introduction", text: [
        'Welcome to Virtual Xcellence. These Terms of Service ("Terms") govern your use of our website, services, and products operated by Virtual Xcellence ("Company," "we," "us," or "our") located at 28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan.',
        "By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access our services.",
      ] },
      { id: "acceptance-of-terms", title: "2. Acceptance of Terms", text: [
        "By using our services, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. These Terms constitute a legally binding agreement between you and Virtual Xcellence.",
      ] },
      { id: "services-description", title: "3. Services Description", text: [
        "Virtual Xcellence provides digital solutions, consulting, technology services, and outsourcing services including but not limited to:",
        { list: [
          "Digital Solution Development",
          "Technology Consulting",
          "System Integration",
          "Business Process Outsourcing (BPO)",
          "Knowledge Process Outsourcing (KPO)",
          "Training Services (Microsoft, SAP, Oracle, Project Management)",
          "AI & Automation Solutions",
        ] },
      ] },
      { id: "user-responsibilities", title: "4. User Responsibilities", text: [
        "When using our services, you agree to:",
        { list: [
          "Provide accurate and complete information",
          "Use our services only for lawful purposes",
          "Respect intellectual property rights",
          "Not interfere with or disrupt our services",
          "Maintain the confidentiality of any login credentials",
          "Comply with all applicable laws and regulations",
        ] },
      ] },
      { id: "service-availability", title: "5. Service Availability", text: [
        "We strive to provide continuous service availability, but we do not guarantee uninterrupted access. Our services may be temporarily unavailable due to:",
        { list: [
          "Scheduled maintenance and updates",
          "Technical difficulties or system failures",
          "Force majeure events beyond our control",
          "Third-party service dependencies",
        ] },
      ] },
      { id: "intellectual-property-rights", title: "6. Intellectual Property Rights", text: [
        "All content, trademarks, and intellectual property on our website and in our services are owned by Virtual Xcellence or our licensors. You may not use, reproduce, or distribute any content without our written permission.",
      ] },
      { id: "limitation-of-liability", title: "7. Limitation of Liability", text: [
        "To the maximum extent permitted by law, Virtual Xcellence shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.",
      ] },
      { id: "privacy-policy", title: "8. Privacy Policy", text: [
        "Your privacy is important to us. Please review our Privacy Policy, which also governs your use of our services, to understand our practices.",
      ] },
      { id: "termination", title: "9. Termination", text: [
        "We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.",
      ] },
      { id: "changes-to-terms", title: "10. Changes to Terms", text: [
        "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.",
      ] },
      { id: "contact-information", title: "11. Contact Information", text: [
        "If you have any questions about these Terms & Conditions, please contact us:",
        { label: "Email", value: "info@virtualxcellence.com" },
        { label: "Canada", value: "+1-905-823-7677" },
        { label: "India", value: "+91 84471 00088" },
      ] },
      { id: "governing-law", title: "12. Governing Law", text: [
        "These Terms shall be interpreted and governed by the laws of the Province of Ontario, Canada, without regard to its conflict of law provisions.",
      ] },
    ],
  } as LegalText,
  sale: {
    title: "Terms of sale",
    lead: "These Terms of Sale govern your use of our online and retail stores, and the purchase of products and services from Virtual Xcellence.",
    updated: "2026-12-24",
    question: "Questions about our terms of sale?",
    sections: [
      { id: "virtual-xcellence-terms-of-sale", title: "Virtual Xcellence Terms of Sale", text: [
        "**United States and Canada Consumer Store**",
        'Welcome to Virtual Xcellence online and retail Stores operated by Virtual Xcellence ("Virtual Xcellence," "We," "Us," "Our"), located 28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan.',
        '"Store" refers to our online and retail venues that allow you to browse, view, acquire, purchase, and rate and review products and services including devices, game consoles, digital content, applications, services, and more.',
      ] },
      { id: "store-policies", title: "1. Store Policies", text: [
        'These Terms of Sale ("Terms of Sale") cover use of the online and retail stores, and other services that refer to these Terms of Sale (collectively "Store"). Through the Store, Virtual Xcellence provides access to a variety of resources, including download areas, software, tools, and information about software, services and other merchandise (collectively "Services").',
        `By using the Online Store, or by acquiring products or services from the Store, you accept and agree to these Terms of Sale, Virtual Xcellence's Privacy Statement, and applicable terms and conditions, policies or disclaimers found in the Store or referenced in these Terms of Sale (collectively the "Store Policies").`,
        "**YOU MAY NOT USE THE STORE IF YOU DO NOT AGREE TO THE STORE POLICIES.**",
        "Virtual Xcellence may update or amend any policies without notice at any time.",
      ] },
      { id: "links-to-third-party-websites", title: "2. Links to Third-Party Websites", text: [
        "The Store may include links to third-party websites that let you leave the Store. These linked sites are not under the control of Virtual Xcellence and Virtual Xcellence is not responsible for the contents of any linked site or any link contained in a linked site.",
        "Virtual Xcellence is providing these links to you only as a convenience, and the inclusion of any link does not imply endorsement by Virtual Xcellence of the site. Your use of the third-party website may be subject to that third party's terms and conditions.",
      ] },
      { id: "billing-terms", title: "3. Billing Terms", text: [
        "By providing Virtual Xcellence with a payment method, you:",
        { list: [
          "Represent that you are authorized to use the payment method that you provided",
          "Confirm that any payment information you provide is true and accurate",
          "Authorize Virtual Xcellence to charge you for any products, services or available content purchased using your payment method",
          "Authorize Virtual Xcellence to charge you for any paid feature of the Store that you choose to sign up for or use",
        ] },
        "You agree to promptly update your account and other information, including your email address and credit card numbers and expiration dates, so that we can complete your transactions and contact you as needed in connection with your transactions.",
      ] },
      { id: "billing-schedule", title: "4. Billing Schedule", text: [
        "We may bill you:",
        { list: [
          "In advance",
          "At the time of purchase",
          "Shortly after purchase",
          "On a recurring basis for subscriptions",
        ] },
        "We may charge you up to the amount you have approved, and we will notify you in advance and in accordance with the terms of your subscription of any change in the amount to be charged for recurring subscriptions.",
      ] },
      { id: "trial-period-offers", title: "5. Trial Period Offers", text: [
        "If you are taking part in any trial-period offer, you must cancel the service by the end of the trial period to avoid incurring new charges unless we notify you otherwise. If you do not cancel the service at the end of the trial period, you authorize us to charge your payment method for the product or service.",
      ] },
      { id: "additional-terms-and-conditions", title: "6. Additional Terms and Conditions", text: [
        "In addition to software and other downloadable products, other products and services available in the Store may also be offered to you subject to separate end user license agreements, terms of use, terms of service or other terms and conditions.",
        "If you purchase, install, or use those products, you may be required to also accept those terms as a condition of purchase, installation, or use.",
      ] },
      { id: "return-policy", title: "7. Return Policy", text: [
        "We will accept returns and exchanges for eligible products for 30 days from the date of purchase or download, as applicable. Simply return the eligible product in like new condition and in its original packaging, along with all parts, components, instruction manuals and documentation that were initially included.",
        "This Return Policy does not affect any statutory rights that may apply to your purchase.",
      ] },
      { id: "software-return-policy", title: "8. Software Return Policy", text: [
        "Packaged software must be returned with their seal intact and must include all media and product keys. As a limited exception, software packages that have been opened may be returned during the return period if you are unsatisfied with the license agreement or warranty, but only if you do not make or retain any copies.",
        "Even if you return your products, packaged software these Terms of Sale will still apply to the time between your purchase or download and return.",
      ] },
      { id: "non-returnable-items", title: "9. Non-Returnable Items", text: [
        "Some items are not eligible for return; unless otherwise provided by law or by a particular product offer, all purchases of these types of products are final and non-refundable:",
        { list: [
          "Digital apps, games, in-app content and subscriptions",
          "Subscriptions on marketing",
          "Consulting services",
          "Special order products, if not part of a Store promotional offering",
          "Services that have been performed or consumed",
        ] },
      ] },
      { id: "refund-process", title: "10. Refund Process", text: [
        "When you make a qualifying return, we will credit the full amount, less the original shipping and handling charges (if any) except we won't deduct those charges for returns because you are unsatisfied with the license agreement or warranty, and you will typically receive your refund in approximately 3-5 business days.",
        "Any refunds will be applied to the same account, and using the same method of payment, used to place the order.",
      ] },
      { id: "customer-service", title: "11. Customer Service", text: [
        "For more information about customer service options please email support@virtualxcellence.com",
      ] },
      { id: "privacy-and-protection-of-personal-information", title: "12. Privacy and Protection of Personal Information", text: [
        'Your privacy is important to us. We use certain information that we collect from you to operate and provide the Store. Please read the Virtual Xcellence Privacy Statement as it describes the types of data we collect from you and your devices ("Data") and how we use your Data.',
        'The Privacy Statement also describes how Virtual Xcellence uses your communications with others; postings or feedback submitted by you to Virtual Xcellence via the Store; and the files, photos, documents, audio, digital works, and videos that you upload, store or share on your devices or through the Store ("Your Content").',
        "By using the Store, you expressly consent to Virtual Xcellence's collection, use and disclosure of Your Content and Data as described in the Privacy Statement.",
      ] },
      { id: "contact-information", title: "13. Contact Information", text: [
        "If you have any questions about these Terms of Sale, please contact us:",
        { label: "Email", value: "support@virtualxcellence.com" },
        { label: "Canada", value: "+1-905-823-7677" },
        { label: "India", value: "+91 84471 00088" },
        { label: "Address", value: "28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan" },
      ] },
    ],
  } as LegalText,
  refund: {
    title: "Refund policy",
    lead: "We want you to be completely satisfied with your purchase. This policy outlines our return and refund terms for products and services.",
    updated: "2026-12-24",
    question: "Need help with a return or refund?",
    sections: [
      { id: "introduction", title: "1. Introduction", text: [
        "At Virtual Xcellence, we strive to provide high-quality products and services that meet your expectations. This Refund Policy outlines the terms and conditions for returns and refunds for products and services purchased through our platform.",
        "Please read this policy carefully before making a purchase. By purchasing our products or services, you agree to the terms outlined in this Refund Policy.",
      ] },
      { id: "general-return-policy", title: "2. General Return Policy", text: [
        "We will accept returns and exchanges for eligible products for **30 days** from the date of purchase or download, as applicable. To be eligible for a return:",
        { list: [
          "The product must be returned in like-new condition",
          "All original packaging, parts, and components must be included",
          "Instruction manuals and documentation must be returned",
          "The return must be initiated within the 30-day window",
        ] },
      ] },
      { id: "software-and-digital-products", title: "3. Software and Digital Products", text: [
        "For packaged software and digital products:",
        { list: [
          "Packaged software must be returned with seal intact",
          "All media and product keys must be included",
          "Opened software may be returned if you're unsatisfied with the license agreement",
          "No copies of the software may be made or retained",
        ] },
      ] },
      { id: "non-refundable-items", title: "4. Non-Refundable Items", text: [
        "The following items are **not eligible for return or refund** unless otherwise provided by law:",
        { list: [
          "Digital apps, games, and in-app content",
          "Subscriptions and recurring services",
          "Consulting services that have been performed",
          "Special order products (unless part of a promotional offering)",
          "Services that have been consumed or delivered",
          "Custom-developed solutions",
        ] },
      ] },
      { id: "refund-process", title: "5. Refund Process", text: [
        "To initiate a return or request a refund:",
        { steps: [
          "Contact our customer service team at support@virtualxcellence.com",
          "Provide your order number and reason for return",
          "Follow the return instructions provided by our team",
          "Package the item securely with all original components",
          "Ship the item to the address provided by our team",
        ] },
      ] },
      { id: "refund-timeline", title: "6. Refund Timeline", text: [
        "Once we receive your returned item and verify it meets our return criteria:",
        { list: [
          "Refunds will be processed within 3-5 business days",
          "Refunds will be credited to the original payment method",
          "Original shipping charges may be deducted (except for warranty/license issues)",
          "You will receive email confirmation once the refund is processed",
        ] },
      ] },
      { id: "exchanges", title: "7. Exchanges", text: [
        "We offer exchanges for eligible products within the same 30-day return window. Exchange requests are subject to product availability and may require additional payment if the replacement item has a higher value.",
      ] },
      { id: "damaged-or-defective-items", title: "8. Damaged or Defective Items", text: [
        "If you receive a damaged or defective item:",
        { list: [
          "Contact us immediately at support@virtualxcellence.com",
          "Provide photos of the damage or defect",
          "We will arrange for a replacement or full refund",
          "Return shipping costs will be covered by Virtual Xcellence",
        ] },
      ] },
      { id: "your-statutory-rights", title: "9. Your Statutory Rights", text: [
        "This Refund Policy does not affect your statutory rights as a consumer. You may have additional rights under applicable consumer protection laws that cannot be excluded or limited by this policy.",
      ] },
      { id: "international-returns", title: "10. International Returns", text: [
        "For international customers, return shipping costs are the responsibility of the customer unless the return is due to our error or a defective product. Customs duties and taxes are non-refundable.",
      ] },
      { id: "contact-us", title: "11. Contact Us", text: [
        "If you have any questions about our Refund Policy or need assistance with a return, please contact us:",
        { label: "Email", value: "support@virtualxcellence.com" },
        { label: "Canada", value: "+1-905-823-7677" },
        { label: "India", value: "+91 84471 00088" },
      ] },
    ],
  } as LegalText,
};

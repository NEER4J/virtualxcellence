import LegalPage from "@/components/site/LegalPage";
import { Metadata } from "next";
import { createRuntimePageMetadata } from '@/lib/runtime-seo'

// Force dynamic rendering - prevents static generation
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return createRuntimePageMetadata('/terms-of-sale', {
    title: "Terms of Sale || Virtual Xcellence - AI, Automation & Business Transformation",
    description: "Read Virtual Xcellence's Terms of Sale for online and retail stores. Understand our terms for purchasing products, services, and digital content.",
    keywords: [
      "Virtual Xcellence terms of sale",
      "technology consulting purchase terms",
      "AI automation purchase terms",
      "business transformation purchase terms",
      "cybersecurity purchase terms",
      "cloud consulting purchase terms",
      "fractional CTO purchase terms",
      "fractional CFO purchase terms",
      "business process outsourcing purchase terms",
      "digital transformation purchase terms",
      "technology solutions purchase terms",
      "online store terms",
      "retail terms",
      "purchase terms",
      "e-commerce terms",
    ],
    canonicalUrl: "https://virtualxcellence.com/terms-of-sale"
  });
}

const contents = [
  { id: "virtual-xcellence-terms-of-sale", label: "Virtual Xcellence Terms of Sale" },
  { id: "store-policies", label: "Store Policies" },
  { id: "links-to-third-party-websites", label: "Links to Third-Party Websites" },
  { id: "billing-terms", label: "Billing Terms" },
  { id: "billing-schedule", label: "Billing Schedule" },
  { id: "trial-period-offers", label: "Trial Period Offers" },
  { id: "additional-terms-and-conditions", label: "Additional Terms and Conditions" },
  { id: "return-policy", label: "Return Policy" },
  { id: "software-return-policy", label: "Software Return Policy" },
  { id: "non-returnable-items", label: "Non-Returnable Items" },
  { id: "refund-process", label: "Refund Process" },
  { id: "customer-service", label: "Customer Service" },
  { id: "privacy-and-protection-of-personal-information", label: "Privacy and Protection of Personal Information" },
  { id: "contact-information", label: "Contact Information" },
];

const TermsOfSalePage = () => (
  <LegalPage
    title="Terms of sale"
    lead="These Terms of Sale govern your use of our online and retail stores, and the purchase of products and services from Virtual Xcellence."
    contents={contents}
    updated="2026-12-24"
    question="Questions about our terms of sale?"
  >
    <h2 id="virtual-xcellence-terms-of-sale">Virtual Xcellence Terms of Sale</h2>
    <p>
    <strong>United States and Canada Consumer Store</strong>
    </p>
    <p>
    Welcome to Virtual Xcellence online and retail Stores operated by Virtual Xcellence (&quot;Virtual Xcellence,&quot;
    &quot;We,&quot; &quot;Us,&quot; &quot;Our&quot;), located 28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan.
    </p>
    <p>
    &quot;Store&quot; refers to our online and retail venues that allow you to browse, view, acquire, purchase, and
    rate and review products and services including devices, game consoles, digital content, applications,
    services, and more.
    </p>
    <h2 id="store-policies">1. Store Policies</h2>
    <p>
    These Terms of Sale (&quot;Terms of Sale&quot;) cover use of the online and retail stores, and other services
    that refer to these Terms of Sale (collectively &quot;Store&quot;). Through the Store, Virtual Xcellence provides
    access to a variety of resources, including download areas, software, tools, and information about
    software, services and other merchandise (collectively &quot;Services&quot;).
    </p>
    <p>
    By using the Online Store, or by acquiring products or services from the Store, you accept and agree
    to these Terms of Sale, Virtual Xcellence&apos;s Privacy Statement, and applicable terms and conditions,
    policies or disclaimers found in the Store or referenced in these Terms of Sale (collectively the
    &quot;Store Policies&quot;).
    </p>
    <p>
    <strong>YOU MAY NOT USE THE STORE IF YOU DO NOT AGREE TO THE STORE POLICIES.</strong>
    </p>
    <p>
    Virtual Xcellence may update or amend any policies without notice at any time.
    </p>
    <h2 id="links-to-third-party-websites">2. Links to Third-Party Websites</h2>
    <p>
    The Store may include links to third-party websites that let you leave the Store. These linked sites
    are not under the control of Virtual Xcellence and Virtual Xcellence is not responsible for the
    contents of any linked site or any link contained in a linked site.
    </p>
    <p>
    Virtual Xcellence is providing these links to you only as a convenience, and the inclusion of any
    link does not imply endorsement by Virtual Xcellence of the site. Your use of the third-party
    website may be subject to that third party&apos;s terms and conditions.
    </p>
    <h2 id="billing-terms">3. Billing Terms</h2>
    <p>
    By providing Virtual Xcellence with a payment method, you:
    </p>
    <ul>
    <li>Represent that you are authorized to use the payment method that you provided</li>
    <li>Confirm that any payment information you provide is true and accurate</li>
    <li>Authorize Virtual Xcellence to charge you for any products, services or available content purchased using your payment method</li>
    <li>Authorize Virtual Xcellence to charge you for any paid feature of the Store that you choose to sign up for or use</li>
    </ul>
    <p>
    You agree to promptly update your account and other information, including your email address and
    credit card numbers and expiration dates, so that we can complete your transactions and contact you
    as needed in connection with your transactions.
    </p>
    <h2 id="billing-schedule">4. Billing Schedule</h2>
    <p>
    We may bill you:
    </p>
    <ul>
    <li>In advance</li>
    <li>At the time of purchase</li>
    <li>Shortly after purchase</li>
    <li>On a recurring basis for subscriptions</li>
    </ul>
    <p>
    We may charge you up to the amount you have approved, and we will notify you in advance and in
    accordance with the terms of your subscription of any change in the amount to be charged for
    recurring subscriptions.
    </p>
    <h2 id="trial-period-offers">5. Trial Period Offers</h2>
    <p>
    If you are taking part in any trial-period offer, you must cancel the service by the end of the
    trial period to avoid incurring new charges unless we notify you otherwise. If you do not cancel
    the service at the end of the trial period, you authorize us to charge your payment method for
    the product or service.
    </p>
    <h2 id="additional-terms-and-conditions">6. Additional Terms and Conditions</h2>
    <p>
    In addition to software and other downloadable products, other products and services available in
    the Store may also be offered to you subject to separate end user license agreements, terms of use,
    terms of service or other terms and conditions.
    </p>
    <p>
    If you purchase, install, or use those products, you may be required to also accept those terms
    as a condition of purchase, installation, or use.
    </p>
    <h2 id="return-policy">7. Return Policy</h2>
    <p>
    We will accept returns and exchanges for eligible products for 30 days from the date of purchase
    or download, as applicable. Simply return the eligible product in like new condition and in its
    original packaging, along with all parts, components, instruction manuals and documentation that
    were initially included.
    </p>
    <p>
    This Return Policy does not affect any statutory rights that may apply to your purchase.
    </p>
    <h2 id="software-return-policy">8. Software Return Policy</h2>
    <p>
    Packaged software must be returned with their seal intact and must include all media and product keys.
    As a limited exception, software packages that have been opened may be returned during the return
    period if you are unsatisfied with the license agreement or warranty, but only if you do not make
    or retain any copies.
    </p>
    <p>
    Even if you return your products, packaged software these Terms of Sale will still apply to the
    time between your purchase or download and return.
    </p>
    <h2 id="non-returnable-items">9. Non-Returnable Items</h2>
    <p>
    Some items are not eligible for return; unless otherwise provided by law or by a particular product
    offer, all purchases of these types of products are final and non-refundable:
    </p>
    <ul>
    <li>Digital apps, games, in-app content and subscriptions</li>
    <li>Subscriptions on marketing</li>
    <li>Consulting services</li>
    <li>Special order products, if not part of a Store promotional offering</li>
    <li>Services that have been performed or consumed</li>
    </ul>
    <h2 id="refund-process">10. Refund Process</h2>
    <p>
    When you make a qualifying return, we will credit the full amount, less the original shipping and
    handling charges (if any) except we won&apos;t deduct those charges for returns because you are unsatisfied
    with the license agreement or warranty, and you will typically receive your refund in approximately
    3-5 business days.
    </p>
    <p>
    Any refunds will be applied to the same account, and using the same method of payment, used to
    place the order.
    </p>
    <h2 id="customer-service">11. Customer Service</h2>
    <p>
    For more information about customer service options please email support@virtualxcellence.com
    </p>
    <h2 id="privacy-and-protection-of-personal-information">12. Privacy and Protection of Personal Information</h2>
    <p>
    Your privacy is important to us. We use certain information that we collect from you to operate
    and provide the Store. Please read the Virtual Xcellence Privacy Statement as it describes the
    types of data we collect from you and your devices (&quot;Data&quot;) and how we use your Data.
    </p>
    <p>
    The Privacy Statement also describes how Virtual Xcellence uses your communications with others;
    postings or feedback submitted by you to Virtual Xcellence via the Store; and the files, photos,
    documents, audio, digital works, and videos that you upload, store or share on your devices or
    through the Store (&quot;Your Content&quot;).
    </p>
    <p>
    By using the Store, you expressly consent to Virtual Xcellence&apos;s collection, use and disclosure
    of Your Content and Data as described in the Privacy Statement.
    </p>
    <h2 id="contact-information">13. Contact Information</h2>
    <p>
    If you have any questions about these Terms of Sale, please contact us:
    </p>
    <p><strong>Email:</strong> support@virtualxcellence.com</p>
    <p><strong>Canada:</strong> +1-905-823-7677</p>
    <p><strong>India:</strong> +91 84471 00088</p>
    <p><strong>Address:</strong> 28 Church St. Magnetwan ON P0A 1P0 Ontario - Magnetwan  </p>
  </LegalPage>
);

export default TermsOfSalePage;

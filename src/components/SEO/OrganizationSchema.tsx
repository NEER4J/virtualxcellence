import { company, locations } from "@/content/company";

const OrganizationSchema = () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.url,
    logo: `${company.url}/assets/imgs/logo/VX-Logo.png`,
    description: company.summary,
    foundingDate: String(company.foundedYear),
    email: company.email,
    telephone: company.phones.canada.label,
    sameAs: [company.social.linkedin, company.social.facebook, company.social.x],
    address: locations.map((l) => ({ "@type": "PostalAddress", streetAddress: l.address.join(", "), addressCountry: l.country })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
};

export default OrganizationSchema;

import { company, locations, officesFor, type Location } from "@/content/company";
import { localePath, versions } from "@/i18n/config";
import { content, getLocale } from "@/i18n/server";
import type { CareerPost } from "@/types/database.types";

/** Structured data for search engines. Everything here repeats facts that are visible on the page. */
export type Schema = Record<string, unknown>;

const orgId = `${company.url}/#organization`;
const siteId = `${company.url}/#website`;
export const absolute = (path: string) => (path.startsWith("http") ? path : `${company.url}${path === "/" ? "" : path}`);
/** The full address of a page in the current version. */
const here = (path: string) => absolute(path.startsWith("http") ? path : localePath(getLocale(), path));

export const organization = (): Schema => {
  const c = content(), offices = officesFor(getLocale()), first = offices[0], phone = offices.find((l) => l.phone)?.phone?.label;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: company.name,
      url: company.url,
      logo: { "@type": "ImageObject", url: absolute("/assets/imgs/logo/logo-square.png"), width: 512, height: 512 },
      image: absolute("/og.png"),
      description: c.company.summary,
      foundingDate: String(company.foundedYear),
      foundingLocation: c.company.foundedIn,
      email: company.email,
      telephone: phone,
      sameAs: [company.social.linkedin, company.social.facebook, company.social.x],
      address: address(first),
      location: locations.map((l) => ({ "@type": "Place", name: `${company.name}, ${c.offices[l.id].city}`, address: address(l), ...(l.phone ? { telephone: l.phone.label } : {}) })),
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", email: company.email, telephone: phone, availableLanguage: getLocale() === "ar" ? ["ar", "en"] : ["en"] },
        { "@type": "ContactPoint", contactType: "customer support", email: company.supportEmail, availableLanguage: getLocale() === "ar" ? ["ar", "en"] : ["en"] },
      ],
    },
    { "@type": "WebSite", "@id": siteId, name: company.name, url: company.url, publisher: { "@id": orgId }, inLanguage: ["en", "en-IN", "ar"] },
  ],
  };
};

const address = (l: Location): Schema => ({
  "@type": "PostalAddress",
  streetAddress: l.postal.street,
  addressLocality: l.postal.locality,
  addressRegion: l.postal.region,
  ...(l.postal.code ? { postalCode: l.postal.code } : {}),
  addressCountry: l.postal.country,
});

export const breadcrumbs = (items: { label: string; href: string }[], home: string): Schema => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ label: home, href: "/" }, ...items].map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.label, item: here(x.href) })),
});

export const faqPage = (items: { question: string; answer: string }[]): Schema => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
export const webPage = (path: string, name: string, description: string, type: PageType = "WebPage", inLanguage: string): Schema => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": absolute(path),
  url: absolute(path),
  name,
  description,
  inLanguage,
  isPartOf: { "@id": siteId },
  about: { "@id": orgId },
});

export const service = (path: string, name: string, description: string, parts: { title: string; text: string }[] = [], audience?: string): Schema => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${here(path)}#service`,
  url: here(path),
  name,
  serviceType: name,
  description,
  provider: { "@id": orgId },
  areaServed: Array.from(new Set(officesFor(getLocale()).map((l) => content().offices[l.id].country))).map((n) => ({ "@type": "Country", name: n })),
  ...(audience ? { audience: { "@type": "BusinessAudience", name: audience } } : {}),
  ...(parts.length ? { hasOfferCatalog: { "@type": "OfferCatalog", name, itemListElement: parts.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title, description: p.text } })) } } : {}),
});

export const itemList = (name: string, items: { title: string; href: string }[]): Schema => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.title, url: here(x.href) })),
});

export const article = (a: { path: string; title: string; description: string; image: string; published: string; updated?: string; author?: string | null; words: number; section: string; sources?: string[] }): Schema => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  mainEntityOfPage: here(a.path),
  headline: a.title,
  description: a.description,
  image: [absolute(a.image)],
  datePublished: a.published,
  dateModified: a.updated || a.published,
  author: a.author ? { "@type": "Person", name: a.author } : { "@id": orgId, "@type": "Organization", name: company.name, url: company.url },
  publisher: { "@id": orgId },
  isPartOf: { "@id": siteId },
  articleSection: a.section,
  wordCount: a.words,
  inLanguage: versions[getLocale()].lang,
  ...(a.sources?.length ? { citation: a.sources } : {}),
});

const jobTypes: Record<string, string> = { "full-time": "FULL_TIME", "part-time": "PART_TIME", contract: "CONTRACTOR", internship: "INTERN", temporary: "TEMPORARY" };

/** The office is matched on the city named in the post. Without a match only the stated place is given. */
export const jobPosting = (job: CareerPost): Schema => {
  const place = job.location || "", office = locations.find((l) => place.toLowerCase().includes(l.postal.locality.toLowerCase().split(" ")[0]));
  const list = (title: string, items?: string[] | null) => (items?.length ? `<h3>${title}</h3><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>` : "");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${/<\w/.test(job.content || "") ? job.content : `<p>${job.content || job.description || job.title}</p>`}${list("Responsibilities", job.responsibilities)}${list("Requirements", job.requirements)}${list("Benefits", job.benefits)}`,
    ...(job.created_at ? { datePosted: job.created_at.slice(0, 10) } : {}),
    ...(job.application_deadline ? { validThrough: job.application_deadline } : {}),
    employmentType: jobTypes[job.employment_type?.toLowerCase().replace(/_/g, "-")] || "OTHER",
    hiringOrganization: { "@id": orgId, "@type": "Organization", name: company.name, sameAs: company.url },
    ...(/remote/i.test(place)
      ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: /india/i.test(place) ? "India" : "Canada" } }
      : { jobLocation: { "@type": "Place", address: office ? address(office) : { "@type": "PostalAddress", addressLocality: place || locations[0].postal.locality } } }),
    url: here(`/careers/${job.slug}`),
    directApply: true,
  };
};

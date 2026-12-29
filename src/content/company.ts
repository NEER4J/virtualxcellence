/**
 * Single source of truth for company facts shown on the site.
 *
 * Rules:
 * - Change a fact here and every page, the footer, emails and structured data follow.
 * - Leave a value `null` or an array empty until it can be evidenced. Pages hide
 *   empty facts in production and show a "content needed" note in development.
 */

import type { Locale } from "@/i18n/config";

export interface Location {
  /** Key of the texts in content/<version>/company.ts: city, country, role and address in that language. */
  id: "mississauga" | "calgary" | "ahmic-harbour" | "delhi" | "riyadh";
  /** Registered company at this address. Empty until confirmed. */
  entity?: string;
  /** The same address in parts, for search engines. */
  postal: { street: string; locality: string; region: string; code?: string; country: "CA" | "IN" | "SA" };
  /** For the local time next to the address. */
  zone: string;
  phone?: { label: string; href: string };
}

export interface Leader {
  name: string;
  title: string;
  bio: string;
  credentials: string[];
  /** Real photograph, e.g. /assets/imgs/leadership/name.jpg */
  photo: string;
  linkedin: string;
}

export interface Certification {
  name: string;
  issuer: string;
  /** Certificate number or public register link a buyer can check. */
  reference: string;
  validUntil?: string;
}

/** How a named organization relates to Virtual Xcellence. */
export type Relationship = "customer" | "technology-partner" | "subcontract" | "unconfirmed";

export interface ClientOrg {
  /** Arabic names are in content/ar/company.ts. */
  name: string;
  /** Without a logo the name is shown as text. */
  logo?: string;
  region: "gcc" | "international";
  relationship: Relationship;
}

export const company = {
  name: "Virtual Xcellence",
  /** The address visitors end up on. Hosting redirects the version without www here, so search tags must use this one. */
  url: "https://www.virtualxcellence.com",
  /** Confirmed by the company: India 2004, Canada 2009, USA 2013, Saudi Arabia 2025. */
  foundedYear: 2004,
  /** Current headcount and technical headcount. Null until confirmed. */
  employees: null as number | null,
  engineers: null as number | null,
  email: "info@virtualxcellence.com",
  supportEmail: "support@virtualxcellence.com",
  phones: {
    canada: { label: "+1 905 823 7677", href: "tel:+19058237677" },
    india: { label: "+91 84471 00088", href: "tel:+918447100088" },
    saudi: { label: "+966 55 763 1758", href: "tel:+966557631758" },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/virtualxcellence/",
    facebook: "https://www.facebook.com/vxcellence/",
    x: "https://twitter.com/vxinnovation",
  },
};

export const yearsInBusiness = () => new Date().getFullYear() - company.foundedYear;

export const locations: Location[] = [
  { id: "mississauga", entity: "Virtual Xcellence Inc.", zone: "America/Toronto", postal: { street: "5160 Explorer Dr, Unit 30", locality: "Mississauga", region: "ON", code: "L4W 4T7", country: "CA" }, phone: company.phones.canada },
  { id: "calgary", entity: "Virtual Xcellence Canada Inc.", zone: "America/Edmonton", postal: { street: "5120 47 St NE, Unit 119", locality: "Calgary", region: "AB", code: "T3J 4K3", country: "CA" } },
  { id: "ahmic-harbour", entity: "Virtual Xcellence Canada Inc.", zone: "America/Toronto", postal: { street: "81 Ahmic Street", locality: "Ahmic Harbour", region: "ON", code: "P0A 1P0", country: "CA" } },
  { id: "delhi", entity: "Virtual Xcellence Innovations Pvt. Ltd.", zone: "Asia/Kolkata", postal: { street: "332, 3rd Floor, Angel Corporate Plaza, Angel Mega Mall, Kaushambi", locality: "Delhi NCR", region: "Delhi NCR", code: "201010", country: "IN" }, phone: company.phones.india },
  { id: "riyadh", zone: "Asia/Riyadh", postal: { street: "Salahuddin Street, Al-Malaz, P.O. Box 22680", locality: "Riyadh", region: "Riyadh", code: "11312", country: "SA" }, phone: company.phones.saudi },
];

/** Add real people only. Order is the display order. */
export const leaders: Leader[] = [];

/** Add only certifications a buyer can verify. The company confirmed in December 2026 that it holds none. */
export const certifications: Certification[] = [];

const logo = (file: string) => `/assets/imgs/clients/${file}.webp`;

/** Set `relationship` once confirmed; the Credentials page then groups them automatically. */
export const clients: ClientOrg[] = [
  { name: "GE HealthCare", logo: logo("gehealthcare"), region: "international", relationship: "unconfirmed" },
  { name: "Cisco", logo: logo("cisco"), region: "international", relationship: "unconfirmed" },
  { name: "SABB", logo: logo("sabb"), region: "gcc", relationship: "unconfirmed" },
  { name: "Samba", logo: logo("samba"), region: "gcc", relationship: "unconfirmed" },
  { name: "Abdul Latif Jameel Motors", logo: logo("alj-toyota"), region: "gcc", relationship: "unconfirmed" },
  { name: "Petromin", logo: logo("petromin"), region: "gcc", relationship: "unconfirmed" },
  { name: "Renault", logo: logo("renault"), region: "international", relationship: "unconfirmed" },
  { name: "Al Romansiah", logo: logo("ai-romansia"), region: "gcc", relationship: "unconfirmed" },
  { name: "Shoemart", logo: logo("shoemart"), region: "gcc", relationship: "unconfirmed" },
  { name: "Birlasoft", logo: logo("birlasoft"), region: "international", relationship: "unconfirmed" },
  { name: "iGATE", logo: logo("igate"), region: "international", relationship: "unconfirmed" },
  { name: "Evernote", logo: logo("enernote"), region: "international", relationship: "unconfirmed" },
  { name: "Sony VAIO", logo: logo("sony-yio"), region: "international", relationship: "unconfirmed" },
  { name: "HP", logo: logo("hp"), region: "international", relationship: "unconfirmed" },
  { name: "Thales", logo: logo("thales"), region: "international", relationship: "unconfirmed" },
  { name: "EADS Defence & Security", logo: logo("eads"), region: "international", relationship: "unconfirmed" },
  { name: "Avis", logo: logo("avis"), region: "international", relationship: "unconfirmed" },
  { name: "MG Rover", logo: logo("mg-rover"), region: "international", relationship: "unconfirmed" },
  { name: "Bank Albilad", logo: logo("albilad"), region: "gcc", relationship: "unconfirmed" },
  { name: "Jarir Bookstore", logo: logo("jarir"), region: "gcc", relationship: "unconfirmed" },
  { name: "Saudi Paper Group", logo: logo("saudi-paper"), region: "gcc", relationship: "unconfirmed" },
  { name: "Philips SLC", logo: logo("philips-slc"), region: "gcc", relationship: "unconfirmed" },
  { name: "Defence sector", region: "gcc", relationship: "unconfirmed" },
];

/** The order of the offices and phone numbers in each version. The first office is the one named first everywhere. */
export const officeOrder: Record<Locale, Location["id"][]> = {
  en: ["mississauga", "calgary", "ahmic-harbour", "delhi", "riyadh"],
  in: ["delhi", "mississauga", "calgary", "ahmic-harbour", "riyadh"],
  ar: ["riyadh", "mississauga", "calgary", "ahmic-harbour", "delhi"],
};
export const officesFor = (locale: Locale) => officeOrder[locale].map((id) => locations.find((l) => l.id === id)!);

/** Every version shows the same organizations. The Arabic one starts with those from the region. */
export const clientsFor = (locale: Locale) => (locale === "ar" ? [...clients.filter((c) => c.region === "gcc"), ...clients.filter((c) => c.region !== "gcc")] : clients);

/**
 * Single source of truth for company facts shown on the site.
 *
 * Rules:
 * - Change a fact here and every page, the footer, emails and structured data follow.
 * - Leave a value `null` or an array empty until it can be evidenced. Pages hide
 *   empty facts in production and show a "content needed" note in development.
 */

export interface Location {
  country: string;
  city: string;
  role: string;
  entity: string;
  address: string[];
  /** The same address in parts, for search engines. */
  postal: { street: string; locality: string; region: string; code?: string; country: "CA" | "IN" };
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
  name: string;
  logo: string;
  region: "gcc" | "international";
  relationship: Relationship;
}

export const company = {
  name: "Virtual Xcellence",
  /** The address visitors end up on. Hosting redirects the version without www here, so search tags must use this one. */
  url: "https://www.virtualxcellence.com",
  /** LinkedIn says 2005. The old site timeline said 2004. Confirm against registration papers. */
  foundedYear: 2005,
  foundedIn: "India",
  headquarters: "Mississauga, Ontario, Canada",
  /** Current headcount and technical headcount. Null until confirmed. */
  employees: null as number | null,
  engineers: null as number | null,
  summary:
    "Virtual Xcellence is a technology and consulting company headquartered in Mississauga, Canada, with a delivery team in India. We build software, integrate AI into existing systems, secure them and advise the people who run them.",
  email: "info@virtualxcellence.com",
  supportEmail: "support@virtualxcellence.com",
  phones: {
    canada: { label: "+1 905 823 7677", href: "tel:+19058237677" },
    india: { label: "+91 84471 00088", href: "tel:+918447100088" },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/virtualxcellence/",
    facebook: "https://www.facebook.com/vxcellence/",
    x: "https://twitter.com/vxinnovation",
  },
};

export const yearsInBusiness = () => new Date().getFullYear() - company.foundedYear;

export const locations: Location[] = [
  {
    country: "Canada",
    city: "Mississauga, Ontario",
    role: "Headquarters",
    entity: "Virtual Xcellence Inc.",
    address: ["5160 Explorer Dr, Unit 30", "Mississauga, ON L4W 4T7"],
    postal: { street: "5160 Explorer Dr, Unit 30", locality: "Mississauga", region: "ON", code: "L4W 4T7", country: "CA" },
    phone: company.phones.canada,
  },
  {
    country: "Canada",
    city: "Calgary, Alberta",
    role: "Office",
    entity: "Virtual Xcellence Canada Inc.",
    address: ["5120 47 St NE, Unit 119", "Calgary, AB T3J 4K3"],
    postal: { street: "5120 47 St NE, Unit 119", locality: "Calgary", region: "AB", code: "T3J 4K3", country: "CA" },
  },
  {
    country: "Canada",
    city: "Ahmic Harbour, Ontario",
    role: "Office",
    entity: "Virtual Xcellence Canada Inc.",
    address: ["81 Ahmic Street", "Ahmic Harbour, ON P0A 1P0"],
    postal: { street: "81 Ahmic Street", locality: "Ahmic Harbour", region: "ON", code: "P0A 1P0", country: "CA" },
  },
  {
    country: "India",
    city: "Delhi NCR",
    role: "Delivery centre",
    entity: "Virtual Xcellence Innovations Pvt. Ltd.",
    address: ["332, 3rd Floor, Angel Corporate Plaza", "Angel Mega Mall, Kaushambi, Delhi NCR"],
    postal: { street: "332, 3rd Floor, Angel Corporate Plaza, Angel Mega Mall, Kaushambi", locality: "Delhi NCR", region: "Delhi NCR", country: "IN" },
    phone: company.phones.india,
  },
];

/** Same milestones as before, with one consistent founding story. */
export const history = [
  { period: "2005", text: "Founded in India as a software development company serving small and mid-sized businesses." },
  { period: "2009", text: "Expanded to Canada, now home to our headquarters." },
  { period: "2016", text: "Added consulting and fractional CTO and CFO services." },
  { period: "2019", text: "Extended delivery into AI, automation and cloud." },
  { period: "2022", text: "Took on larger transformation programmes with enterprise clients." },
];

/** Add real people only. Order is the display order. */
export const leaders: Leader[] = [];

/** Add only certifications a buyer can verify. */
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
];

/** Saudi and GCC presence. Null values stay off the public page. */
export const gcc = {
  /** LinkedIn lists Riyadh; the site has never published an address or entity. */
  office: null as Location | null,
  localPartner: null as string | null,
  regionalLead: null as Leader | null,
  supportHours: null as string | null,
};

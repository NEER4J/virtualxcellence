import type { Location } from "../company";

export interface OfficeText { country: string; city: string; role: string; address: string[] }

export const company = {
  name: "Virtual Xcellence",
  summary: "Virtual Xcellence is a technology and consulting company headquartered in Mississauga, Canada, with a delivery team in India. We build software, integrate AI into existing systems, secure them and advise the people who run them.",
  foundedIn: "India",
  /** Used in sentences: "a delivery centre in Delhi NCR". */
  headquarters: "Mississauga, Ontario, Canada",
};

export const offices: Record<Location["id"], OfficeText> = {
  mississauga: { country: "Canada", city: "Mississauga, Ontario", role: "Headquarters", address: ["5160 Explorer Dr, Unit 30", "Mississauga, ON L4W 4T7"] },
  calgary: { country: "Canada", city: "Calgary, Alberta", role: "Office", address: ["5120 47 St NE, Unit 119", "Calgary, AB T3J 4K3"] },
  "ahmic-harbour": { country: "Canada", city: "Ahmic Harbour, Ontario", role: "Office", address: ["81 Ahmic Street", "Ahmic Harbour, ON P0A 1P0"] },
  delhi: { country: "India", city: "Delhi NCR", role: "Delivery centre", address: ["332, 3rd Floor, Angel Corporate Plaza", "Angel Mega Mall, Kaushambi, Delhi NCR 201010"] },
  riyadh: { country: "Saudi Arabia", city: "Riyadh", role: "Office", address: ["Salahuddin Street, Al-Malaz", "P.O. Box 22680, Riyadh 11312"] },
};

/** Names of organizations in this language, where they differ from the names in content/company.ts. */
export const clientNames: Record<string, string> = {};

/** Same milestones on every page, with one consistent founding story. */
export const history = [
  { period: "2004", text: "Founded in India as a software development company serving small and mid-sized businesses." },
  { period: "2009", text: "Expanded to Canada, now home to our headquarters." },
  { period: "2013", text: "Expanded to the United States." },
  { period: "2016", text: "Added consulting and fractional CTO and CFO services." },
  { period: "2019", text: "Extended delivery into AI, automation and cloud." },
  { period: "2022", text: "Took on larger transformation programmes with enterprise clients." },
  { period: "2025", text: "Expanded to Saudi Arabia, with an office in Riyadh." },
];

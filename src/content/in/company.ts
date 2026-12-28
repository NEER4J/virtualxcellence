import { company as main, history as milestones, offices as all, type OfficeText } from "../en/company";
import type { Location } from "../company";
import { at } from "./change";

export const company: typeof main = {
  ...main,
  summary: "Virtual Xcellence Innovations Pvt. Ltd. is the Indian company of the Virtual Xcellence group, with its delivery centre in Kaushambi, Delhi NCR. We build software, integrate AI into existing systems, secure them and advise the people who run them. The group was founded in India in 2004 and is headquartered in Mississauga, Canada.",
};

export const offices: Record<Location["id"], OfficeText> = {
  ...all,
  delhi: { ...all.delhi, role: "India office and delivery centre" },
  mississauga: { ...all.mississauga, role: "Group headquarters" },
};

export const history = at(milestones, {
  1: { period: "2009", text: "Expanded to Canada, now home to the group's headquarters." },
});

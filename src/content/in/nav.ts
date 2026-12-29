import { nav as main, type NavItem } from "../en/nav";
import { at } from "./change";
import { solutions } from "./solutions";

/** The menu. The solutions repeat the summaries in ./solutions.ts. */
export const nav: NavItem[] = at(main, {
  0: (x) => ({ ...x, children: solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}`, text: s.summary })) }),
  1: (x) => ({
    ...x,
    children: at(x.children || [], {
      0: { title: "Finance", href: "/industries/finance", text: "Banking, UPI, lending and fraud control" },
      1: { title: "Retail & E-commerce", href: "/industries/retail", text: "Online stores, stock, GST billing and forecasts" },
      3: { title: "Government", href: "/industries/government", text: "Services in several languages, hosted in India" },
      4: { title: "Healthcare", href: "/industries/healthcare", text: "Patient apps, ABHA records and secure data" },
      5: { title: "Education", href: "/industries/education", text: "Learning platforms, admissions and fees" },
    }),
  }),
  3: (x) => ({
    ...x,
    intro: "Our Indian company, and how to check us out.",
    children: at(x.children || [], {
      2: { title: "Locations", href: "/about/locations", text: "Delhi NCR, and offices in Canada and Saudi Arabia" },
      3: { title: "Careers", href: "/careers", text: "Work with us in India or Canada" },
    }),
  }),
});

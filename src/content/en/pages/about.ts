import type { HeroSpec } from "../../landing/types";
import { media } from "../../media";
import { principleShots } from "../shots-company";

export const about = {
  crumb: "About",
  /** {year}, {years} and {offices} are filled in from content/company.ts. */
  hero: {
    look: "cover", veil: true, back: { src: media.workshop.src, focus: "50% 56%" },
    title: "Building and running business technology since {year}",
    lead: "We build software, integrate AI into existing systems, secure them and advise the people who run them.",
    cards: [
      { tone: "white", label: "Where it began: India", big: "{year}" },
      { tone: "dark", label: "Offices, with headquarters in Mississauga", big: "{offices}", href: "/about/locations" },
      { tone: "glass", label: "How we work", say: "One named lead,| from first meeting to handover." },
      { tone: "soft", label: "Checking us out?", say: "Start with the facts| your procurement team needs.", href: "/about/credentials" },
    ],
  } as HeroSpec,
  leadership: "Meet the leadership",
  credentials: "Check our credentials",
  history: { title: "Our history", intro: "Founded in India, headquartered in Canada, and in business for {years} years." },
  rules: {
    title: "Six rules we hold ourselves to",
    items: [
      { title: "One accountable lead", text: "Every engagement has a named person who owns the outcome and stays until handover.", visual: principleShots[0] },
      { title: "Evidence over claims", text: "We record a baseline first, so results can be checked by someone other than us.", visual: principleShots[1] },
      { title: "People approve what matters", text: "Automation handles routine cases. Decisions with consequences go to a person.", visual: principleShots[2] },
      { title: "You own the work", text: "Code, documentation and data sit in your accounts, and you can continue without us.", visual: principleShots[3] },
      { title: "Security from the start", text: "Access rules, logging and review are part of the first release.", visual: principleShots[4] },
      { title: "Straight answers", text: "If we're not the right supplier, we'd rather say so in the first meeting.", visual: principleShots[5] },
    ],
  },
  team: {
    title: "Three countries, one team",
    text: "We're headquartered in Mississauga, with offices in Calgary, Ahmic Harbour and Riyadh and a delivery centre in Delhi NCR.",
    note: "Five offices, three countries, one team.",
    button: "See our offices",
  },
  links: [
    { title: "Join us", text: "We hire engineers, analysts and consultants who like solving practical problems.", href: "/careers", photo: { src: media.coffee.src, focus: "50% 24%" } },
    { title: "Try our demos", text: "Working examples of knowledge search, invoice approval and more.", href: "/lab", photo: { src: media.developer.src, focus: "50% 30%" } },
  ],
  enquire: "Start with a conversation",
};

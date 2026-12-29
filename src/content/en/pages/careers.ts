import type { HeroSpec } from "../../landing/types";
import { media } from "../../media";

export const careers = {
  crumb: "Careers",
  hero: {
    look: "cover", back: { src: media.coffee.src, focus: "50% 24%" },
    title: "Solve practical problems with good people",
    lead: "We hire engineers, analysts and consultants who like seeing their work used.",
    cards: [
      { tone: "white", label: "Work that ships", say: "Your code goes live| in stages people can test." },
      { tone: "dark", label: "One lead per project", say: "You always know| who decides." },
      { tone: "glass", label: "Where we work", say: "Mississauga, Calgary,| Ahmic Harbour and Delhi NCR.", href: "/about/locations" },
      { tone: "soft", label: "Say hello", say: "Introduce yourself| any time.", href: "#open-roles" },
    ],
  } as HeroSpec,
  seeRoles: "See open roles",
  roles: {
    title: "Open roles",
    /** Shown in place of the list when there are no roles. */
    hello: { title: "Introduce yourself", text: "Tell us what you do well and what you'd like to work on.", people: ["Engineers", "Analysts", "Consultants"] },
    email: "Send your CV",
    /** Subject of the email someone starts from this page. */
    subject: "Careers",
  },
  work: "What you could be working on",
  team: {
    title: "How we work",
    text: "One accountable lead on every engagement. A baseline before we start. Security from the first release. Straight answers, including to each other.",
    note: "You always know who decides.",
    button: "More about us",
    photos: [{ src: media.workshop.src, focus: "78% 50%" }, { src: media.developer.src, focus: "62% 30%" }, { src: media.pair.src, focus: "58% 46%" }],
  },
  footer: { heading: "Not looking for a job?", text: "If you have a project instead, tell us what you're trying to fix and we'll say whether we can help." },
};

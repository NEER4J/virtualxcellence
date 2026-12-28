import { media } from "../../media";

export const locations = {
  crumbs: { about: "About", locations: "Locations" },
  hero: {
    title: "Canada, India and Saudi Arabia, working as one team",
    lead: "Headquartered in Mississauga, in the Greater Toronto Area, with a delivery centre in Delhi NCR and an office in Riyadh.",
  },
  /** One card for each kind of office in a country. The text after "|" is quieter. */
  card: { say: "{city},| {country}", several: "Offices" },
  /** Joins two names. Repeated for longer lists. */
  and: "{a} and {b}",
  visit: "Arrange a visit",
  offices: "Our offices",
  hours: {
    title: "Our working day, side by side",
    intro: "The company began in India in {year} and expanded to Canada in 2009, so a question can move between teams and time zones.",
    am: "{time} am",
    pm: "{time} pm",
    /** {cities} and {closed} are shown in white. */
    open: "At {time} in {city}, it's daytime for {cities}.",
    shut: "At {time} in {city}, {closed}. Leave a message and we'll reply.",
    closed: "it's after hours everywhere",
    you: "Where you are",
    slider: "Time in {city}",
    note: "Drag across the day. The bars show nine to five in each city as a guide. Support hours are agreed in your contract.",
  },
  links: [
    { title: "Leadership", text: "The people accountable for delivery.", href: "/about/leadership", photo: { src: media.meeting.src, focus: "82% 40%" } },
    { title: "Legal entities", text: "The companies you may sign a contract with, and what to request from us.", href: "/about/credentials", photo: { src: media.tower.src } },
  ],
  enquire: { title: "Drop in, or start by email", text: "Tell us which office is closest and when suits you." },
};

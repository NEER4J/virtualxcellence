import type { HeroSpec } from "../../landing/types";
import { clips } from "../../media";

export const work = {
  crumb: "Our work",
  /** {retail} and {finance} are project titles, the figures and results come with the projects. All from work.ts. */
  hero: {
    look: "cover", back: { ...clips.warehouse, focus: "50% 24%" },
    title: "Work you can ask us about",
    lead: "Selected engagements, the organizations we've worked with, and demos you can try yourself.",
    cards: [
      { tone: "white", label: "{retail}: {retailResult}", big: "{retailFigure}", href: "#case-studies" },
      { tone: "dark", label: "Conversational AI: {logisticsResult}", big: "{logisticsFigure}", href: "#case-studies" },
      { tone: "glass", label: "{finance}", say: "One view of the customer,| on every channel.", href: "#case-studies" },
      { tone: "soft", label: "Client references", say: "Speak to someone| who has worked with us.", href: "#enquire" },
    ],
  } as HeroSpec,
  button: "Request client references",
  selected: { title: "Selected engagements", intro: "Results marked company-reported come from our own project records and haven't been independently checked. Pictures of screens are examples." },
  /** {title} and {client} come from work.ts, with the client in lower case. */
  project: "{title} for a {client}",
  read: "Read the case study",
  references: { title: "Organizations we've worked with", intro: "A logo means we've worked with that organization, directly or through a partner. It isn't an endorsement. [How we describe relationships](/about/credentials)" },
  evidence: {
    title: "What a full case study has to show",
    intro: "We publish a detailed case study only when the client agrees and all of this is on record.",
    note: "The pictures show an invented example.",
  },
  demos: { title: "Try it yourself", button: "Open the Innovation Lab" },
  enquire: { title: "Want to speak to a client?", text: "Tell us your sector and what you'd like to check." },
};

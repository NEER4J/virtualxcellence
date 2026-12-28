import type { HeroSpec } from "../../landing/types";
import { clips } from "../../media";

export const notFoundPage = {
  hero: {
    look: "sky", back: { ...clips.clouds },
    title: "We couldn't find that page",
    lead: "It may have moved when we reorganized the site. One of these might be what you were looking for.",
    cards: [
      { tone: "white", label: "Solutions", say: "Four areas of work,| each with a clear first step.", href: "/solutions" },
      { tone: "dark", label: "Our work", say: "Engagements, references| and demos.", href: "/work" },
      { tone: "white", label: "Innovation Lab", say: "Working demos| you can try now.", href: "/lab" },
      { tone: "dark", label: "Contact", say: "Tell us| what you were looking for.", href: "/contact" },
    ],
  } as HeroSpec,
  home: "Go to the home page",
  all: "See every page",
};

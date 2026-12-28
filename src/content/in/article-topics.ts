import { articleTopics as main } from "../en/article-topics";
import { at } from "./change";

/** India doesn't show the articles that are only about Canada, so these subjects describe the guides that are left. */
export const articleTopics = at(main, {
  2: (x) => ({ ...x, description: "How to choose between fixed price and time and materials, write acceptance criteria, budget for maintenance and change developers without losing control.", intro: "Contracts, acceptance criteria, maintenance budgets, and keeping control when the developer changes." }),
  4: (x) => ({ ...x, description: "Guides to multi-factor sign-in, SOC 2 and ISO 27001, recovering from ransomware and rehearsing an attack with the people who would handle it.", intro: "What customers and auditors ask for, and how to be ready for a bad day." }),
});

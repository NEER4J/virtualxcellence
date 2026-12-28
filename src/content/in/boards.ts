import { solutionBoards as main } from "../en/boards";
import { at, entries } from "./change";

/** Example figures in rupees. The other scores are the same as on the main site. */
export const solutionBoards = entries(main, {
  "ai-automation": ({ scores }) => ({ scores: at(scores, { 3: { label: "Cost per transaction", before: 72, after: 27, prefix: "₹" } }) }),
  "digital-engineering-cloud": ({ scores }) => ({ scores: at(scores, { 2: { label: "Monthly infrastructure cost", before: 18.5, after: 11.5, prefix: "₹", suffix: " lakh" } }) }),
  "advisory-managed-services": ({ scores }) => ({ scores: at(scores, { 3: { label: "Cost per ticket", before: 95, after: 52, prefix: "₹" } }) }),
});

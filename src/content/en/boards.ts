import type { ScoreSpec } from "../landing/types";

/** Results boards for the solution pages. Same order as `measures`. */
export const solutionBoards: Record<string, { scores: ScoreSpec[] }> = {
  "ai-automation": {
    scores: [{ label: "Time per case, before and after", before: 12, after: 4, suffix: " min" }, { label: "Share of cases needing a person", before: 100, after: 28, suffix: "%" }, { label: "Answer accuracy on an agreed test set", before: 71, after: 96, suffix: "%" }, { label: "Cost per transaction", before: 8.4, after: 2.9, prefix: "$" }],
  },
  "digital-engineering-cloud": {
    scores: [{ label: "Lead time from request to release", before: 42, after: 9, suffix: " days" }, { label: "Failed releases", before: 18, after: 3, suffix: "%" }, { label: "Monthly infrastructure cost", before: 42, after: 26, prefix: "$", suffix: "k" }, { label: "Defects found after release", before: 31, after: 8 }],
  },
  "cybersecurity-resilience": {
    scores: [{ label: "Open high-risk findings", before: 24, after: 5 }, { label: "Time to detect and contain", before: 38, after: 2, suffix: " h" }, { label: "Recovery time in rehearsals", before: 26, after: 4, suffix: " h" }, { label: "Controls with current evidence", before: 41, after: 92, suffix: "%" }],
  },
  "advisory-managed-services": {
    scores: [{ label: "Roadmap milestones met", before: 45, after: 90, suffix: "%" }, { label: "Gap between budget and forecast", before: 22, after: 4, suffix: "%" }, { label: "Service levels achieved", before: 76, after: 95, suffix: "%" }, { label: "Cost per ticket", before: 11.5, after: 6.2, prefix: "$" }],
  },
};

import type { Content } from "..";
import { en } from "../en";
import { articleTopics } from "./article-topics";
import { solutionBoards } from "./boards";
import { company, history, offices } from "./company";
import { industries, industryLandings } from "./industries";
import { serviceLandings } from "./landing-services";
import { nav } from "./nav";
import { pages } from "./pages";
import { seo } from "./seo";
import { services } from "./services";
import * as shots from "./shots";
import { solutionLandings, solutions } from "./solutions";
import { indianSpelling } from "./spelling";
import { ui } from "./ui";

const pictures: Partial<Content["shots"]> = shots;

/**
 * English for India. Starts from the main English texts and replaces what is different here, item by item in the files of this folder.
 * The tools are in ./tools.ts, because they go to the browser on their own.
 */
const texts: Content = {
  ...en,
  ui, nav, seo, pages, company, offices, history, solutions, services, industries, solutionLandings, serviceLandings, industryLandings, articleTopics, solutionBoards,
  shots: { ...en.shots, ...pictures },
};

/** Legal wording is never touched, not even its spelling. */
export const india: Content = { ...indianSpelling(texts), pages: { ...indianSpelling(pages), legal: pages.legal } };

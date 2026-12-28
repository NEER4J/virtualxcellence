import type { Content } from "..";
import * as articles from "./article-topics";
import * as boards from "./boards";
import * as careers from "./careers";
import * as company from "./company";
import { industries } from "./industries";
import { industryLandings } from "./landing-industries";
import { serviceLandings } from "./landing-services";
import { solutionLandings } from "./landing-solutions";
import { nav } from "./nav";
import { pages } from "./pages";
import { seo } from "./seo";
import { services } from "./services";
import * as shotsCompany from "./shots-company";
import { industryShots } from "./shots-industries";
import { leadShot, serviceShots } from "./shots-services";
import { deliverableShots, solutionShots } from "./shots-solutions";
import { solutions } from "./solutions";
import { ui } from "./ui";
import * as work from "./work";

/** The Arabic site. Built only from the files in this folder: a text that is missing here is a type error, never English on the page. */
export const ar: Content = {
  ui, nav, seo, pages,
  company: company.company, offices: company.offices, clientNames: company.clientNames, history: company.history,
  solutions, services, industries, solutionLandings, serviceLandings, industryLandings,
  engagements: work.engagements, evidence: work.CASE_STUDY_EVIDENCE,
  articleTopics: articles.articleTopics, employment: careers.employmentLabels, experience: careers.experienceLabels,
  solutionBoards: boards.solutionBoards,
  shots: { service: serviceShots, solution: solutionShots, industry: industryShots, deliverable: deliverableShots, lead: leadShot, principles: shotsCompany.principleShots, safeguards: shotsCompany.safeguardShots, work: shotsCompany.workShots, sector: shotsCompany.sectorShot, demos: shotsCompany.demoShots, cases: shotsCompany.caseShots },
};

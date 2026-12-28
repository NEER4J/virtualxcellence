import type { Locale } from "@/i18n/config";
import { ar } from "./ar";
import { en } from "./en";
import { india } from "./in";

/** Everything a version of the site says. English sets the shape, so a missing translation is a type error. */
export type Content = typeof en;

export const bundles: Record<Locale, Content> = { en, in: india, ar };

export const findSolution = (c: Content, slug: string) => c.solutions.find((s) => s.slug === slug);
export const findService = (c: Content, slug: string) => c.services.find((s) => s.slug === slug);
export const findIndustry = (c: Content, slug: string) => c.industries.find((i) => i.slug === slug);
/** The solution a service page belongs to. */
export const solutionForService = (c: Content, href: string) => c.solutions.find((s) => s.services.some((x) => x.href === href));
export const topicByKey = (c: Content, key: string) => c.articleTopics.find((t) => t.key === key) || c.articleTopics[0];
/** The name of an organization in this version. */
export const clientName = (c: Content, name: string) => c.clientNames[name] || name;

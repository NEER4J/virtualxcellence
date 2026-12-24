import type { Metadata } from "next";
import { createRuntimePageMetadata } from "./runtime-seo";
import { company } from "@/content/company";

/** Page metadata with sensible defaults. Rows in the admin SEO panel still take priority. */
export const pageMeta = (path: string, title: string, description: string, keywords: string[] = []): Promise<Metadata> =>
  createRuntimePageMetadata(path, {
    title: `${title} | ${company.name}`,
    description,
    keywords,
    ogImage: `${company.url}/og.png`,
    canonicalUrl: `${company.url}${path === "/" ? "" : path}`,
  });

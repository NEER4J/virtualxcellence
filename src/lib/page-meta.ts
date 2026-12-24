import type { Metadata } from "next";
import { cache } from "react";
import { company } from "@/content/company";
import { ogImages } from "@/content/og-images";
import { seo } from "@/content/seo";
import { getRuntimeSeoData } from "./runtime-seo";

/** The admin SEO panel's row for a page, read once per request. */
export const getSeoRow = cache(getRuntimeSeoData);

/** Adds the company name while the title still fits in search results. */
const branded = (title: string) => (`${title} | ${company.name}`.length <= 61 ? `${title} | ${company.name}` : title);

export const ogImage = (path: string) => {
  const key = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
  return ogImages.includes(key) ? `/assets/og/${key}.jpg` : "/og.png";
};

interface Extra {
  title?: string;
  description?: string;
  type?: "website" | "article";
  published?: string;
  updated?: string;
  author?: string | null;
  section?: string;
  /** Same page in other languages: language code to path. */
  languages?: Record<string, string>;
  locale?: string;
}

/** Metadata for a page. Text comes from content/seo.ts or `extra`; a row in the admin SEO panel wins. */
export const pageMeta = async (path: string, extra: Extra = {}): Promise<Metadata> => {
  const row = await getSeoRow(path);
  const title = row?.title || branded(extra.title || seo[path]?.title || company.name);
  const description = row?.description || extra.description || seo[path]?.description || company.summary;
  const url = row?.canonical_url || `${company.url}${path === "/" ? "" : path}`;
  const image = { url: row?.og_image || ogImage(path), width: 1200, height: 630, alt: extra.title || seo[path]?.title || company.name };
  return {
    title,
    description,
    ...(row?.keywords?.length ? { keywords: row.keywords } : {}),
    robots: row?.robots || { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    alternates: {
      canonical: url,
      ...(extra.languages ? { languages: extra.languages } : {}),
      types: { "application/rss+xml": [{ url: "/insights/feed.xml", title: `${company.name} Insights` }] },
    },
    openGraph: {
      title: row?.og_title || title,
      description: row?.og_description || description,
      url,
      siteName: company.name,
      locale: extra.locale || "en_CA",
      images: [image],
      ...(extra.type === "article"
        ? { type: "article", publishedTime: extra.published, modifiedTime: extra.updated || extra.published, section: extra.section, authors: extra.author ? [extra.author] : undefined }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", site: "@vxinnovation", title: row?.twitter_title || title, description: row?.twitter_description || description, images: [row?.twitter_image || image.url] },
  };
};

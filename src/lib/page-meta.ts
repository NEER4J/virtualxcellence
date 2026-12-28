import type { Metadata } from "next";
import { cache } from "react";
import { company } from "@/content/company";
import { ogImages } from "@/content/og-images";
import { versionsOf } from "@/content/pages";
import { localePath, versions, type Locale } from "@/i18n/config";
import { content, getLocale } from "@/i18n/server";
import { getRuntimeSeoData } from "./runtime-seo";

/** The admin SEO panel's row for a page, read once per request. */
export const getSeoRow = cache(getRuntimeSeoData);

/** Adds the company name while the title still fits in search results. */
const branded = (title: string) => (`${title} | ${company.name}`.length <= 61 ? `${title} | ${company.name}` : title);

/** Each version has its own pictures. India uses the main English one where it shows the same page. */
export const ogImage = (locale: Locale, path: string) => {
  const page = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
  const keys = locale === "ar" ? [`ar-${page}`, "ar-home"] : locale === "in" ? [`in-${page}`, page] : [page];
  const key = keys.find((k) => ogImages.includes(k));
  return key ? `/assets/og/${key}.jpg` : "/og.png";
};

interface Extra {
  title?: string;
  description?: string;
  type?: "website" | "article";
  published?: string;
  updated?: string;
  author?: string | null;
  section?: string;
}

/** Metadata for a page of the current version, by its plain address. Text comes from content/<version>/seo.ts or `extra`; a row in the admin SEO panel wins. */
export const pageMeta = async (path: string, extra: Extra = {}): Promise<Metadata> => {
  const locale = getLocale(), { seo, company: text } = content(), here = localePath(locale, path);
  const row = await getSeoRow(here);
  const title = row?.title || branded(extra.title || seo[path]?.title || company.name);
  const description = row?.description || extra.description || seo[path]?.description || text.summary;
  const address = (l: Locale) => company.url + localePath(l, path).replace(/^\/$/, "");
  const all = versionsOf(path);
  // A page that repeats the main English one points search engines there.
  const url = row?.canonical_url || address(all.includes(locale) ? locale : "en");
  const languages = all.length > 1 ? { ...Object.fromEntries(all.map((l) => [versions[l].lang, address(l)])), "x-default": address("en") } : undefined;
  const image = { url: row?.og_image || ogImage(locale, path), width: 1200, height: 630, alt: extra.title || seo[path]?.title || company.name };
  return {
    title,
    description,
    ...(row?.keywords?.length ? { keywords: row.keywords } : {}),
    robots: row?.robots || { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    alternates: {
      canonical: url,
      ...(languages && all.includes(locale) ? { languages } : {}),
      types: { "application/rss+xml": [{ url: localePath(locale === "ar" ? "ar" : "en", "/insights/feed.xml"), title: `${company.name} Insights` }] },
    },
    openGraph: {
      title: row?.og_title || title,
      description: row?.og_description || description,
      url,
      siteName: company.name,
      locale: versions[locale].og,
      images: [image],
      ...(extra.type === "article"
        ? { type: "article", publishedTime: extra.published, modifiedTime: extra.updated || extra.published, section: extra.section, authors: extra.author ? [extra.author] : undefined }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", site: "@vxinnovation", title: row?.twitter_title || title, description: row?.twitter_description || description, images: [row?.twitter_image || image.url] },
  };
};

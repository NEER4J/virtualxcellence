import { cache } from "react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { bundles, type Content } from "@/content";

/** One value per page render. Works for pages that are built ahead of time, unlike reading a header. */
const store = cache((): { locale?: Locale } => ({}));

/** Every page, layout and generateMetadata calls this first, with its own route parameters. */
export const setLocale = (value: string): Locale => {
  if (!isLocale(value)) notFound();
  store().locale = value;
  return value;
};

export const getLocale = (): Locale => {
  const { locale } = store();
  if (!locale) throw new Error("Call openPage(params) or setLocale(locale) at the top of the page first.");
  return locale;
};

/** All text of the version being shown. Server components only: client components use useUi() or props. */
export const content = (): Content => bundles[getLocale()];

/** Reads the route parameters and sets the version: `const { slug, c, locale } = await openPage(params);` */
export const openPage = async <P extends { locale: string }>(params: Promise<P>) => {
  const p = await params;
  const locale = setLocale(p.locale);
  return { ...p, locale, c: bundles[locale] };
};

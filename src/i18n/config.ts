/**
 * The three versions of the site.
 *
 * en  the main English site, at the plain addresses (/about)
 * in  English for India, under /in: India's office, rules, currency and examples come first
 * ar  Arabic for the Arab countries, under /ar: a complete, separate site that reads right to left
 */
export const locales = ["en", "in", "ar"] as const;
export type Locale = (typeof locales)[number];

export interface Version {
  /** In front of every address of this version. */
  prefix: string;
  /** For <html lang> and hreflang. */
  lang: string;
  dir: "ltr" | "rtl";
  /** For link previews. */
  og: string;
  /** The name of the version in its own language, for the switcher. */
  name: string;
  /** Who it is for, in its own language. Shown below the name in the switcher. */
  note: string;
}

export const versions: Record<Locale, Version> = {
  en: { prefix: "", lang: "en", dir: "ltr", og: "en_CA", name: "English", note: "Worldwide" },
  in: { prefix: "/in", lang: "en-IN", dir: "ltr", og: "en_IN", name: "India", note: "In English" },
  ar: { prefix: "/ar", lang: "ar", dir: "rtl", og: "ar_SA", name: "العربية", note: "الدول العربية" },
};

const arab = "SA AE QA KW BH OM YE JO LB SY IQ PS EG LY TN DZ MA SD MR SO DJ KM".split(" ");
/** The version for a visitor's country, as a two-letter code. */
export const versionFor = (country?: string | null): Locale => (country === "IN" ? "in" : country && arab.includes(country) ? "ar" : "en");

/** Remembers which version someone chose, so the country never overrules them. */
export const CHOICE = "vx-version";

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

/** Adds the version to a page address. Files, e-mail links, anchors and other sites stay as they are. */
export const localePath = (locale: Locale, path: string): string => {
  if (!path.startsWith("/") || path.startsWith("//") || /^\/(assets|videos|api)\//.test(path)) return path;
  const { prefix } = versions[locale];
  return prefix && /^\/($|[?#])/.test(path) ? prefix + path.slice(1) : prefix + path;
};

/** Splits an address into its version and the page's own path. */
export const splitPath = (pathname: string): { locale: Locale; path: string } => {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? { locale: first, path: `/${rest.join("/")}` } : { locale: "en", path: pathname };
};

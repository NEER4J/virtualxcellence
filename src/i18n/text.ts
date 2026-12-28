import type { Counted } from "@/content/en/ui";
import { versions, type Locale } from "./config";

/** Fills in the {names} in a text. */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key) => (key in values ? String(values[key]) : all));

/** The form of a counted phrase that goes with this number, with {n} still in it. For when the number is an element of its own. */
export const plural = (locale: Locale, forms: Counted, n: number) => {
  const form = new Intl.PluralRules(versions[locale].lang).select(n);
  return form === "zero" ? forms.other : forms[form];
};

/** A counted phrase in the right form: "7 min read", "قراءة 7 دقائق". `shown` is the number as it should appear, such as "1,200". */
export const count = (locale: Locale, forms: Counted, n: number, shown: string | number = n) => fill(plural(locale, forms, n), { n: shown });

/** Dates with western digits in every version. */
export const formatDate = (locale: Locale, iso: string) => new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : locale === "in" ? "en-IN" : "en-CA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/** "a, b, c" in the punctuation of the language. */
export const list = (locale: Locale, items: string[]) => items.join(locale === "ar" ? "، " : ", ");

/** How a version writes numbers and amounts of money. Each version has one in its currency.ts. */
export interface Currency {
  /** A language tag for grouping the digits: "en-CA" gives 120,000 and "en-IN" gives 1,20,000. */
  digits: string;
  /** Where the sign or word goes: "${n}", "₹{n}", "{n} ريال". */
  amount: string;
}

/** A whole number, grouped the way the version does it. */
export const whole = (c: Currency, n: number) => Math.round(n).toLocaleString(c.digits);

/** An amount of money: "$1,200", or "$0.40" with two decimals. */
export const money = (c: Currency, n: number, decimals = 0) => fill(c.amount, { n: decimals ? n.toFixed(decimals) : whole(c, n) });

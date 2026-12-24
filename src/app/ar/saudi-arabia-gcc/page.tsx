import type { Metadata } from "next";
import { GccPageArabic } from "@/components/site/GccPage";
import { pageMeta } from "@/lib/page-meta";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta("/ar/saudi-arabia-gcc", { languages: { en: "/saudi-arabia-gcc", ar: "/ar/saudi-arabia-gcc", "x-default": "/saudi-arabia-gcc" }, locale: "ar_SA" });

export default GccPageArabic;

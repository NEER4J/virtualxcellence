"use client";
import dynamic from "next/dynamic";
import { useLocale } from "@/i18n/client";
import type { Locale } from "@/i18n/config";
import type { ToolProps } from "./Tool";

/**
 * The interactive tool of a landing page: <Try id="finance" />. Children go under the tool.
 *
 * Works in server and client components. The tools contain functions, so a server component can't pass them on.
 * Each version is loaded with dynamic() from this client component, because that is what keeps the other two languages
 * out of the download: Next puts every client file that a server component imports into the page, even a lazy one.
 */
const versions: Record<Locale, React.ComponentType<ToolProps>> = {
  en: dynamic(() => import("./versions/en")),
  in: dynamic(() => import("./versions/in")),
  ar: dynamic(() => import("./versions/ar")),
};

const Try = (props: ToolProps) => {
  const Version = versions[useLocale()];
  return <Version {...props} />;
};

export default Try;

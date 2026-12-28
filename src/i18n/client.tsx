"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Ui } from "@/content/en/ui";
import type { Locale } from "./config";

const Version = createContext<{ locale: Locale; ui: Ui } | null>(null);

const useVersion = () => {
  const v = useContext(Version);
  if (!v) throw new Error("This component needs <VersionProvider> around it.");
  return v;
};

/** Gives client components the version and the short texts they show. Set once, in the site layout. */
export const VersionProvider = ({ locale, ui, children }: { locale: Locale; ui: Ui; children: ReactNode }) => <Version.Provider value={{ locale, ui }}>{children}</Version.Provider>;

export const useLocale = () => useVersion().locale;
export const useUi = () => useVersion().ui;

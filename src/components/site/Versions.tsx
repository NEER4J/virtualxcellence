"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLocale, useUi } from "@/i18n/client";
import { CHOICE, localePath, locales, splitPath, versions, type Locale } from "@/i18n/config";

/** Pages that don't exist in every version. The switcher goes to the nearest page that does. */
const target = (path: string, to: Locale) => {
  if (/^\/insights\/.+/.test(path) || /^\/careers\/.+/.test(path)) return path.startsWith("/insights") ? "/insights" : "/careers";
  return path === "/saudi-arabia-gcc" && to !== "ar" ? "/" : path;
};

/** The choice is remembered, so the visitor's country never overrules it. */
const remember = (l: Locale) => { document.cookie = `${CHOICE}=${l}; path=/; max-age=31536000; samesite=lax`; };

/** Plain links to every version of this page. `notes` adds who each one is for. */
export const VersionLinks = ({ notes }: { notes?: boolean }) => {
  const here = useLocale(), { path } = splitPath(usePathname());
  return (
    <ul>
      {locales.map((l) => {
        const v = versions[l];
        return (
          <li key={l}>
            <a href={localePath(l, target(path, l))} lang={v.lang} hrefLang={v.lang} aria-current={l === here || undefined} onClick={() => remember(l)}>
              <bdi>{v.name}</bdi>{notes && <small><bdi>{v.note}</bdi></small>}
            </a>
          </li>
        );
      })}
    </ul>
  );
};

/** The button with a globe in the header. Works without JavaScript too. */
const Versions = ({ className = "" }: { className?: string }) => {
  const here = useLocale(), { version } = useUi(), box = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const shut = (e: Event) => {
      const el = box.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        if (el.contains(document.activeElement)) el.querySelector("summary")?.focus();
      } else if (el.contains(e.target as Node)) return;
      el.open = false;
    };
    const events = ["pointerdown", "keydown", "focusin"] as const;
    events.forEach((n) => document.addEventListener(n, shut));
    return () => events.forEach((n) => document.removeEventListener(n, shut));
  }, []);

  return (
    <details className={`vx-versions ${className}`.trim()} ref={box}>
      <summary aria-label={`${version.label}: ${versions[here].name}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" /></svg>
        <span lang={versions[here].lang}>{versions[here].name}</span>
      </summary>
      <VersionLinks notes />
    </details>
  );
};

export default Versions;

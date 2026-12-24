"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Fetches the rest of a page's photos in the background, top to bottom and four at a time,
 * once the first screen is ready. A video on the first screen goes ahead of them. They're then already there when someone scrolls to them.
 * Does nothing for people who asked their browser to save data or who are on a very slow connection.
 */
const LoadAhead = () => {
  const path = usePathname();
  useEffect(() => {
    const line = (navigator as Navigator & { connection?: Connection }).connection;
    if (line?.saveData || /2g/.test(line?.effectiveType || "")) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    const next = (queue: HTMLImageElement[]): void => {
      const img = queue.shift();
      if (!img || stopped) return;
      const go = () => next(queue);
      if (img.complete && img.naturalWidth) return go();
      img.addEventListener("load", go, { once: true });
      img.addEventListener("error", go, { once: true });
      img.fetchPriority = "low";
      img.loading = "eager";
    };
    let started = false;
    const start = () => {
      if (stopped || started) return;
      started = true;
      const find = (where: string) => Array.from(document.querySelectorAll<HTMLImageElement>(`${where} img[loading="lazy"]`));
      const queue = [...find("#main"), ...find("header")];
      for (let i = 0; i < 4; i += 1) next(queue);
    };
    const begin = () => {
      const video = Array.from(document.querySelectorAll<HTMLVideoElement>("#main video")).find((v) => v.getBoundingClientRect().top < window.innerHeight);
      const waiting = video && video.readyState < 3 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (waiting) video.addEventListener("canplay", () => { clearTimeout(timer); start(); }, { once: true });
      timer = setTimeout(start, waiting ? 4000 : 250);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    return () => {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener("load", begin);
    };
  }, [path]);
  return null;
};

export default LoadAhead;

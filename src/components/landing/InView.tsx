"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Holds the animations inside it until it scrolls into view, and replays them on hover.
 * Without JavaScript the animations simply run on load, so nothing stays hidden.
 */
const InView = ({ children, className, hidden }: { children: ReactNode; className?: string; hidden?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let played = 0;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.85) el.dataset.wait = "";
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      delete el.dataset.wait;
      played = Date.now();
      seen.disconnect();
    }, { rootMargin: "0px 0px -18% 0px" });
    seen.observe(el);
    const replay = () => {
      if (Date.now() - played < 4000) return;
      played = Date.now();
      el.dataset.wait = "";
      void el.offsetWidth;
      delete el.dataset.wait;
    };
    el.addEventListener("mouseenter", replay);
    return () => {
      seen.disconnect();
      el.removeEventListener("mouseenter", replay);
    };
  }, []);

  return <div ref={ref} className={className} aria-hidden={hidden || undefined}>{children}</div>;
};

export default InView;

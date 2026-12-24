const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export const ArrowIcon = () => (
  <svg {...base}><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>
);
export const PauseIcon = () => (
  <svg {...base}><path d="M9 6v12M15 6v12" /></svg>
);
export const PlayIcon = () => (
  <svg {...base} fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg>
);
export const SparkIcon = () => (
  <svg {...base} fill="currentColor" stroke="none"><path d="M12 2.5c.9 5.6 3.9 8.6 9.5 9.5-5.6.9-8.6 3.9-9.5 9.5-.9-5.6-3.9-8.6-9.5-9.5 5.6-.9 8.6-3.9 9.5-9.5z" /></svg>
);

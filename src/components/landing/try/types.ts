import type { IconName } from "@/components/mock/kit";

/**
 * One small tool per landing page. Calculators use plain arithmetic on the visitor's own numbers.
 * Simulators play back a scripted example. Nothing is sent anywhere.
 */
export interface Field { k: string; label: string; min: number; max: number; step: number; v: number; show: (n: number) => string }
/** bars: [label, width in percent, value]. `rows` shows the working. `chart` draws values over time, with an optional limit [value, label] and the position of a marked point. */
export interface CalcOut { big: string; line: string; bars?: [string, number, string][]; chart?: { x: string[]; a: number[]; y: [number, number]; lim?: [number, string]; mark?: number }; rows: [string, string][]; note: string }
/** log: [time, what happened, "!" when urgent or "+" when settled]. score: [label, value out of 100]. */
export interface SimOut { state: string; score?: [string, number]; log: [string, string, ("!" | "+")?][]; verdict: string; tone: "ok" | "hold" | "stop" }

export type TrySpec =
  | { kind: "calc"; title: string; text: string; name: string; fields: Field[]; run: (v: Record<string, number>) => CalcOut }
  /** ask: [statement, what to do when it isn't true]. */
  | { kind: "check"; title: string; text: string; ask: [string, string][]; done: string; unit: string }
  | { kind: "sim"; title: string; text: string; icon: IconName; name: string; sub: string; picks: { k: string; label: string; options: string[] }[]; run: (s: Record<string, number>) => SimOut }
  | { kind: "rank"; title: string; text: string; weights: string[]; options: { name: string; text: string; scores: number[] }[] }
  /** The choices are product names. They pick the logo, so they are the same in every version. */
  | { kind: "hub"; title: string; text: string; choices: string[]; start: string[] }
  /** Weeks are examples, to show how size affects the order. */
  | { kind: "plan"; title: string; text: string; choices: [string, number][]; start: string[]; groups: string[]; size: number };

/** A tool is named after the last part of its page's address. */
export type ToolId =
  | "ai-automation" | "integration-and-professional-services" | "development" | "cloud-infrastructure" | "cybersecurity" | "consultation" | "fractional-cto" | "fractional-cfo" | "business-transformation" | "business-process-outsourcing"
  | "digital-engineering-cloud" | "cybersecurity-resilience" | "advisory-managed-services"
  | "finance" | "retail" | "manufacturing" | "government" | "healthcare" | "education";

/** The tools of one version. Every version needs all of them. */
export type Tools = Record<ToolId, TrySpec>;

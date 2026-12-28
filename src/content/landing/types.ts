import type { Shot } from "@/components/mock/shot-types";

/**
 * Glances: small pictures for the cards in an opening screen. All figures in them are sample data.
 * A status that starts with "!" is highlighted; a chat line that starts with "?" is the user's.
 * The pictures further down a page are written with the types in src/components/mock/shot-types.ts.
 */
export type Glance =
  | { k: "rows"; t?: string; r: string[][] }
  | { k: "bars"; t?: string; r: [string, number, string][] }
  | { k: "cols"; t?: string; r: [string, number][]; hi: number; from?: number }
  | { k: "trend"; a: number[]; b?: number[]; l: [string, string?] }
  | { k: "chat"; m: string[]; s?: string }
  | { k: "hub"; c: string; n: string[] }
  | { k: "flow"; r: string[] }
  | { k: "gantt"; c: string[]; r: [string, number, number][] }
  | { k: "gauge"; v: number; n: string; t: string }
  | { k: "compare"; c: string[]; r: string[][]; hi: number }
  | { k: "matrix"; c: string[]; r: [string, number[]][] }
  | { k: "week"; d: number[]; n: string }
  | { k: "feed"; r: [string, string][] };

export interface Backdrop { src: string; video?: string; focus?: string; /** Mirrors the picture, to keep faces clear of the text. */ flip?: boolean }

export interface HeroCard {
  tone: "glass" | "white" | "dark" | "soft";
  label: string;
  visual?: Glance;
  /** One large figure or word. */
  big?: string;
  /** A short sentence. Text after "|" is quieter. */
  say?: string;
  href?: string;
  /** Fills the card, with the words on top. */
  photo?: Backdrop;
  /** Shows the time there now, in place of `big`. */
  zone?: string;
}

export interface HeroSpec {
  /** cover: dark photo. bright: light photo. sky: centred title. stage: black with one large visual. slim: short dark header. */
  look: "cover" | "bright" | "sky" | "stage" | "slim";
  back?: Backdrop;
  /** sky only: dark text for pale photos. */
  ink?: boolean;
  /** Darkens the text side more, for busy pictures. */
  veil?: boolean;
  title: string;
  lead: string;
  cards: HeroCard[];
}

export interface FeatureSpec { title: string; text: string; visual: Shot; items?: string[] }

export type SectionKey = "logos" | "shift" | "features" | "results" | "steps" | "approach" | "tools" | "faq" | "extra";

/** One tile of a results board. */
export interface ScoreSpec { label: string; before: number; after: number; prefix?: string; suffix?: string }

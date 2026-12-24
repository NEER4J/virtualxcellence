/**
 * Small interface pictures used on the landing pages. All figures in them are sample data.
 * A status that starts with "!" is highlighted; a chat line that starts with "?" is the user's.
 */
export type Visual =
  | { k: "rows"; t?: string; r: string[][] }
  | { k: "bars"; t?: string; r: [string, number, string][] }
  | { k: "cols"; t?: string; r: [string, number][]; hi: number; from?: number }
  | { k: "line"; t?: string; a: number[]; b?: number[]; l: [string, string?] }
  | { k: "chat"; m: string[]; s?: string }
  | { k: "hub"; c: string; n: string[] }
  | { k: "flow"; r: string[] }
  | { k: "gantt"; t?: string; c: string[]; r: [string, number, number][] }
  | { k: "board"; c: [string, string[]][] }
  | { k: "code"; t: string; l: string[] }
  | { k: "gauge"; v: number; n: string; t: string }
  | { k: "layers"; r: string[] }
  | { k: "compare"; c: string[]; r: string[][]; hi: number }
  | { k: "doc"; t: string; f: [string, string][] }
  | { k: "matrix"; c: string[]; r: [string, number[]][] }
  | { k: "week"; d: number[]; n: string }
  | { k: "feed"; r: [string, string][] }
  | { k: "phone"; t: string; r: string[]; b: string };

export interface Backdrop { src: string; video?: string; focus?: string; /** Mirrors the picture, to keep faces clear of the text. */ flip?: boolean }

export interface HeroCard {
  tone: "glass" | "white" | "dark" | "soft";
  label: string;
  visual?: Visual;
  /** One large figure or word. */
  big?: string;
  /** A short sentence. Text after "|" is quieter. */
  say?: string;
  href?: string;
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

export interface FeatureSpec { title: string; text: string; visual: Visual; items?: string[] }

export type SectionKey = "logos" | "shift" | "features" | "results" | "steps" | "approach" | "tools" | "faq" | "extra";

/** Extra detail for the large screens. Figures are sample data; "!" marks a highlighted note. */
export interface ScreenSpec { stats: [string, string, string?][]; main: Visual; side: Visual; toast?: string }
export interface ScreenFeature { title: string; text: string; items?: string[]; screen: ScreenSpec }
/** One tile of a results board. */
export interface ScoreSpec { label: string; before: number; after: number; prefix?: string; suffix?: string }

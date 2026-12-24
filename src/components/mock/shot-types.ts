import type { SceneName } from "@/content/scenes";
import type { IconName } from "./kit";
import type { PhoneId } from "./Phones";

export type Tone = "ink" | "mint" | "sand" | "lilac" | "sky" | "rose" | "white";
interface Base {
  /** Behind the picture. */
  bg: SceneName;
  /** The card rises from the bottom edge of the tile instead of floating in the middle. */
  low?: boolean;
  /** A see-through frame around the card, with an optional title in it. */
  glass?: string | true;
  /** A small pill that overlaps the top of the card. */
  tag?: [IconName, string];
}

/**
 * A small picture with one idea: a few large elements, never a whole app.
 * Everything in it is invented sample data.
 */
export type Shot = Base & (
  /** Someone, one figure and two choices. */
  | { k: "pay"; who: [IconName, Tone, string, string]; box: [string, string, string]; pick: [IconName, string, string][] }
  /** Large rounded fields. A value that starts with "?" is a placeholder. */
  | { k: "form"; seg?: [string, string]; f: [string, string, IconName?][]; go?: string }
  /** One big figure, an action and two quiet lines. */
  | { k: "bill"; t: string; n: string; s: string; act?: [IconName, string]; r: [string, string][] }
  /** An assistant at work: a sentence, three labelled lines and a prompt. */
  | { k: "talk"; i: IconName; t: string; p: string; r: [string, string][]; busy?: string; ask: string; pills?: string[] }
  /** A question and its answer with the source. `by` replaces the assistant's icon when a person answers. */
  | { k: "chat"; q: string; a: string; src?: string; by?: IconName }
  /** A search field floating over faint results. */
  | { k: "find"; q: string; r: string[] }
  /** A headline figure with a small line and four rows. */
  | { k: "sum"; t: string; s: string; v: string; d?: string; hot?: true; a?: number[]; r: [string, string][] }
  /** One step of a short process. */
  | { k: "step"; t: string; at: number; of: number; q: string; v: string; pick: string[]; go: string }
  /** A notification on top of a small stack. */
  | { k: "note"; i: IconName; tone: Tone; t: string; s: string; more?: [IconName, Tone, string, string] }
  /** An app icon with a ring and what it's doing. */
  | { k: "seal"; i: IconName; say: string; t: string; s: string }
  /** Two large figures side by side. */
  | { k: "duo"; t: string; a: [string, string]; b: [string, string]; r?: [string, string][] }
  /** One line over time. `b` is the forecast. */
  | { k: "trend"; t: string; n: string; d: string; a: number[]; b?: number[]; x: string[]; dark?: boolean }
  /** Names with bars, the first one highlighted. */
  | { k: "race"; t: string; r: [string, number, string][] }
  /** A few columns, one highlighted. */
  | { k: "bars"; t: string; n: string; d: string; r: [string, number][]; hi: number }
  /** Connected products as app icons. */
  | { k: "apps"; t: string; s: string; n: string[]; r?: [string, string][] }
  /** Sheets fanned out. The first is in front. */
  | { k: "papers"; d: [IconName, string, string][]; r: [string, string][] }
  | { k: "code"; t: string; l: string[]; ok: string }
  /** A short list with ticks. */
  | { k: "todo"; t: string; r: [string, boolean][] }
  /** A decision for a person. */
  | { k: "ask"; i: IconName; t: string; s: string; n?: string; yes: string; no: string }
  | { k: "phone"; v: PhoneId }
  /** Days and times to choose from. */
  | { k: "slots"; t: string; s: string; d: [string, string][]; on: number; h: string[]; at: number; go: string }
  /** Three or four stages in a column. The state is done, now or next. */
  | { k: "track"; t: string; s: string; r: [string, string, "done" | "now" | "next"][] }
  /** A see-through table of ticks. `hi` is the recommended column. */
  | { k: "versus"; c: string[]; r: [string, number[]][]; hi: number }
  /** A person, photographed, with a caption. */
  | { k: "face"; src: string; focus?: string; t: string; s: string; b: string }
  /** A score on a scale from 0 to 100. `up` means a high score is good. */
  | { k: "meter"; t: string; n: number; of: string; say: string; ends: [string, string]; up?: true }
  /** Layers, from the outside in. */
  | { k: "nest"; r: [IconName, string, string][] }
);

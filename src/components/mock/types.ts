import type { IconName } from "./kit";
import type { PhoneId } from "./Phones";

/** Text in these pictures uses the short codes described at `Cell` in kit.tsx. All figures are sample data. */
interface Base { /** Icon beside the title. */ i?: IconName; /** Leave empty to draw only the contents. */ t: string; /** Quieter line under the title. */ s?: string; /** Status or button at the top right. */ st?: string }

export type Mock =
  /** Columns starting with "?" disappear on phones, and those starting with "??" in any narrow panel. */
  | (Base & { k: "table"; tabs?: string[]; c: string[]; r: string[][]; f?: string })
  /** `b` continues `a` as a dashed forecast, or sits behind the bars as last year. `lim` draws a limit. */
  | (Base & { k: "chart"; big?: string; d?: string; bars?: boolean; x: string[]; a: number[]; b?: number[]; y: [number, number]; u?: [string, string]; mark?: [number, string]; l?: [string, string?]; lim?: [number, string]; f?: string })
  /** m: [who, text, time]. who is "c" customer, "ai" assistant, "p:Name" a person, "e" an event line. */
  | (Base & { k: "thread"; m: [string, string, string?][]; src?: [string, string]; ask?: string })
  /** r: [icon, title, detail, right, state]. state is ok, now, person or next. */
  | (Base & { k: "run"; r: [IconName, string, string, string, "ok" | "now" | "person" | "next"][]; act?: [string, string] })
  | { k: "phones"; v: PhoneId }
  /** r: [name, person, start, length, percent done, "!" when late]. */
  | (Base & { k: "plan"; c: string[]; now?: number; r: [string, string, number, number, number, string?][] })
  /** Cards: [tag, title, person, due]. A tag with "!" is urgent. */
  | (Base & { k: "kanban"; c: [string, [string, string, string, string][]][] })
  | { k: "editor"; tabs: string[]; l: string[]; term?: string[]; bar?: string }
  /** A scanned invoice or form beside what was read from it. r: [field, value, confidence]. */
  | (Base & { k: "scan"; doc: { from: string; kind: string; no: string; rows: [string, string][]; total?: [string, string]; sign?: string }; r: [string, string, number][]; note?: string })
  /** r: [role, people, one level per column]. Levels: F full, E edit, V view, "-" none. */
  | (Base & { k: "access"; c: string[]; r: [string, string, string][]; f?: string })
  | (Base & { k: "ring"; v: number; n: string; cap: string; r: [string, number, string][]; f?: string })
  /** n: [logo, what moves]. r: [time, event, detail]. */
  | (Base & { k: "links"; c: string; n: [string, string][]; r?: [string, string, string][] })
  /** z: [zone, icon, items]. */
  | (Base & { k: "arch"; edge: string; z: [string, IconName, string[]][]; f?: string })
  | (Base & { k: "options"; c: [string, string][]; r: string[][]; hi: number; f?: string })
  /** r: [time, icon, title, detail, "!" when urgent or "+" when settled]. */
  | (Base & { k: "log"; r: [string, IconName, string, string, string?][]; f?: string })
  /** e: [day, start hour, hours, title, detail, "ink" or "hot"]. */
  | (Base & { k: "cal"; d: string[]; h: [number, number]; e: [number, number, number, string, string, string?][] })
  | (Base & { k: "page"; h: string; p: string[]; r?: [string, string][]; n?: [string, string] })
  /** Boxes on a photo: [left, top, width, height, label, "!" when it's a fault], all in percent. */
  | (Base & { k: "inspect"; src: string; focus?: string; b: [number, number, number, number, string, string?][]; r: [string, string][] })
  | (Base & { k: "call"; src: string; focus?: string; self?: string; selfFocus?: string; /** Initials when there is no picture of the other person. */ other?: string; name: string; r: [string, string][] });

/** The app around a large screen. `nav` lists icon, label and an optional count. */
export interface AppSpec { app: string; icon: IconName; user: string; nav: [IconName, string, string?][] }
/** kpi: [label, value, change or status, small line]. */
export interface WindowSpec { on: number; title: string; sub: string; act: string; kpi: [string, string, string?, string?][]; side: Mock }

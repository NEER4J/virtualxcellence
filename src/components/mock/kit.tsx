import type { ReactNode } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BadgeCheck, Banknote, BarChart3, Bell, BookOpen, Bot, Box, Boxes, Brain, Briefcase, Building2, Calendar, Camera, Check, ChevronDown, ChevronRight, Circle, ClipboardCheck, Clock, Cloud, Code2, Coins, Cpu, CreditCard, Database, Download, Eye, Factory, FileCheck, FileText, Filter, Fingerprint, Flag, Folder, Gauge, GitBranch, GitMerge, Globe, GraduationCap, HardDrive, Headphones, Heart, HeartPulse, History, Home, Inbox, KeyRound, Landmark, Laptop, Layers, LayoutGrid, Leaf, LifeBuoy, Lightbulb, LineChart, Link2, List, Lock, Mail, Map as MapIcon, MapPin, MessageSquare, Mic, Monitor, MoreHorizontal, Network, Package, Paperclip, PenLine, Phone, PieChart, Play, Plus, Printer, Receipt, RefreshCw, Rocket, Route, Scale, ScanLine, Search, Send, Server, Settings, Shield, ShieldAlert, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Smartphone, Sparkles, Star, Stethoscope, Store, Tag, Target, Terminal, Thermometer, Truck, Undo2, User, UserCheck, UserPlus, Users, Video, Wallet, Wifi, Workflow, Wrench, X, Zap,
  type LucideIcon,
} from "lucide-react";

export const icons = {
  activity: Activity, alert: AlertTriangle, badge: BadgeCheck, bank: Banknote, bars: BarChart3, bell: Bell, book: BookOpen, bot: Bot, box: Box, boxes: Boxes, brain: Brain, briefcase: Briefcase, building: Building2, calendar: Calendar, camera: Camera, check: Check, down: ChevronDown, right: ChevronRight, dot: Circle, clipboard: ClipboardCheck, clock: Clock, cloud: Cloud, code: Code2, coins: Coins, cpu: Cpu, card: CreditCard, database: Database, download: Download, eye: Eye, factory: Factory, filecheck: FileCheck, file: FileText, filter: Filter, finger: Fingerprint, flag: Flag, folder: Folder, gauge: Gauge, branch: GitBranch, merge: GitMerge, globe: Globe, cap: GraduationCap, disk: HardDrive, headphones: Headphones, heart: HeartPulse, love: Heart, history: History, home: Home, inbox: Inbox, key: KeyRound, landmark: Landmark, laptop: Laptop, layers: Layers, grid: LayoutGrid, leaf: Leaf, support: LifeBuoy, idea: Lightbulb, line: LineChart, link: Link2, list: List, lock: Lock, mail: Mail, map: MapIcon, pin: MapPin, chat: MessageSquare, mic: Mic, monitor: Monitor, more: MoreHorizontal, network: Network, package: Package, clip: Paperclip, pen: PenLine, phone: Phone, pie: PieChart, play: Play, plus: Plus, printer: Printer, receipt: Receipt, refresh: RefreshCw, rocket: Rocket, route: Route, scale: Scale, scan: ScanLine, search: Search, send: Send, server: Server, settings: Settings, shield: Shield, shieldalert: ShieldAlert, shieldcheck: ShieldCheck, bag: ShoppingBag, cart: ShoppingCart, sliders: SlidersHorizontal, mobile: Smartphone, spark: Sparkles, star: Star, steth: Stethoscope, store: Store, tag: Tag, target: Target, terminal: Terminal, temp: Thermometer, truck: Truck, undo: Undo2, user: User, usercheck: UserCheck, userplus: UserPlus, users: Users, video: Video, wallet: Wallet, wifi: Wifi, workflow: Workflow, wrench: Wrench, x: X, zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
export const Icon = ({ n }: { n: IconName }) => { const C = icons[n]; return <C aria-hidden="true" strokeWidth={1.8} />; };

const tone: Record<string, string> = { "+": "is-ok", "~": "is-due", "!": "is-hot", "=": "is-off" };
/** "+Paid" green, "~Due" amber, "!Held" red, "=Draft" grey. */
export const isChip = (x: string) => /^([~!=]\S|\+[A-Z])/.test(x);
export const Chip = ({ x }: { x: string }) => <i className={`mk-chip ${tone[x[0]] || "is-off"}`}>{tone[x[0]] ? x.slice(1) : x}</i>;

const initials = (name: string) => name.replace(/^Dr\.? /, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
const tint = (name: string) => Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0) % 6;
export const Face = ({ name }: { name: string }) => <i className={`mk-face is-${tint(name)}`}>{initials(name)}</i>;

/** A small line without axes, for table cells and key figures. */
export const Spark = ({ v }: { v: number[] }) => {
  const lo = Math.min(...v), hi = Math.max(...v), span = Math.max(hi - lo, 3.5), y = (n: number) => 21 - ((n - lo + (span - hi + lo) / 2) / span) * 18;
  return <svg className="mk-spark" viewBox="0 0 64 24" preserveAspectRatio="none" aria-hidden="true"><polyline points={v.map((n, i) => `${((i / (v.length - 1)) * 62 + 1).toFixed(1)},${y(n).toFixed(1)}`).join(" ")} /></svg>;
};

const two = (x: string): ReactNode => {
  const [a, b] = x.split("|");
  return b === undefined ? a : <span className="mk-two"><b>{a}</b><small>{b}</small></span>;
};

/**
 * One table cell or label, written in short codes:
 * "@Dana Cole" a person, "^truck:Freight" an icon, "%64" a progress bar, "#3,5,4" a small line,
 * "+Paid" a status, "+18%" a change, and "a|b" for a second, quieter line.
 */
export const Cell = ({ x }: { x: string }) => {
  if (isChip(x)) return <Chip x={x} />;
  const rest = x.slice(1);
  if (x[0] === "@") return <span className="mk-who"><Face name={rest.split("|")[0]} />{two(rest)}</span>;
  if (x[0] === "^") { const at = x.indexOf(":"); return <span className="mk-who"><i className="mk-tile"><Icon n={x.slice(1, at) as IconName} /></i>{two(x.slice(at + 1))}</span>; }
  if (/^%\d/.test(x)) return <span className="mk-prog"><i><b style={{ width: `${rest}%` }} /></i>{rest}%</span>;
  if (/^#\d+(,\d+)+$/.test(x)) return <Spark v={rest.split(",").map(Number)} />;
  if (/^[+-][$\d]/.test(x) && !x.includes("°")) return <span className="mk-delta">{x[0] === "+" ? <ArrowUpRight aria-hidden="true" /> : <ArrowDownRight aria-hidden="true" />}{rest}</span>;
  return <>{two(x)}</>;
};

/** The white panel most mockups sit in: icon, title, a quieter line and something on the right. */
export const Panel = ({ i, t, s, right, foot, className = "", children }: { i?: string; t?: string; s?: string; right?: ReactNode; foot?: ReactNode; className?: string; children: ReactNode }) => (
  <div className={`mk-panel ${className}`}>
    {t && (
      <div className="mk-head">
        {i && <i className="mk-tile"><Icon n={i as IconName} /></i>}
        <span className="mk-two"><b>{t}</b>{s && <small>{s}</small>}</span>
        <span className="mk-right">{right || <Icon n="more" />}</span>
      </div>
    )}
    {children}
    {foot && <div className="mk-foot">{foot}</div>}
  </div>
);

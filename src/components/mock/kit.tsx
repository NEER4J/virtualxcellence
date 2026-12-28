import { logos } from "@/content/logos";
import {
  Activity, AlertTriangle, ArrowLeft, ArrowUp, BadgeCheck, Banknote, BarChart3, Bell, BookOpen, Bot, Box, Boxes, Brain, Briefcase, Building2, Calendar, Camera, Check, ChevronDown, ChevronRight, Circle, ClipboardCheck, Clock, Cloud, Code2, Coins, Cpu, CreditCard, Database, Download, Eye, Factory, FileCheck, FileText, Filter, Fingerprint, Flag, Folder, Gauge, GitBranch, GitMerge, Globe, GraduationCap, HardDrive, Headphones, Heart, HeartPulse, History, Home, Inbox, KeyRound, Landmark, Laptop, Layers, LayoutGrid, Leaf, LifeBuoy, Lightbulb, LineChart, Link2, List, Lock, Mail, Map as MapIcon, MapPin, MessageSquare, Mic, Monitor, MoreHorizontal, Network, Package, Paperclip, PenLine, Phone, PieChart, Play, Plus, Printer, Receipt, RefreshCw, Rocket, Route, Scale, ScanLine, Search, Send, Server, Settings, Shield, ShieldAlert, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Smartphone, Sparkles, Star, Stethoscope, Store, Tag, Target, Terminal, Thermometer, Truck, Undo2, User, UserCheck, UserPlus, Users, Video, Wallet, Wifi, Workflow, Wrench, X, Zap,
  type LucideIcon,
} from "lucide-react";
import type { Tone } from "./shot-types";

export const icons = {
  activity: Activity, alert: AlertTriangle, badge: BadgeCheck, bank: Banknote, bars: BarChart3, bell: Bell, book: BookOpen, bot: Bot, box: Box, boxes: Boxes, brain: Brain, briefcase: Briefcase, building: Building2, calendar: Calendar, camera: Camera, check: Check, down: ChevronDown, right: ChevronRight, left: ArrowLeft, up: ArrowUp, dot: Circle, clipboard: ClipboardCheck, clock: Clock, cloud: Cloud, code: Code2, coins: Coins, cpu: Cpu, card: CreditCard, database: Database, download: Download, eye: Eye, factory: Factory, filecheck: FileCheck, file: FileText, filter: Filter, finger: Fingerprint, flag: Flag, folder: Folder, gauge: Gauge, branch: GitBranch, merge: GitMerge, globe: Globe, cap: GraduationCap, disk: HardDrive, headphones: Headphones, heart: HeartPulse, love: Heart, history: History, home: Home, inbox: Inbox, key: KeyRound, landmark: Landmark, laptop: Laptop, layers: Layers, grid: LayoutGrid, leaf: Leaf, support: LifeBuoy, idea: Lightbulb, line: LineChart, link: Link2, list: List, lock: Lock, mail: Mail, map: MapIcon, pin: MapPin, chat: MessageSquare, mic: Mic, monitor: Monitor, more: MoreHorizontal, network: Network, package: Package, clip: Paperclip, pen: PenLine, phone: Phone, pie: PieChart, play: Play, plus: Plus, printer: Printer, receipt: Receipt, refresh: RefreshCw, rocket: Rocket, route: Route, scale: Scale, scan: ScanLine, search: Search, send: Send, server: Server, settings: Settings, shield: Shield, shieldalert: ShieldAlert, shieldcheck: ShieldCheck, bag: ShoppingBag, cart: ShoppingCart, sliders: SlidersHorizontal, mobile: Smartphone, spark: Sparkles, star: Star, steth: Stethoscope, store: Store, tag: Tag, target: Target, terminal: Terminal, temp: Thermometer, truck: Truck, undo: Undo2, user: User, usercheck: UserCheck, userplus: UserPlus, users: Users, video: Video, wallet: Wallet, wifi: Wifi, workflow: Workflow, wrench: Wrench, x: X, zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
export const Icon = ({ n }: { n: IconName }) => { const C = icons[n]; return <C aria-hidden="true" strokeWidth={1.8} />; };

/** A product logo, or its name when we have no logo file. */
export const Brand = ({ name }: { name: string }) => {
  const l = logos[name];
  return l ? <img src={`/assets/imgs/logos/${l[0]}.webp`} alt="" width={l[1]} height={l[2]} loading="lazy" /> : <b>{name}</b>;
};

export const Ic = ({ n, tone = "sand" }: { n: IconName; tone?: Tone }) => <i className={`sh-ic is-${tone}`}><Icon n={n} /></i>;
export const Two = ({ a, b }: { a: string; b: string }) => <span className="sh-two"><b>{a}</b><small>{b}</small></span>;

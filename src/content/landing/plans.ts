import type { SceneName } from "../scenes";
import { clips, media } from "@/content/media";
import type { ShowLayout } from "@/components/landing/showcase";
import type { Backdrop, HeroSpec } from "./types";

/** Which section layouts a page uses, so that no two neighbours look alike. */
export interface Plan {
  show: ShowLayout;
  shift?: "slider" | "flip" | "rows";
  /** Behind the "With us" side of the slider. */
  calm?: SceneName;
  steps: "strips" | "track" | "photo";
  /** Step photos, where nothing sits on top. */
  photos: Backdrop[];
  /** Three photos for the collage. */
  pics: Backdrop[];
  flip?: boolean;
  /** Photos for boxes at the top of the page that only hold a sentence, by position. */
  boxes: Record<number, Backdrop>;
}

/** Puts the photos into the boxes. */
export const withPhotos = (hero: HeroSpec, boxes: Record<number, Backdrop>): HeroSpec => ({ ...hero, cards: hero.cards.map((c, i) => (boxes[i] ? { ...c, photo: boxes[i] } : c)) });

const p = {
  advisor: { src: media.advisor.src, focus: "22% 30%" }, boardroom: { src: clips.boardroom.src, focus: "50% 40%" }, briefing: { src: media.briefing.src, focus: "42% 40%" },
  callcentre: { src: media.callcentre.src, focus: "70% 30%" }, classroom: { src: clips.classroom.src, focus: "50% 30%" }, clinic: { src: clips.clinic.src, focus: "32% 30%" }, code: { src: clips.code.src, focus: "55% 40%" }, coffee: { src: media.coffee.src, focus: "56% 24%" },
  clouds: { src: clips.clouds.src, focus: "50% 40%" }, toronto: { src: media.toronto.src, focus: "60% 60%" },
  columns: { src: media.columns.src, focus: "70% 60%" }, datacentre: { src: media.datacentre.src, focus: "70% 50%" }, dawn: { src: media.dawn.src, focus: "50% 70%" }, developer: { src: media.developer.src, focus: "62% 30%" }, dusk: { src: media.dusk.src, focus: "50% 50%" }, education: { src: media.education.src, focus: "20% 40%" },
  factory: { src: media.factory.src, focus: "40% 34%" }, finance: { src: media.finance.src, focus: "40% 46%" }, gulf: { src: media.gulfLead.src, focus: "60% 24%" }, healthcare: { src: media.healthcare.src, focus: "64% 42%" }, team: { src: media.hero.src, focus: "72% 60%" }, logistics: { src: media.logistics.src, focus: "34% 30%" },
  meeting: { src: media.meeting.src, focus: "82% 40%" }, overlook: { src: media.overlook.src, focus: "70% 40%" }, pair: { src: media.pair.src, focus: "58% 46%" }, paperwork: { src: media.paperwork.src, focus: "64% 36%" }, payment: { src: media.payment.src, focus: "40% 55%" }, planning: { src: media.planning.src, focus: "80% 50%" },
  retail: { src: media.retail.src, focus: "50% 22%" }, robots: { src: clips.robots.src, focus: "40% 40%" }, room: { src: clips.serverRoom.src, focus: "44% 30%" }, server: { src: media.server.src, focus: "76% 30%" }, soc: { src: media.soc.src, focus: "66% 24%" }, summit: { src: media.summit.src, focus: "52% 46%" },
  support: { src: media.support.src, focus: "46% 36%" }, thinker: { src: media.thinker.src, focus: "42% 20%" }, tower: { src: media.tower.src, focus: "60% 50%" }, warehouse: { src: clips.warehouse.src, focus: "54% 30%" }, workshop: { src: media.workshop.src, focus: "78% 50%" }, riyadh: { src: media.riyadhNight.src, focus: "50% 50%" },
} satisfies Record<string, Backdrop>;

export const servicePlans: Record<string, Plan> = {
  "ai-automation": { boxes: { 2: p.paperwork }, show: "scrolly", shift: "flip", steps: "track", photos: [p.support, p.pair, p.logistics, p.paperwork, p.workshop], pics: [p.thinker, p.pair, p.support] },
  "integration-and-professional-services": { boxes: { 3: p.support }, show: "rail", shift: "slider", calm: "alps", steps: "strips", photos: [p.pair, p.datacentre, p.workshop, p.code, p.support], pics: [p.workshop, p.datacentre, p.pair], flip: true },
  development: { boxes: { 0: p.pair }, show: "mosaic", shift: "slider", calm: "meadow", steps: "photo", photos: [p.team, p.code, p.workshop], pics: [p.developer, p.code, p.workshop] },
  "cloud-infrastructure": { boxes: { 1: p.room }, show: "explorer", shift: "slider", calm: "haze", steps: "track", photos: [p.dawn, p.datacentre, p.room], pics: [p.room, p.datacentre, p.team], flip: true },
  cybersecurity: { boxes: { 3: p.datacentre }, show: "mirror", shift: "slider", calm: "dusk", steps: "photo", photos: [p.soc, p.datacentre, p.server], pics: [p.server, p.soc, p.datacentre] },
  consultation: { boxes: { 1: p.briefing }, show: "explorer", shift: "rows", steps: "strips", photos: [p.planning, p.briefing, p.meeting, p.overlook, p.summit], pics: [p.planning, p.briefing, p.tower], flip: true },
  "fractional-cto": { boxes: { 1: p.meeting }, show: "rail", shift: "flip", steps: "track", photos: [p.team, p.meeting, p.developer], pics: [p.advisor, p.meeting, p.team] },
  "fractional-cfo": { boxes: { 3: p.meeting }, show: "mosaic", shift: "rows", steps: "strips", photos: [p.tower, p.paperwork, p.meeting, p.overlook, p.finance], pics: [p.paperwork, p.overlook, p.meeting], flip: true },
  "business-transformation": { boxes: { 3: p.workshop }, show: "scrolly", shift: "flip", steps: "strips", photos: [p.briefing, p.workshop, p.datacentre, p.coffee, p.summit], pics: [p.coffee, p.planning, p.briefing] },
  "business-process-outsourcing": { boxes: { 2: p.support }, show: "mirror", shift: "flip", steps: "photo", photos: [p.support, p.callcentre, p.paperwork], pics: [p.callcentre, p.paperwork, p.support], flip: true },
};

export const solutionPlans: Record<string, Plan> = {
  "ai-automation": { boxes: { 1: p.paperwork }, show: "explorer", shift: "slider", calm: "grass", steps: "photo", photos: [p.support, p.pair, p.logistics], pics: [p.thinker, p.pair, p.support] },
  "digital-engineering-cloud": { boxes: { 2: p.developer }, show: "mosaic", shift: "slider", calm: "dune", steps: "photo", photos: [p.team, p.room, p.code], pics: [p.developer, p.code, p.team] },
  "cybersecurity-resilience": { boxes: { 3: p.datacentre }, show: "rail", shift: "flip", steps: "photo", photos: [p.server, p.soc, p.datacentre], pics: [p.server, p.soc, p.room] },
  "advisory-managed-services": { boxes: { 3: p.meeting }, show: "scrolly", shift: "flip", steps: "photo", photos: [p.advisor, p.paperwork, p.briefing, p.planning, p.callcentre, p.meeting], pics: [p.overlook, p.meeting, p.briefing] },
};

export const industryPlans: Record<string, Plan> = {
  finance: { boxes: { 1: p.payment }, show: "mosaic", steps: "strips", photos: [p.payment, p.finance, p.support, p.tower], pics: [p.payment, p.finance, p.meeting] },
  retail: { boxes: { 2: p.warehouse }, show: "rail", steps: "strips", photos: [p.retail, p.warehouse, p.payment, p.logistics], pics: [p.retail, p.logistics, p.payment] },
  manufacturing: { boxes: { 2: p.factory }, show: "explorer", steps: "track", photos: [p.robots, p.factory, p.warehouse], pics: [p.factory, p.robots, p.warehouse] },
  government: { boxes: { 1: p.server, 2: p.payment }, show: "mirror", steps: "strips", photos: [p.columns, p.support, p.paperwork, p.pair], pics: [p.columns, p.server, p.support] },
  healthcare: { boxes: { 1: p.clinic }, show: "scrolly", steps: "strips", photos: [p.healthcare, p.clinic, p.datacentre, p.support], pics: [p.healthcare, p.clinic, p.server] },
  education: { boxes: { 1: p.education }, show: "rail", steps: "track", photos: [p.education, p.classroom, p.workshop], pics: [p.education, p.classroom, p.coffee] },
};

/** The same for pages without a plan. */
export const companyBoxes = {
  about: { 1: { src: media.calgary.src, focus: "60% 46%" }, 2: p.advisor },
  leadership: { 1: p.advisor },
  credentials: { 2: p.datacentre },
  careers: { 0: p.code, 2: p.pair },
  work: { 2: p.support },
  region: { 1: p.datacentre },
  notFound: { 0: p.briefing, 2: p.code },
} satisfies Record<string, Record<number, Backdrop>>;

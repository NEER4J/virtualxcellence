import { clips, media } from "@/content/media";
import type { ShowLayout } from "@/components/landing/showcase";
import type { Backdrop } from "./types";

/** Which section layouts a page uses, so that no two neighbours look alike. */
export interface Plan {
  show: ShowLayout;
  shift?: "slider" | "flip" | "rows";
  steps: "strips" | "track" | "photo";
  /** Behind the feature section's panels. No faces here: a panel would cover them. */
  stage: Backdrop[];
  /** Step photos, where nothing sits on top. */
  photos: Backdrop[];
  /** Three photos for the collage. */
  pics: Backdrop[];
  note: string;
  flip?: boolean;
}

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
  "ai-automation": { show: "scrolly", shift: "flip", steps: "track", stage: [p.dusk, p.tower, p.dawn, p.code, p.toronto], photos: [p.support, p.pair, p.logistics, p.paperwork, p.workshop], pics: [p.thinker, p.pair, p.support], note: "A simple rule sometimes beats a model. We'll say so." },
  "integration-and-professional-services": { show: "rail", shift: "slider", steps: "strips", stage: [p.datacentre, p.dusk, p.code], photos: [p.pair, p.datacentre, p.workshop, p.code, p.support], pics: [p.workshop, p.datacentre, p.pair], note: "Every connection comes with alerts and a guide.", flip: true },
  development: { show: "mosaic", shift: "slider", steps: "photo", stage: [p.team, p.code], photos: [p.team, p.code, p.workshop], pics: [p.developer, p.code, p.workshop], note: "Your repository, from the first week." },
  "cloud-infrastructure": { show: "explorer", shift: "slider", steps: "track", stage: [p.dawn], photos: [p.dawn, p.datacentre, p.room], pics: [p.room, p.datacentre, p.team], note: "Every move has a tested way back.", flip: true },
  cybersecurity: { show: "mirror", shift: "slider", steps: "photo", stage: [p.soc, p.datacentre], photos: [p.soc, p.datacentre, p.server], pics: [p.server, p.soc, p.datacentre], note: "Everyone knows what happens at 3 a.m." },
  consultation: { show: "explorer", shift: "rows", steps: "strips", stage: [p.tower], photos: [p.planning, p.briefing, p.meeting, p.overlook, p.summit], pics: [p.planning, p.briefing, p.tower], note: "Take the plan to any supplier you like.", flip: true },
  "fractional-cto": { show: "rail", shift: "flip", steps: "track", stage: [p.dusk, p.toronto], photos: [p.team, p.meeting, p.developer], pics: [p.advisor, p.meeting, p.team], note: "You choose the person." },
  "fractional-cfo": { show: "mosaic", shift: "rows", steps: "strips", stage: [p.tower, p.dusk], photos: [p.tower, p.paperwork, p.meeting, p.overlook, p.finance], pics: [p.paperwork, p.overlook, p.meeting], note: "The first 90 days, agreed in writing.", flip: true },
  "business-transformation": { show: "scrolly", shift: "flip", steps: "strips", stage: [p.dawn, p.datacentre, p.columns, p.toronto, p.tower], photos: [p.briefing, p.workshop, p.datacentre, p.coffee, p.summit], pics: [p.coffee, p.planning, p.briefing], note: "Training is planned with the technology, not after it." },
  "business-process-outsourcing": { show: "mirror", shift: "flip", steps: "photo", stage: [p.toronto, p.dusk], photos: [p.support, p.callcentre, p.paperwork], pics: [p.callcentre, p.paperwork, p.support], note: "Taking the work back stays possible.", flip: true },
};

export const solutionPlans: Record<string, Plan> = {
  "ai-automation": { show: "explorer", shift: "slider", steps: "photo", stage: [p.dusk], photos: [p.support, p.pair, p.logistics], pics: [p.thinker, p.pair, p.support], note: "" },
  "digital-engineering-cloud": { show: "mosaic", shift: "slider", steps: "photo", stage: [p.team, p.code], photos: [p.team, p.room, p.code], pics: [p.developer, p.code, p.team], note: "" },
  "cybersecurity-resilience": { show: "rail", shift: "flip", steps: "photo", stage: [p.datacentre, p.dusk], photos: [p.server, p.soc, p.datacentre], pics: [p.server, p.soc, p.room], note: "" },
  "advisory-managed-services": { show: "scrolly", shift: "flip", steps: "photo", stage: [p.tower, p.dusk, p.dawn, p.datacentre, p.toronto, p.columns], photos: [p.advisor, p.paperwork, p.briefing, p.planning, p.callcentre, p.meeting], pics: [p.overlook, p.meeting, p.briefing], note: "" },
};

export const industryPlans: Record<string, Plan> = {
  finance: { show: "mosaic", steps: "strips", stage: [p.payment, p.finance], photos: [p.payment, p.finance, p.support, p.tower], pics: [p.payment, p.finance, p.meeting], note: "" },
  retail: { show: "rail", steps: "strips", stage: [p.payment, p.dusk], photos: [p.retail, p.warehouse, p.payment, p.logistics], pics: [p.retail, p.logistics, p.payment], note: "" },
  manufacturing: { show: "explorer", steps: "track", stage: [p.robots], photos: [p.robots, p.factory, p.warehouse], pics: [p.factory, p.robots, p.warehouse], note: "" },
  government: { show: "mirror", steps: "strips", stage: [p.columns, p.datacentre], photos: [p.columns, p.support, p.paperwork, p.pair], pics: [p.columns, p.server, p.support], note: "" },
  healthcare: { show: "scrolly", steps: "strips", stage: [p.clouds, p.datacentre, p.dawn, p.toronto, p.tower], photos: [p.healthcare, p.clinic, p.datacentre, p.support], pics: [p.healthcare, p.clinic, p.server], note: "" },
  education: { show: "rail", steps: "track", stage: [p.clouds, p.toronto], photos: [p.education, p.classroom, p.workshop], pics: [p.education, p.classroom, p.coffee], note: "" },
};

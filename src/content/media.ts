import type { Locale } from "@/i18n/config";

/**
 * Every photo and video on the main site. To replace one, change its path here
 * or overwrite the file in public/assets/imgs/site. Stock ids are kept for licence records.
 */
const img = (name: string) => `/assets/imgs/site/${name}.webp`;

export const media = {
  hero: { src: img("hero-team"), stock: "AdobeStock_429669711" },
  developer: { src: img("hero"), stock: "AdobeStock_392743976" },
  dusk: { src: img("dusk"), stock: "AdobeStock_594787405" },
  server: { src: img("server"), stock: "AdobeStock_1194950774" },
  riyadh: { src: img("riyadh"), stock: "AdobeStock_759315335" },
  tower: { src: img("tower"), stock: "AdobeStock_1202070242" },
  meeting: { src: img("meeting"), stock: "AdobeStock_1600589167" },
  window: { src: img("window"), stock: "AdobeStock_481929560" },
  thinker: { src: img("thinker"), stock: "AdobeStock_462389658" },
  lead: { src: img("lead-poster"), stock: "Man_Looking.mp4" },
  thinkerHeader: { src: img("thinker-header"), stock: "AdobeStock_462389658" },
  retail: { src: img("retail"), stock: "AdobeStock_279763295" },
  logistics: { src: img("logistics"), stock: "AdobeStock_573632748" },
  /** Mirrored, so the person sits to the right of the page title. */
  logisticsHeader: { src: img("logistics-header"), stock: "AdobeStock_573632748" },
  finance: { src: img("finance"), stock: "AdobeStock_440423403" },
  advisor: { src: img("advisor"), stock: "AdobeStock_314755092" },
  briefing: { src: img("briefing"), stock: "AdobeStock_303642323" },
  coffee: { src: img("coffee"), stock: "AdobeStock_260570211" },
  columns: { src: img("columns"), stock: "AdobeStock_290607746" },
  datacentre: { src: img("datacentre"), stock: "AdobeStock_286399132" },
  education: { src: img("education"), stock: "AdobeStock_275251598" },
  factory: { src: img("factory"), stock: "AdobeStock_582027890" },
  healthcare: { src: img("healthcare"), stock: "AdobeStock_321233603" },
  pair: { src: img("pair"), stock: "AdobeStock_244468497" },
  paperwork: { src: img("paperwork"), stock: "AdobeStock_946013951" },
  planning: { src: img("planning"), stock: "AdobeStock_555300648" },
  support: { src: img("support"), stock: "AdobeStock_336131569" },
  toronto: { src: img("toronto"), stock: "AdobeStock_537571765" },
  workshop: { src: img("workshop"), stock: "AdobeStock_652358166" },
  soc: { src: img("soc"), stock: "AdobeStock_1901396904" },
  dawn: { src: img("dawn"), stock: "AdobeStock_467841655" },
  bridge: { src: img("bridge-wide"), stock: "AdobeStock_528169628" },
  summit: { src: img("summit"), stock: "AdobeStock_278619382" },
  callcentre: { src: img("callcentre-r"), stock: "AdobeStock_197151796" },
  delhi: { src: img("delhi"), stock: "AdobeStock_362283707" },
  delhiDawn: { src: img("delhi-dawn"), stock: "AdobeStock_381084841" },
  mississauga: { src: img("mississauga"), stock: "AdobeStock_296541252" },
  calgary: { src: img("calgary"), stock: "AdobeStock_377584362" },
  newYork: { src: img("new-york"), stock: "AdobeStock_205102938" },
  ontarioLake: { src: img("ontario-lake"), stock: "AdobeStock_301215439" },
  riyadhNight: { src: img("riyadh-night"), stock: "AdobeStock_614277482" },
  gulfLead: { src: img("gulf-lead"), stock: "AdobeStock_536785123" },
  overlook: { src: img("overlook-r"), stock: "AdobeStock_220692551" },
  payment: { src: img("payment"), stock: "AdobeStock_733465413" },
  advisorHeader: { src: img("advisor-r"), stock: "AdobeStock_314755092" },
  // Videos that came with the original website template. Each video exists as <name>-1280.mp4 and <name>-720.mp4.
  teamVideo: { src: "/videos/business-people", poster: img("team-poster") },
  leadVideo: { src: "/videos/man-looking", poster: img("lead-poster") },
};

const clip = (name: string, stock: string) => ({ video: `/videos/${name}`, src: img(`${name}-poster`), stock });

/** A view of each office's city. These are the places, not our buildings. */
export const officePhotos: Record<string, { src: string; focus: string }> = {
  mississauga: { src: media.mississauga.src, focus: "50% 40%" },
  calgary: { src: media.calgary.src, focus: "60% 46%" },
  "ahmic-harbour": { src: media.ontarioLake.src, focus: "50% 52%" },
  delhi: { src: media.delhiDawn.src, focus: "52% 60%" },
  riyadh: { src: media.riyadhNight.src, focus: "20% 40%" },
};

/** The city shown where a page talks about our offices: the one nearest to the reader. */
export const homeCity: Record<Locale, { src: string; focus: string }> = {
  en: { src: media.toronto.src, focus: "50% 76%" },
  in: { src: media.delhi.src, focus: "60% 62%" },
  ar: { src: media.riyadh.src, focus: "60% 42%" },
};

/** Silent background clips. `src` is the still shown before and instead of the video. */
export const clips = {
  serverRoom: clip("server-room", "AdobeStock_426611563"),
  robots: clip("robots", "AdobeStock_489712712"),
  warehouse: clip("warehouse", "AdobeStock_1096077764"),
  code: clip("code", "AdobeStock_567164293"),
  clinic: clip("clinic", "AdobeStock_464370592"),
  classroom: clip("classroom", "AdobeStock_453846945"),
  boardroom: clip("boardroom", "AdobeStock_492388600"),
  clouds: clip("clouds", "AdobeStock_221881890"),
};

/** Home-page panel photo for each solution. */
export const solutionPhotos: Record<string, string> = {
  "ai-automation": media.thinker.src,
  "digital-engineering-cloud": media.developer.src,
  "cybersecurity-resilience": media.server.src,
  "advisory-managed-services": media.meeting.src,
};

export interface Photo { src: string; focus?: string }

/** Wide headers of the solution pages. */
export const solutionHeaders: Record<string, Photo> = {
  "ai-automation": { src: media.thinkerHeader.src, focus: "50% 18%" },
  "digital-engineering-cloud": { src: media.hero.src, focus: "50% 45%" },
  "cybersecurity-resilience": { src: media.server.src, focus: "50% 24%" },
  "advisory-managed-services": { src: media.meeting.src, focus: "50% 42%" },
};

/** `main` heads the page and its link cards, `second` appears further down. */
export const servicePhotos: Record<string, { main: Photo; second: Photo; third: Photo }> = {
  "ai-automation": { main: { src: media.thinker.src, focus: "42% 20%" }, second: { src: media.support.src, focus: "38% 40%" }, third: { src: media.pair.src, focus: "56% 50%" } },
  "integration-and-professional-services": { main: { src: media.pair.src, focus: "58% 50%" }, second: { src: media.datacentre.src, focus: "70% 50%" }, third: { src: media.workshop.src, focus: "80% 50%" } },
  development: { main: { src: media.developer.src, focus: "62% 30%" }, second: { src: media.hero.src, focus: "72% 60%" }, third: { src: media.workshop.src, focus: "20% 60%" } },
  "cloud-infrastructure": { main: { src: media.datacentre.src, focus: "72% 50%" }, second: { src: media.server.src, focus: "78% 30%" }, third: { src: media.developer.src, focus: "62% 30%" } },
  cybersecurity: { main: { src: media.server.src, focus: "76% 30%" }, second: { src: media.datacentre.src, focus: "72% 50%" }, third: { src: media.hero.src, focus: "60% 60%" } },
  consultation: { main: { src: media.planning.src, focus: "82% 50%" }, second: { src: media.tower.src }, third: { src: media.briefing.src, focus: "42% 40%" } },
  "fractional-cto": { main: { src: media.advisor.src, focus: "22% 30%" }, second: { src: media.hero.src, focus: "72% 60%" }, third: { src: media.meeting.src, focus: "82% 40%" } },
  "fractional-cfo": { main: { src: media.paperwork.src, focus: "66% 40%" }, second: { src: media.tower.src }, third: { src: media.meeting.src, focus: "82% 40%" } },
  "business-transformation": { main: { src: media.briefing.src, focus: "42% 40%" }, second: { src: media.planning.src, focus: "82% 50%" }, third: { src: media.workshop.src, focus: "80% 50%" } },
  "business-process-outsourcing": { main: { src: media.support.src, focus: "44% 40%" }, second: { src: media.paperwork.src, focus: "66% 40%" }, third: { src: media.pair.src, focus: "56% 50%" } },
};

export const industryPhotos: Record<string, { main: Photo; second: Photo }> = {
  finance: { main: { src: media.finance.src, focus: "50% 40%" }, second: { src: media.paperwork.src, focus: "66% 40%" } },
  retail: { main: { src: media.retail.src, focus: "50% 24%" }, second: { src: media.logistics.src, focus: "34% 30%" } },
  manufacturing: { main: { src: media.factory.src, focus: "50% 34%" }, second: { src: media.logistics.src, focus: "34% 30%" } },
  government: { main: { src: media.columns.src, focus: "50% 60%" }, second: { src: media.support.src, focus: "38% 40%" } },
  healthcare: { main: { src: media.healthcare.src, focus: "50% 42%" }, second: { src: media.datacentre.src, focus: "72% 50%" } },
  education: { main: { src: media.education.src, focus: "50% 40%" }, second: { src: media.workshop.src, focus: "80% 50%" } },
};

export const workPhotos: Record<string, string> = {
  "retail-demand-forecasting": media.retail.src,
  "logistics-conversational-ai": media.logistics.src,
  "finance-omnichannel": media.finance.src,
};

export const insightPhotos: Record<string, Photo> = {
  "before-you-start-an-ai-pilot": { src: media.planning.src, focus: "76% 50%" },
  "how-retrieval-augmented-generation-fails": { src: media.developer.src, focus: "60% 30%" },
  "saudi-data-questions-for-suppliers": { src: media.riyadh.src, focus: "50% 40%" },
};
/** Used when a new article has no photo yet. */
export const defaultInsightPhoto: Photo = { src: media.tower.src };

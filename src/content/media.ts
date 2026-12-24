/**
 * Every photo and video on the main site. To replace one, change its path here
 * or overwrite the file in public/assets/imgs/site. Stock ids are kept for licence records.
 */
const img = (name: string) => `/assets/imgs/site/${name}.webp`;

export const media = {
  heroPerson: { src: img("hero-person"), stock: "AdobeStock_907452491" },
  sky: { src: img("sky"), stock: "AdobeStock_389491629" },
  skyAlt: { src: img("sky-2"), stock: "AdobeStock_389491629" },
  server: { src: img("server"), stock: "AdobeStock_1194950774" },
  riyadh: { src: img("riyadh"), stock: "AdobeStock_759315335" },
  tower: { src: img("tower"), stock: "AdobeStock_1202070242" },
  meeting: { src: img("meeting"), stock: "AdobeStock_1600589167" },
  window: { src: img("window"), stock: "AdobeStock_481929560" },
  thinker: { src: img("thinker"), stock: "AdobeStock_462389658" },
  lead: { src: img("lead-poster"), stock: "Man_Looking.mp4" },
  retail: { src: img("retail"), stock: "AdobeStock_279763295" },
  logistics: { src: img("logistics"), stock: "AdobeStock_573632748" },
  finance: { src: img("finance"), stock: "AdobeStock_440423403" },
  // Videos that came with the original website template.
  teamVideo: { src: "/videos/Business_People.mp4", poster: img("team-poster") },
  leadVideo: { src: "/videos/Man_Looking.mp4", poster: img("lead-poster") },
};

/** Header photo and home-page panel for each solution. */
export const solutionPhotos: Record<string, string> = {
  "ai-automation": media.thinker.src,
  "digital-engineering-cloud": media.tower.src,
  "cybersecurity-resilience": media.server.src,
  "advisory-managed-services": media.meeting.src,
};

export const workPhotos: Record<string, string> = {
  "retail-demand-forecasting": media.retail.src,
  "logistics-conversational-ai": media.logistics.src,
  "finance-omnichannel": media.finance.src,
};

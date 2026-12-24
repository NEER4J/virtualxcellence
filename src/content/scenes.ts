/**
 * What sits behind a small mockup: a plain colour or a soft photo.
 * Photos are made by scripts/scenes.py and live in public/assets/imgs/scenes. `dark` picks white glass and light text.
 */
export const plains = {
  stone: "#ecebe7", sand: "#efe6d8", clay: "#ecd9cd", sage: "#d9e2d3", mist: "#dce4ea", lilac: "#e2dcec",
  ink: "#141415", pine: "radial-gradient(120% 90% at 85% 0%, #3d6a49, #17331f 58%, #112617)", dawn: "linear-gradient(160deg, #c9dbe8, #f3e7d3 72%, #f0d9bd)", ember: "linear-gradient(150deg, #f0d5c0, #dba98c 62%, #c98d70)",
} as const;
const darkOnes = ["ink", "pine", "racks", "city", "office", "room", "plant", "warehouse", "meadow", "dusk", "brush"];
const photos = ["hill", "haze", "meadow", "dune", "lavender", "alps", "white", "sky", "brush", "grass", "dusk", "office", "desk", "warehouse", "clinic", "class", "plant", "shop", "bank", "racks", "city", "hall", "room"] as const;

export type SceneName = keyof typeof plains | (typeof photos)[number];
export const isPlain = (s: SceneName): s is keyof typeof plains => s in plains;
export const isDark = (s: SceneName) => darkOnes.includes(s);
export const sceneSrc = (s: SceneName) => `/assets/imgs/scenes/${s}.webp`;

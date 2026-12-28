/** Small BM25 search with permission filtering. Runs entirely in the browser. */
export const roles = ["employee", "manager", "finance"] as const;
export type Role = (typeof roles)[number];

export interface Passage {
  id: string;
  source: string;
  section: string;
  roles: Role[];
  text: string;
}

/** The documents to search and questions to start with. The texts are in src/content/<version>/library.ts. */
export interface Library { examples: string[]; passages: Passage[] }

const STOP = new Set("a an and are as at be by can do does for from get got has have how i if in is it its me my need of on or our should the their there to up we what when where which who will with you your much many long".split(" "));

/** Written the way `plain` leaves them. */
const STOP_AR = new Set("في من الي علي عن مع هل ما ماذا متي اين كيف كم هو هي هم انا انت نحن هذا هذه ذلك تلك التي الذي الذين ان او ثم قد لا لم لن كان كانت يكون تكون كل اي بعد قبل عند لدي لي لك له لها يمكن يمكنني يجب اريد حتي اذا وهو وهي".split(" "));

const stem = (w: string) => {
  let s = w;
  if (s.length > 4 && s.endsWith("ies")) s = `${s.slice(0, -3)}y`;
  else if (s.length > 5 && s.endsWith("ing")) s = s.slice(0, -3);
  else if (s.length > 4 && s.endsWith("ed")) s = s.slice(0, -2);
  else if (s.length > 3 && s.endsWith("s") && !s.endsWith("ss")) s = s.slice(0, -1);
  return s.length > 4 && s.endsWith("e") ? s.slice(0, -1) : s;
};

/** Arabic is written with and without vowel marks, and with several forms of the same letter. This leaves one form. */
const plain = (text: string) =>
  text.replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660));

/** Drops "the", with the short word that can be attached to it, and the most common endings. */
const stemArabic = (w: string) => {
  const s = w.replace(/^(?:وال|بال|فال|كال|ال|لل)(?=.{2})/, "");
  return s.replace(/^(.{3,})(?:ات|ون|ين|يه|ه|ي)$/, "$1");
};

const arabic = /[\u0621-\u064A]/;

/** Each word follows the rules of its own script, so an Arabic question can contain an English name. */
export const tokenize = (text: string) =>
  plain(text.toLowerCase()).split(/[^a-z0-9\u0621-\u064A]+/).filter((w) => w && !STOP.has(w) && !STOP_AR.has(w)).map((w) => (arabic.test(w) ? stemArabic(w) : stem(w)));

export interface Hit { passage: Passage; score: number }

const K1 = 1.4;
const B = 0.7;
/** Below this relevance the search declines to answer. */
export const MIN_SCORE = 1.6;

export function search(passages: Passage[], query: string, role: Role): { hits: Hit[]; searched: number; hidden: number } {
  // Permissions are applied before scoring, so restricted text never enters the results.
  const allowed = passages.filter((p) => p.roles.includes(role));
  const terms = tokenize(query).filter((t, i, all) => all.indexOf(t) === i);
  const docs = allowed.map((p) => tokenize(`${p.source} ${p.section} ${p.text}`));
  const avg = docs.reduce((n, d) => n + d.length, 0) / docs.length;

  const hits = allowed
    .map((passage, i) => {
      const doc = docs[i];
      const score = terms.reduce((sum, t) => {
        const tf = doc.filter((w) => w === t).length;
        if (!tf) return sum;
        const df = docs.filter((d) => d.includes(t)).length;
        const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
        return sum + (idf * tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * doc.length) / avg));
      }, 0);
      return { passage, score };
    })
    .filter((h) => h.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return { hits, searched: allowed.length, hidden: passages.length - allowed.length };
}

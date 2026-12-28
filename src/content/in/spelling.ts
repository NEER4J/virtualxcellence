/**
 * The texts shared with the main English site are spelled the Canadian way. On an Indian page they stand next to ours,
 * so these word beginnings are written the Indian way there. Add a word when a shared text brings a new one.
 */
const words: Record<string, string> = {
  organiz: "organis", reorganiz: "reorganis", moderniz: "modernis", optimiz: "optimis", personaliz: "personalis", specializ: "specialis", prioritiz: "prioritis",
  summariz: "summaris", strategiz: "strategis", customiz: "customis", containeriz: "containeris", digitiz: "digitis", analyz: "analys",
  behavior: "behaviour", modeling: "modelling", enrollment: "enrolment", catalogs: "catalogues", "call center": "call centre", "data centers": "data centres",
};
/** An address is matched first and stays as it is: /insights/rewrite-vs-modernize-legacy-application. */
const pattern = new RegExp(`/\\S*|\\b(?:${Object.keys(words).join("|")})`, "gi");

const spell = (text: string) => text.replace(pattern, (x) => (x[0] === "/" ? x : x[0] + words[x.toLowerCase()].slice(1)));

/** The same texts, in the same shape, with Indian spelling. */
export const indianSpelling = <T>(value: T): T => {
  if (typeof value === "string") return spell(value) as T;
  if (Array.isArray(value)) return value.map((x) => indianSpelling(x)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, indianSpelling(v)])) as T;
  return value;
};

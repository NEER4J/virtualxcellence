// Checks the articles in content/insights against the rules in content/insights/README.md.
// Usage: node scripts/check-articles.mjs [en|ar] [slug ...]   (both languages when none is named)
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const langs = args.filter((x) => ["en", "ar"].includes(x));
const only = args.filter((x) => !langs.includes(x));
// Arabic says the same in fewer words, because articles and prepositions join the next word.
const rules = {
  en: { words: [850, 1900], first: 90, links: 2, questions: "Common questions" },
  ar: { words: [650, 1700], first: 90, links: 1, questions: "أسئلة شائعة" },
};
let total = 0, checked = 0;

const topics = ["ai", "integration", "software", "cloud", "security", "leadership", "industries", "rules"];
const pages = ["/solutions", "/industries", "/work", "/lab", "/about", "/contact", "/careers", "/insights", "/saudi-arabia-gcc", "/about/credentials", "/about/leadership", "/about/locations",
  ...["ai-automation", "digital-engineering-cloud", "cybersecurity-resilience", "advisory-managed-services"].map((x) => `/solutions/${x}`),
  ...["ai-automation", "integration-and-professional-services", "development", "cloud-infrastructure", "cybersecurity", "consultation", "fractional-cto", "fractional-cfo", "business-transformation", "business-process-outsourcing"].map((x) => `/services/${x}`),
  ...["finance", "retail", "manufacturing", "government", "healthcare", "education"].map((x) => `/industries/${x}`)];
const banned = /\b(leverag\w*|seamless\w*|robust\w*|unlock\w*|delv\w*|landscape|cutting-edge|game[- ]chang\w*|crucial\w*|holistic\w*|empower\w*|synerg\w*|state-of-the-art|in today's|it's important to note|it is important to note|worth noting|in conclusion|look no further|ever-evolving|in our experience|we've seen|our clients|we have helped|click here|read more)\b/gi;

const parse = (dir, file) => {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  const meta = {}; let key = "";
  for (const line of m[1].split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/), pair = line.match(/^([a-z]+):\s*(.*)$/);
    if (item) (meta[key] ||= []).push(item[1]);
    else if (pair) { key = pair[1]; if (pair[2]) meta[key] = pair[2].replace(/^"(.*)"$/, "$1"); }
  }
  return { meta, body: m[2].trim() };
};

for (const lang of langs.length ? langs : ["en", "ar"]) {
const rule = rules[lang], dir = path.join(process.cwd(), "content/insights", lang);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !/^(README|_)/.test(f));
const slugs = files.map((f) => f.slice(0, -3));
// Slugs still being written count as valid link targets when listed here, one per line.
const planned = process.env.PLANNED ? fs.readFileSync(process.env.PLANNED, "utf8").split("\n").map((l) => (l.match(/\/insights\/([\w-]+)/) || [])[1]).filter(Boolean) : [];
const seen = { title: {}, query: {}, description: {} };
let problems = 0;

for (const slug of slugs) {
  const out = [], a = parse(dir, `${slug}.md`);
  const say = (x) => out.push(x);
  if (!a) { console.log(`${lang}/${slug}\n  - no front matter`); problems++; continue; }
  const { meta, body } = a;
  for (const k of ["title", "description", "topic", "published", "query", "page", "takeaways", "related", "sources"]) if (!meta[k]) say(`missing ${k}`);
  if ((meta.title || "").length > 60) say(`title is ${meta.title.length} characters (60 at most)`);
  const d = (meta.description || "").length;
  if (d < 110 || d > 160) say(`description is ${d} characters (120 to 155)`);
  if (!topics.includes(meta.topic)) say(`unknown topic ${meta.topic}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.published || "")) say("published must be YYYY-MM-DD");
  if (!pages.includes(meta.page)) say(`unknown page ${meta.page}`);
  if (meta.advice && !["legal", "tax", "financial"].includes(meta.advice)) say(`unknown advice ${meta.advice}`);
  if (Array.isArray(meta.takeaways) && (meta.takeaways.length < 3 || meta.takeaways.length > 5)) say("3 to 5 takeaways");
  for (const k of Object.keys(seen)) { const v = String(meta[k] || "").toLowerCase(); if (seen[k][v]) say(`same ${k} as ${seen[k][v]}`); seen[k][v] = slug; }
  for (const r of meta.related || []) if (!slugs.concat(planned).includes(r)) say(`related article doesn't exist: ${r}`);
  for (const s of meta.sources || []) if (!/ \| https:\/\/\S+$/.test(s)) say(`source needs "Name | https://...": ${s}`);
  const text = body.replace(/\]\([^)]*\)/g, "]").replace(/[|#*`>\[\]-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < rule.words[0] || words > rule.words[1]) say(`${words} words (${rule.words.join(" to ")})`);
  if (/^# /m.test(body)) say("use ## for sections, never #");
  if ((body.match(/^## /gm) || []).length < 4) say("fewer than four ## sections");
  if (!/^\|.+\|\n\|[\s:|-]+\|/m.test(body)) say("no table");
  const head = new RegExp(`^## ${rule.questions}$`, "m");
  if (!head.test(body)) say(`no "## ${rule.questions}"`);
  else { const n = (body.split(head)[1].match(/^### .+/gm) || []).length; if (n < 2) say("common questions need at least two ### questions"); }
  if (/^#/.test(body)) say("start with a paragraph that answers the title");
  const first = body.split("\n\n")[0].split(/\s+/).length;
  if (first > rule.first) say(`opening paragraph is ${first} words (40 to 70)`);
  const links = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
  const inside = links.filter((l) => l.startsWith("/")), outside = links.filter((l) => /^https:/.test(l));
  for (const l of inside) { const p = l.split("#")[0], s = p.replace("/insights/", ""); if (!(pages.includes(p) || (p.startsWith("/insights/") && slugs.concat(planned).includes(s)))) say(`link goes nowhere: ${l}`); }
  for (const l of links) if (!/^(https:\/\/|\/|#|mailto:)/.test(l)) say(`odd link: ${l}`);
  if (!inside.some((l) => l.split("#")[0] === meta.page)) say(`no link to ${meta.page}`);
  if (new Set(inside.filter((l) => l.startsWith("/insights/"))).size < rule.links) say(`links to other articles: at least ${rule.links}`);
  if (outside.length < 2) say("fewer than two linked sources in the text");
  const bad = [...new Set((body + JSON.stringify(meta)).match(banned) || [])]; if (bad.length) say(`avoid: ${bad.join(", ")}`);
  if (/\u2014/.test(body + JSON.stringify(meta))) say("contains an em dash");
  if (lang === "ar" && /[٠-٩]/.test(body + JSON.stringify(meta))) say("use the digits 0 to 9");
  if (/!(?!\[)/.test(body.replace(/`[^`]*`/g, ""))) say("contains an exclamation mark");
  if (/\b(TODO|TBD|lorem|XXX)\b/i.test(body)) say("unfinished text");
  if (only.length && !only.includes(slug)) continue;
  if (out.length) { problems += out.length; console.log(`${lang}/${slug}\n${out.map((x) => `  - ${x}`).join("\n")}`); }
}
for (const s of only) if (langs.length && !slugs.includes(s)) { problems++; console.log(`${s}\n  - file not found`); }
total += problems; checked += only.length ? only.filter((x) => slugs.includes(x)).length : slugs.length;
}
if (!checked) { console.log("no such article"); total++; }
console.log(total ? `${total} problem(s)` : `${checked} article(s) fine`);
process.exit(total ? 1 : 0);

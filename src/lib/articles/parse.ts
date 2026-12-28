import { Marked } from "marked";

/** Turns one Markdown file from content/insights into what the pages need. Format: content/insights/README.md */
export interface Article {
  slug: string;
  title: string;
  description: string;
  topic: string;
  published: string;
  updated?: string;
  author?: string;
  /** The service, solution, industry or company page this article supports. */
  page: string;
  /** Photo name in public/assets/imgs/site, without .webp */
  image?: string;
  /** Set to en, in or ar when an article suits only that version. */
  only?: string;
  advice?: "legal" | "tax" | "financial";
  /** Who has to approve it first. An article with this line is finished but not shown on the live site. */
  hold?: string;
  takeaways: string[];
  related: string[];
  sources: { name: string; url: string }[];
  html: string;
  headings: { id: string; label: string }[];
  faq: { question: string; answer: string; html: string }[];
  words: number;
  minutes: number;
}

const QUESTIONS = /^## (?:Common questions|أسئلة شائعة)\s*$/m;
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
export const anchor = (s: string) => plain(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9\u0621-\u064a]+/g, "-").replace(/^-|-$/g, "") || "section";

const frontMatter = (raw: string) => {
  const meta: Record<string, string | string[]> = {};
  let key = "";
  for (const line of raw.split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/), pair = line.match(/^([a-z]+):\s*(.*)$/);
    const clean = (v: string) => v.trim().replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
    if (item && key) meta[key] = [...((meta[key] as string[]) || []), clean(item[1])];
    else if (pair) { key = pair[1]; if (pair[2]) meta[key] = clean(pair[2]); }
  }
  return meta;
};

const renderer = () => {
  const used = new Set<string>();
  const headings: Article["headings"] = [];
  const md = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }) {
        let id = anchor(text);
        while (used.has(id)) id += "-2";
        used.add(id);
        if (depth === 2) headings.push({ id, label: plain(text) });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const outside = /^https?:/.test(href);
        return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ""}${outside ? ' target="_blank" rel="noopener"' : ""}>${this.parser.parseInline(tokens)}</a>`;
      },
      // Each cell repeats its column name, so rows can stack on phones.
      table({ header, rows }) {
        const names = header.map((h) => plain(h.text));
        const head = header.map((h) => `<th scope="col">${this.parser.parseInline(h.tokens)}</th>`).join("");
        const body = rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td data-label="${escape(names[i])}">${this.parser.parseInline(c.tokens)}</td>` : `<th scope="row">${this.parser.parseInline(c.tokens)}</th>`)).join("")}</tr>`).join("");
        return `<div class="vx-table" role="region" aria-label="${escape(names.filter(Boolean).join(", ") || "Table")}" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });
  return { md, headings };
};

export const parseArticle = (slug: string, raw: string): Article => {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`content/insights/${slug}.md has no front matter`);
  const meta = frontMatter(m[1]);
  const text = (k: string) => (typeof meta[k] === "string" ? (meta[k] as string) : undefined);
  const list = (k: string) => (Array.isArray(meta[k]) ? (meta[k] as string[]) : []);
  const [body, questions = ""] = m[2].split(QUESTIONS);
  const { md, headings } = renderer();
  const html = md.parse(body, { async: false });
  const faq = questions.split(/^### /m).slice(1).map((q) => {
    const [question, ...rest] = q.split("\n");
    const answer = rest.join("\n").trim();
    return { question: question.trim(), answer: plain(answer), html: md.parse(answer, { async: false }) };
  });
  const words = plain(m[2].replace(/[|#>-]/g, " ")).split(" ").length;
  return {
    slug,
    title: text("title") || slug,
    description: text("description") || "",
    topic: text("topic") || "ai",
    published: text("published") || "2026-01-01",
    updated: text("updated"),
    author: text("author"),
    page: text("page") || "/insights",
    image: text("image"),
    only: text("only"),
    advice: text("advice") as Article["advice"],
    hold: text("hold"),
    takeaways: list("takeaways"),
    related: list("related"),
    sources: list("sources").map((s) => { const i = s.lastIndexOf(" | "); return { name: s.slice(0, i), url: s.slice(i + 3) }; }),
    html,
    headings,
    faq,
    words,
    minutes: Math.max(2, Math.round(words / 220)),
  };
};

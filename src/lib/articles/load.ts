import fs from "node:fs";
import path from "node:path";
import { parseArticle, type Article } from "./parse";

const dir = path.join(process.cwd(), "content/insights");
let kept: Article[] | null = null;

/** Every article file, parsed. Kept in memory in production; read afresh while writing in development. */
export const loadArticles = (): Article[] => {
  if (kept && process.env.NODE_ENV === "production") return kept;
  kept = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !/^(README|_)/.test(f)).map((f) => parseArticle(f.slice(0, -3), fs.readFileSync(path.join(dir, f), "utf8")));
  return kept;
};

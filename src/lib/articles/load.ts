import fs from "node:fs";
import path from "node:path";
import { parseArticle, type Article } from "./parse";

type Language = "en" | "ar";
const kept: Partial<Record<Language, Article[]>> = {};

/** Every article file of a language, parsed. Kept in memory in production; read afresh while writing in development. */
export const loadArticles = (language: Language): Article[] => {
  const done = kept[language];
  if (done && process.env.NODE_ENV === "production") return done;
  const dir = path.join(process.cwd(), "content/insights", language);
  return (kept[language] = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !/^(README|_)/.test(f)).map((f) => parseArticle(f.slice(0, -3), fs.readFileSync(path.join(dir, f), "utf8"))));
};

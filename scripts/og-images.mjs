// Makes the 1200x630 pictures shown when a page is shared (LinkedIn, WhatsApp, Slack, search).
// 1. Start the site (npm run build && npm start)   2. node scripts/og-images.mjs [http://localhost:3000]
// Needs Playwright: npm i --no-save playwright. Existing pictures are kept; delete one to redo it, or pass --all.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv.slice(2).find((a) => a.startsWith("http")) || "http://localhost:3000";
const redo = process.argv.includes("--all");
const out = path.join(process.cwd(), "public/assets/og");
fs.mkdirSync(out, { recursive: true });

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/").filter((p) => !/\/careers\/./.test(p));
// "/" is home, "/ar" is ar-home, "/ar/about" is ar-about.
const keyOf = (p) => (p === "/" ? "home" : /^\/(ar|in)$/.test(p) ? `${p.slice(1)}-home` : p.slice(1).replace(/\//g, "-"));
const todo = paths.filter((p) => redo || !fs.existsSync(path.join(out, `${keyOf(p)}.jpg`)));

const browser = await chromium.launch();
await Promise.all([1, 2, 3, 4].map(async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.route(/googletagmanager|_vercel|\.mp4/, (r) => r.abort());
  while (todo.length) {
    const p = todo.shift();
    await page.goto(base + p);
    await page.evaluate(async () => {
      const h1 = document.querySelector("main h1");
      const rtl = Boolean(h1.closest("[dir=rtl]"));
      const photo = document.querySelector("main .ld-back img, main .ld-back video, .lp-hero__photo, main .ld-chapter img, main article img, main img");
      const src = photo?.poster || photo?.currentSrc || photo?.src || "/assets/imgs/site/sized/dusk-1080.webp";
      const focus = photo ? getComputedStyle(photo).objectPosition : "50% 50%";
      // Text sits on the reading side, so Arabic mirrors a photo unless it shows writing or a known skyline.
      const flip = photo ? new DOMMatrix(getComputedStyle(photo).transform).a < 0 : false;
      const title = h1.textContent.replace(/\s+/g, " ").trim();
      const label = [...document.querySelectorAll("main .vx-trail a")].slice(1).map((a) => a.textContent).filter((t) => t !== title).pop() || "";
      const big = title.length < 38 ? 78 : title.length < 60 ? 66 : 56;
      // Added beside <body>, so the page can't redraw over it.
      const card = document.createElement("div");
      document.documentElement.append(card);
      card.innerHTML = `<div id="og" dir="${rtl ? "rtl" : "ltr"}" style="position:fixed;inset:0;z-index:99999;overflow:hidden;background:#101011;color:#fff;font-family:${rtl ? getComputedStyle(h1).fontFamily.replace(/"/g, "'") : "'Google Sans Flex Variable',system-ui,sans-serif"}">
        <img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${focus};${flip ? "transform:scaleX(-1)" : ""}">
        <div style="position:absolute;inset:0;background:linear-gradient(${rtl ? 270 : 90}deg,rgba(12,13,14,.93) 0%,rgba(12,13,14,.78) 52%,rgba(12,13,14,.18) 100%)"></div>
        <div style="position:absolute;inset:60px 64px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:18px"><img src="/assets/imgs/logo/VX-Logo.png" style="width:auto;height:54px;filter:brightness(0) invert(1)">${label ? `<span style="padding:9px 20px;border-radius:99px;background:rgba(255,255,255,.18);font-size:23px;line-height:1.3">${label}</span>` : ""}</div>
          <div style="max-width:880px;font-size:${big}px;line-height:${rtl ? 1.35 : 1.12};letter-spacing:${rtl ? 0 : "-.028em"};text-wrap:balance"></div>
          <div style="display:flex;align-items:center;gap:16px;font-size:25px;line-height:1.2"><i style="width:44px;height:5px;border-radius:9px;background:#db1f2b"></i>virtualxcellence.com</div>
        </div></div>`;
      document.querySelector("#og > div:last-child > div:nth-child(2)").textContent = title;
      await Promise.all([...card.querySelectorAll("img")].map((i) => i.decode().catch(() => 0)));
      await document.fonts.ready;
    });
    await page.screenshot({ path: path.join(out, `${keyOf(p)}.jpg`), type: "jpeg", quality: 78 });
  }
}));
await browser.close();

const keys = fs.readdirSync(out).filter((f) => f.endsWith(".jpg")).map((f) => f.slice(0, -4)).sort();
fs.writeFileSync("src/content/og-images.ts", `/** Written by scripts/og-images.mjs: pages that have their own sharing picture in public/assets/og. */\nexport const ogImages: string[] = [\n${keys.map((k) => `  "${k}",`).join("\n")}\n];\n`);
console.log(`${keys.length} pictures`);

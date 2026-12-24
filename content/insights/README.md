# Insights articles

Each `.md` file in this folder is one article at `/insights/<file name>`. Add a file and it appears on the site, in its topic page, in the sitemap and in the feed. Files starting with `README` or `_` are ignored.

Check your work with `node scripts/check-articles.mjs` (all files) or `node scripts/check-articles.mjs <slug> <slug>`.

## Top of the file

```yaml
---
title: What AI invoice processing really costs per invoice
description: Between 120 and 155 characters. Says what the reader will be able to decide or do after reading. No company name.
topic: ai
published: 2026-12-24
query: invoice processing automation cost
page: /lab
image: paperwork
takeaways:
  - Three or four short answers a busy reader can act on without reading further.
related:
  - ai-automation-roi
  - human-review-document-processing
sources:
  - APQC, accounts payable benchmarks | https://www.apqc.org/...
  - Publisher, page name | https://...
advice: legal
---
```

| Field | Rule |
| --- | --- |
| `title` | Sentence case, 60 characters or fewer, contains the words people search for |
| `topic` | One of `ai`, `integration`, `software`, `cloud`, `security`, `leadership`, `industries`, `rules` |
| `published` | The real date. **A future date keeps the article hidden until that day**, which is how to release articles gradually |
| `updated` | Optional. Set it when the facts change, not for typing fixes |
| `query` | The one phrase the article should rank for. Never shown. No two articles may share one |
| `page` | The service, solution, industry or company page it supports |
| `image` | Name of a photo in `public/assets/imgs/site`, without `.webp` |
| `author` | Optional. A real person's name. Without it the company is the author |
| `hold` | Optional, for example `hold: privacy lawyer`. The article is finished but stays off the live site until the line is removed. It still shows with `npm run dev` |
| `advice` | `legal`, `tax` or `financial` adds a line saying the article is general information |

## Writing

- **Answer first.** The opening paragraph (40 to 70 words) answers the question in the title directly. No scene-setting.
- **Plain words, short sentences.** Write for an operations lead or finance director who isn't a specialist. Explain a technical term the first time.
- **Show the working.** Every article has at least one table and one worked example, template, formula or decision rule that the reader can copy. Label invented numbers as an example.
- **900 to 1,600 words**, with `##` sections that say something ("Budget for exceptions first", not "Considerations"). Use `###` inside a section when needed. Never use `#`.
- **Common questions.** End with `## Common questions` and two to four `###` questions people ask, each answered in 30 to 70 words. These become structured data.
- Say when *not* to do something. Give the downside with the upside.
- Canadian or American spelling is fine. Use one per article. Prices say which currency.
- Don't use em dashes, exclamation marks, rhetorical openers ("In today's..."), filler ("It's important to note") or words such as leverage, seamless, robust, unlock, delve, landscape, cutting-edge, game-changer, crucial, holistic, empower.
- Use they/them for people whose pronouns aren't stated.

## Facts

- Every law, date, price, percentage and quoted finding needs a source, linked **at the claim**: `[APQC's benchmark](https://...)`. Use the original publisher (law, regulator, standards body, vendor documentation, original research), not a blog that repeats it.
- Only state what the source says. If sources disagree or a figure can't be confirmed, leave it out or say plainly that it's unsettled.
- Rules and prices change: write "as of December 2026".
- **Never invent anything about Virtual Xcellence**: no clients, results, prices, certifications, headcount or "in our experience". One closing sentence may say which service helps and link to it.
- Don't criticize named competitors or name individuals.

## Links

- Link the article's `page` once in the text, where it helps the reader.
- Link two or more other articles in the text with words that describe them, never "click here" or "read more".

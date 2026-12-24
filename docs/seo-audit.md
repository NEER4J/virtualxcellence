# SEO audit, December 2026

Measured on a production build of this branch. Speed figures are Google Lighthouse with its simulated mid-range phone, so expect small differences on the live server.

## Result

| | Before | After |
| --- | --- | --- |
| Home page: performance score | 73 | {HOME} |
| Home page: main photo visible | 7.4 s | {HOMELCP} |
| Service page: performance score | 90 | {SVC} |
| Google's SEO check | 92 | 100 |
| Styles loaded on every page | 834 KB | {CSS} KB |
| Pages in the sitemap | 41 | {PAGES} |
| Articles | 3 | {ARTICLES} |

## Found and fixed

| Area | Problem | Fix |
| --- | --- | --- |
| Speed | Every page was rebuilt on every visit and marked "never cache" | Pages are built ahead and refreshed at most every five minutes (`revalidate = 300`) |
| Speed | The old template's styles (Bootstrap, Font Awesome, Swiper and 350 KB more) loaded on every page | They load only in the admin area and template demos (`src/components/LegacyShell.tsx`). Public pages use `src/scss/base.scss` |
| Speed | Phones downloaded desktop photos of up to 550 KB | Each photo has three sizes and the browser picks one (`src/components/site/Photo.tsx`) |
| Speed | Admin sign-in code and an unused animation script ran on public pages | Moved to the admin area, unused script removed |
| Speed | Photos and videos had no cache time | One week, then checked again in the background |
| Titles | 11 too short or vague ("About", "Finance") | Every page has its own title with the words people search for (`src/content/seo.ts`) |
| Descriptions | 28 too short. Google's test found none, because they arrived after the page | All rewritten to 110 to 160 characters and sent in the first response |
| Structured data | Only the company | Company and website, breadcrumbs, services, questions and answers, articles, lists, job posts and page types |
| Admin SEO panel | Its "schema markup" field printed a tag search engines ignore | Prints valid structured data |
| Sharing | One picture for every page | A picture for each page with its title |
| Languages | English and Arabic pages weren't linked in the sitemap | Linked both ways, with a default |
| Sitemap | No dates, no job posts, and addresses depended on a server setting | Dates where known, open roles included, always the real domain |
| Job posts | The list loaded in the browser, so crawlers saw an empty section | Written into the page on the server |
| Headings | Skipped levels in the Innovation Lab | Fixed |
| Links | Service, solution, industry, Saudi, credentials, lab and home pages had no supporting reading | Three relevant guides on each, and every guide links back |
| Content | Three short articles | {ARTICLES} guides in eight topics, each aimed at one search phrase, plus a feed at `/insights/feed.xml` |
| Security headers | None | Five standard headers, and the server no longer names its software |
| Old addresses | `/blog/...` didn't redirect | Redirects to the same article under `/insights` |

## Checked and fine

One main heading per page, canonical addresses, image alternative text, internal links, redirects from the old template addresses, `robots.txt`, 404 status for missing pages, phone layout, and layout stability.

## For the company to do

1. **Check the admin SEO panel.** A row there overrides the new titles and descriptions. Delete or update rows left from the old site.
2. **Google Search Console and Bing Webmaster Tools.** Submit `https://virtualxcellence.com/sitemap.xml` after launch, then watch the Pages report for the first month.
3. **One address.** In the hosting settings, make `www` redirect to `virtualxcellence.com` (or tell us if it should be the other way round).
4. **Named authors.** Search engines and readers trust articles more when a real expert signs them. Add `author:` to the articles each person has reviewed.
5. **Expert review.** The articles marked `advice: legal`, `tax` or `financial` should be read by a qualified person before launch. See the list below.
6. **Release speed.** Publishing this many articles on one day can look mass-produced to Google. A future date in `published:` hides an article until that day, so they can go out a few per week.
7. **Business profiles.** Claim or update Google Business Profile for the Mississauga and Calgary offices with the same name, address and phone as the site.
8. **Links from others.** Ask partners, clients and industry groups to link to the most useful guides. No change to the site replaces this.

## Not measurable from here

Search volume, current rankings and backlinks need Search Console or a paid tool. Topics were chosen from what ranks today and where those pages are weak, not from volume figures.

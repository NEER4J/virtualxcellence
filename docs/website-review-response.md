# Website credibility review: what changed and what is still needed

All company facts live in `src/content/`. Pages, the footer, contact links and structured data read from there.
In development, a yellow "Content needed" note marks each missing fact. Visitors never see these notes.

## Findings

| Finding in the review | Status | What was done |
| --- | --- | --- |
| 10+ and 21+ years both claimed | Fixed, confirm date | One founding year (2004, confirmed) in `company.ts`, used everywhere |
| Founded in Canada or in India | Fixed, confirm | One story: founded in India, headquartered in Canada |
| LinkedIn says US headquarters | **Needs you** | The site says Mississauga. Change the LinkedIn page to match |
| No leadership profiles | **Needs you** | Page built at `/about/leadership`; add people to `leaders` |
| 100% customer satisfaction | Fixed | Removed, with every other unsupported percentage and project count |
| Client logos without project detail | Partly fixed | Relationship types defined; each logo's type still to confirm |
| Ten service offerings | Fixed | Four solutions; the ten service pages sit underneath |
| GITEX 2025 content | Fixed | None left on public pages. Also check the admin SEO panel |
| Generic transformation language | Fixed | Home, service and industry copy rewritten |
| No Saudi delivery proposition | Partly fixed | English and Arabic pages built; local facts missing |
| Case studies page unavailable | Fixed | `/work` is live; old addresses redirect to it |

## Recommendations

| Section | Where it is |
| --- | --- |
| 4A Four pillars | `/solutions` and four solution pages |
| 4B Outcome-led home page | `/`, built around photography, video and working demos |
| 4C Corporate credibility | `/about`, `/about/leadership`, `/about/credentials`, `/about/locations` |
| 4D Case studies | `/work`, plus a full case-study template that publishes once evidence is added |
| 4E AI capability | `/lab`: three working demos, three architectures, all seven capabilities listed |
| 4F Visual identity | Photo-led design with rounded frames; old illustrations, sliders and counters removed. Stock photos to be replaced with real ones |
| 5 Saudi and GCC | `/saudi-arabia-gcc` and `/ar/saudi-arabia-gcc` |
| 6 Site structure | New navigation, including Insights and Government |
| 7 Lead generation | Contact form asks for organization, country, topic and timeline; every button pre-selects a topic |
| 8 Due diligence | `/about/credentials` lists what to request, including for sensitive environments |

## Needed from the company

1. Founding year: confirmed as 2004 (India). Canada 2009, USA 2013, Saudi Arabia 2025. LinkedIn still says 2005.
2. Leaders: name, title, biography, real photograph, LinkedIn link, credentials.
3. For each client logo: direct customer, technology partner or subcontract, and permission to show it.
4. Case studies, ideally five: dates, scope, architecture, baseline, result, reference. This includes the evidence for the 35% and 65% figures.
5. Certifications and partner status with numbers. The old site claimed certified Zoho partner, ISO 27001 and "HIPAA certification" (no official HIPAA certification exists).
6. Employee and technical headcount, and registration numbers for each entity.
7. Riyadh: address, entity or partner, named regional lead, support hours.
8. India phone number: the old site used both +91 84471 00088 (now used) and +91 120 428 6226.
9. Whether 24/7 security monitoring and support are really offered. Those claims were removed.
10. Native-speaker review of the Arabic page, and company review of the three articles.

## Before launch

- Titles and descriptions saved in the admin SEO panel override the ones in code. Update or delete old rows, especially `/` and `/about`.
- Set the real date of the last legal review in each policy page (`updated="…"` in `src/app/privacy-policy`, `terms-conditions`, `terms-of-sale` and `refund-policy`). The pages used to show today's date every day.
- Replace the stock photos and videos. Every file is listed in `src/content/media.ts`, with its Adobe Stock id. The two videos came with the original website template, so check that licence. Eight more clips and the newer photos are free Adobe Stock licences.
- Pictures of screens on the landing pages are illustrations with sample data, and the pages say so. Their content is in `src/content/landing`.
- The results boards on the four solution pages use example figures, labelled as examples. Replace them once real pilots can be quoted (`src/content/landing/screens.ts`).
- Each service, solution and industry page has a small working tool (`src/components/landing/try/specs.ts`). The calculators use plain arithmetic on the visitor's own numbers; the simulations play a scripted example. Nothing is sent or stored. Check that the assumptions printed under each result match how the company would estimate.
- The office clock on the Locations page shows nine to five in each city as a guide, not confirmed opening hours.
- Which layout and photos each page uses is set in `src/content/landing/plans.ts`. Photos behind panels (`stage`) must not contain faces, because the panel would cover them.

## Review's 90-day plan

- **Days 1–15:** items 1, 2, 3, 5 and 8 above, and LinkedIn.
- **Days 10–50:** launch, and confirm the new positioning.
- **Days 15–60:** case studies and team photographs.
- **Days 40–75:** Riyadh facts and Arabic review.
- **Days 60–90:** SEO rows, analytics on contact topics, first campaign.

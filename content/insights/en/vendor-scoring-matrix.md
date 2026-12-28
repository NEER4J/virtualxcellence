---
title: "Vendor scoring matrix: a worked software example"
description: "Three software bids scored in full on the page: pass/fail gates, weighted scores, then price at 20% and 40% to see whether the winner holds."
topic: leadership
published: 2026-12-24
query: vendor scoring matrix
page: /services/consultation
image: planning
takeaways:
  - Use pass/fail gates first, then weighted scores for quality, and open the prices last.
  - Fix the weights and the meaning of each score in writing before anyone reads a bid.
  - Test the result with price at 20% and at 40%. If the winner changes, the matrix hasn't decided for you.
  - Scoring price against the lowest bid lets one very cheap bidder change who wins between the others.
related:
  - fixed-price-vs-time-and-materials
  - ai-vendor-evaluation-checklist
  - software-acceptance-criteria-contract
  - compare-supplier-accessibility-reports
sources:
  - UK Government, Bid evaluation guidance note (May 2021) | https://assets.publishing.service.gov.uk/media/60a387e48fa8f56a3e32fa9a/Bid_evaluation_guidance_note_May_2021.pdf
  - UK Government, Assessing competitive tenders (Procurement Act 2023) | https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html
  - Government of Canada, Supply Manual chapter 5 (archived) | https://canadabuys.canada.ca/en/how-procurement-works/policies-and-guidelines/supply-manual/chapter-5
  - Treasury Board of Canada Secretariat, Evaluation criteria for audit services | https://www.canada.ca/en/treasury-board-secretariat/corporate/organization/professional-audit-support-services/evaluation-criteria.html
  - Australian Digital Health Agency, Establishing a scaled scoring approach | https://www.digitalhealth.gov.au/healthcare-providers/initiatives-and-programs/digital-health-standards/digital-health-standards-guidelines/get-started/7-evaluation/establishing-a-scaled-scoring-approach
---

A vendor scoring matrix lists your criteria, gives each a weight, scores every bid from 1 to 5, and adds it up. The useful part comes after the total: change the price weight and see whether the same vendor still wins. Below is a complete example with three software bids. The winner changes twice as price moves from 20% to 40%, which a single total would hide.

All the vendors, scores and prices here are invented. The formulas are ordinary spreadsheet ones, so you can copy the tables as they are.

## Gates come first, and they earn no points

A gate is something you can't live without. A bid passes or it's out. An archived chapter of Canada's federal Supply Manual puts it the same way: mandatory criteria are [simple pass or fail](https://canadabuys.canada.ca/en/how-procurement-works/policies-and-guidelines/supply-manual/chapter-5), and only bids that meet all of them get scored.

| Gate | Vendor A | Vendor B | Vendor C |
| --- | --- | --- | --- |
| We can export all our data in an open format, at any time | Pass | Pass | Pass |
| Customer data stays in Canada | Pass | Pass | Pass, confirmed in writing |
| Staff sign in with our existing accounts | Pass | Pass | Pass |
| Accepts our acceptance-testing and payment terms | Pass | Pass | Pass |

Keep it to four or five. Every extra gate narrows the field, and a gate you'd waive for a bid you like was never a gate. "Mature product" isn't one either, because two people would answer it differently.

## Decide what 1, 3 and 5 mean before you read a bid

Without a guide, one person's 4 is another's 2. Write one for each criterion. This is the guide for integration:

| Score | What the bid must show for "works with our accounting and stock systems" |
| --- | --- |
| 5 | A live customer using the same two systems, who confirms it on a call, and a working demo with our sample file |
| 3 | A documented connection to one of the two; the other is planned, priced and dated |
| 1 | "Can be integrated", with no example, price or date |

Use 2 and 4 for cases in between, and score zero if the bid doesn't answer. Notice that a 5 needs proof from someone other than the seller.

## The quality scores for three bids

Weights add up to 100. Each cell shows the score and the points it earns, which is **weight × score ÷ 5**.

| Criterion | Weight | Vendor A | Vendor B | Vendor C |
| --- | --- | --- | --- | --- |
| Handles our ten main tasks | 30 | 5 = 30 | 4 = 24 | 3 = 18 |
| Works with our other systems | 20 | 4 = 16 | 4 = 16 | 4 = 16 |
| Team and rollout plan | 15 | 5 = 15 | 4 = 12 | 3 = 9 |
| Security and data handling | 15 | 4 = 12 | 4 = 12 | 3 = 9 |
| Ease of use, scored by staff | 10 | 3 = 6 | 5 = 10 | 4 = 8 |
| Support and references | 10 | 4 = 8 | 3 = 6 | 3 = 6 |
| **Quality score** | **100** | **87** | **80** | **66** |

Score alone first, then meet. The UK government's evaluation note says scorers should work independently, and that a moderator who isn't a scorer should lead them to [an agreed score, not an average](https://assets.publishing.service.gov.uk/media/60a387e48fa8f56a3e32fa9a/Bid_evaluation_guidance_note_May_2021.pdf). The moderator's best question is "Which page of the bid made you give a 2?" Keep prices sealed until this table is final, or the cheap bid will start to look easier to use.

## Now add price, at 20% and at 40%

Use the cost over three years, including setup, licences, support and your own staff time. The common formula is **price score = lowest price ÷ this price × 100**. Then:

**Total = quality score × (1 − price weight) + price score × price weight**

| | Vendor A | Vendor B | Vendor C |
| --- | --- | --- | --- |
| Three-year cost (CAD) | 330,000 | 270,000 | 210,000 |
| Price score | 63.6 | 77.8 | 100 |
| Total with price at 20% | **82.3** | 79.6 | 72.8 |
| Total with price at 30% | **80.0** | 79.3 | 76.2 |
| Total with price at 35% | 78.8 | **79.2** | 77.9 |
| Total with price at 40% | 77.7 | 79.1 | **79.6** |

Three price weights, three winners. Vendor A leads until price reaches about 33%, B leads from there to about 39%, and C leads after that. If you'd printed only one row, it would have looked like a clear decision.

There's no correct price weight. One Canadian Heritage audit tender used [60% technical merit and 40% price](https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/pw-21-00964456), while federal guidance on hiring auditors gives [80% and 20% as an example for specialized work](https://www.canada.ca/en/treasury-board-secretariat/corporate/organization/professional-audit-support-services/evaluation-criteria.html). As a starting point, use 20% to 30% when a poor choice would cost far more than the price gap, and 40% or more when the bids would do much the same job.

## The flaw in scoring against the lowest price

Suppose a fourth vendor, D, bids CAD 150,000 with a weak quality score of 45. Nobody would choose it. But it becomes the new lowest price, so everyone else's price score drops. With price at 40%:

| | Vendor A | Vendor B | Vendor C | Vendor D |
| --- | --- | --- | --- | --- |
| Total before D bids | 77.7 | 79.1 | **79.6** | |
| Total after D bids | **70.4** | 70.2 | 68.2 | 67.0 |

Vendor C falls from first to third because of a bid that came last. This is why UK guidance says to treat this kind of relative scoring [with caution](https://assets.publishing.service.gov.uk/media/60a387e48fa8f56a3e32fa9a/Bid_evaluation_guidance_note_May_2021.pdf). Its [newer guidance under the Procurement Act 2023](https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html) tells buyers to watch for the same harm to value for money.

The older UK note describes a method that avoids it: divide each price by its quality score, and the lowest result wins. A costs CAD 3,793 per quality point and B costs 3,375, and no later bid can change those two numbers. Pair it with a minimum quality score. Vendor C would win at 3,182 with no minimum, but drops out if you ask for at least 70. Set that minimum before you see the bids, because here it decides the result.

## The rule: if a small change flips it, buy more evidence

Run three checks on your own matrix:

1. Move the price weight ten points up and ten points down.
2. Move ten points from your heaviest criterion to the one staff care about most. Here, moving ten from "main tasks" to "ease of use" puts B ahead of A even with price at 20%.
3. Remove the lowest bidder and recalculate.

**Same winner all three times?** Sign, and keep the tables as your record. **Different winner in any of them?** Treat the top two as tied. Don't reopen the scores until your favourite wins. Spend a little to learn more instead: a paid two-week trial with your own data, or a second demo where both vendors work through the same script of your five hardest tasks.

A trial might cost a few thousand dollars and delay you by a month. That's a fair price when the gap between bids is CAD 60,000 and the scores can't separate them.

This is more work than a small purchase deserves. As a rule of thumb, below about CAD 25,000 use the gates, two reference calls and a trial, and skip the matrix.

Once you've chosen, carry the winning claims into the contract. Every 5 you awarded should turn into [an acceptance test](/insights/software-acceptance-criteria-contract), and your [pricing model](/insights/fixed-price-vs-time-and-materials) decides who pays if one fails. If the product relies on AI, add the [extra questions for AI vendors](/insights/ai-vendor-evaluation-checklist). For an outside moderator who has no stake in the result, see our [consulting service](/services/consultation).

## Common questions

### How many criteria should a vendor scoring matrix have?

Five to seven. With fifteen, each carries so little weight that nothing separates the bids and everyone lands near 70. If a criterion would get the same score from every serious vendor, turn it into a gate or drop it.

### What should we ask a vendor's reference customers?

Ask what went wrong and how it was handled, what they paid beyond the quote, how long the rollout took against the plan, and who does the support now. Ask every vendor's references the same questions. Find one customer the vendor didn't suggest, ideally one who left.

### How do we stop one person's favourite from winning?

Have everyone score alone and in writing, with a page reference for each score, before any discussion. Agree the weights before the bids arrive, and don't change them afterwards. The Australian Digital Health Agency suggests [reviewing weights with stakeholders](https://www.digitalhealth.gov.au/healthcare-providers/initiatives-and-programs/digital-health-standards/digital-health-standards-guidelines/get-started/7-evaluation/establishing-a-scaled-scoring-approach) up front, which also makes the result easier to defend.

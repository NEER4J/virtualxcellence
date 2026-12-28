---
title: "BPO SLA service credits: how much to put at risk"
description: Set the at-risk percentage, weights and cap for a back-office contract, with one invoice worked through and eight metrics you can put in the SLA.
topic: leadership
published: 2026-12-24
query: BPO SLA service credits
page: /services/business-process-outsourcing
image: support
takeaways:
  - Start with 10% to 15% of the monthly fee at risk. Less won't be noticed, and much more tends to come back as a higher price.
  - Let five to eight metrics carry money and report the rest. With 65 equal targets and 10% at risk, one miss on a CAD 60,000 invoice pays about CAD 92.
  - Let the weights add up to 200% while the cap stays at 100%. Each miss then matters, and the most the provider can lose stays the same.
  - Credits are a nudge, not compensation. Keep the right to claim damages and to leave after repeated failure.
related:
  - bring-outsourced-process-in-house
  - vendor-scoring-matrix
  - software-acceptance-criteria-contract
  - invoice-processing-automation-cost
sources:
  - Deloitte, Guiding principles to service level agreements (2014) | https://www2.deloitte.com/content/dam/Deloitte/us/Documents/process-and-operations/us-service-level-agreements-BPO-121214.PDF
  - Mayer Brown, Service levels for SaaS (2015) | https://www.mayerbrown.com/-/media/files/perspectives-events/publications/2015/10/service-levels-for-saas/files/servicelevelssaas_bts_review-i22_fall-2015_v14-3/fileattachment/servicelevelssaas_bts_review-i22_fall-2015_v14-3.pdf
  - Akin Gump, Market assessment 2014 | https://www.lexology.com/library/detail.aspx?g=f80f7bd4-f7bf-4eea-92ce-21b2dfc655f4
  - CIO, 10 do's and don'ts for crafting more effective SLAs | https://www.cio.com/article/221712/10-dos-and-donts-for-crafting-more-effective-slas.html
  - UK Government, Model Services Contract schedules v2.2A (2025) | https://assets.publishing.service.gov.uk/media/68af2675960e2d135b4c8eb6/MSC_-_Consolidated_Schedules_-_E_W_-_Word_v2.2A_2025.docx
  - Pillsbury, When credits aren't enough (2026) | https://www.pillsburylaw.com/en/news-and-insights/sla-remedies.html
advice: legal
---

For a back-office contract, put 10% to 15% of the monthly fee at risk, spread it over five to eight measures, and weight them so that one serious miss costs the provider at least 3% of that month's invoice. The percentage gets all the attention in negotiations, but the weights decide what you're paid. A generous 15% spread over dozens of targets is worth almost nothing.

## What other contracts put at risk

The **at-risk amount** is the most a provider can lose in service credits in one month. A **service credit** is the money taken off your invoice when a target is missed.

| Source | Date | Share of monthly fees at risk |
| --- | --- | --- |
| [Deloitte](https://www2.deloitte.com/content/dam/Deloitte/us/Documents/process-and-operations/us-service-level-agreements-BPO-121214.PDF), on business process outsourcing | 2014 | Usually 12% to 15% |
| [Mayer Brown](https://www.mayerbrown.com/-/media/files/perspectives-events/publications/2015/10/service-levels-for-saas/files/servicelevelssaas_bts_review-i22_fall-2015_v14-3/fileattachment/servicelevelssaas_bts_review-i22_fall-2015_v14-3.pdf), on traditional outsourcing | 2015 | 10% to 15% |
| [Akin Gump](https://www.lexology.com/library/detail.aspx?g=f80f7bd4-f7bf-4eea-92ce-21b2dfc655f4), on IT deals | 2014 | 10% to 15%, with business process deals "slightly lower" |
| [Pillsbury](https://www.pillsburylaw.com/a/web/2264/FE092031D7FDDDCDD719D4F173FE39CB.pdf), on outsourcing in general | Undated, older | 5% to 15% |

Read these as a negotiating range, not as market data. They're the observations of one consultancy and three law firms, and all of them are old. As of December 2026 we found no current public survey of back-office contracts.

There's logic behind the ceiling. CIO magazine says the pool is typically [equal to the provider's profit margin](https://www.cio.com/article/274740/outsourcing-sla-definitions-and-solutions.html), so a very bad month wipes out the profit but not the payroll. Ask for much more and the provider may [build the extra risk into the price](https://www.cio.com/article/221712/10-dos-and-donts-for-crafting-more-effective-slas.html). Go to 15% where a miss does lasting harm, such as payroll. Accept 10% where errors are cheap to fix.

## One invoice, worked through

An invented contract covers invoices and payroll for CAD 60,000 a month, with 12% at risk.

**Monthly cap = 60,000 × 12% = CAD 7,200**

**Credit for one miss = cap × that metric's weight**

| Metric | Weight | Credit if missed | November |
| --- | --- | --- | --- |
| Payroll file on time | 50% | 3,600 | Met |
| Payroll accuracy | 40% | 2,880 | Met |
| Invoices posted on time | 40% | 2,880 | Met |
| Invoice accuracy | 40% | 2,880 | **Missed** |
| Duplicate payments | 30% | 2,160 | **Missed** |
| **Total** | **200%** | **capped at 7,200** | **5,040 due** |

November's invoice falls from 60,000 to CAD 54,960. Had the payroll file been late as well, the sum would be 8,640, and the cap would hold it at 7,200.

The weights add up to 200% on purpose. If they added up to 100%, every credit in the table would be half the size, and the provider would lose the full pool only by missing everything at once. Mayer Brown describes this over-allocation as normal, [typically 150% to 200%](https://www.mayerbrown.com/-/media/files/perspectives-events/publications/2015/10/service-levels-for-saas/files/servicelevelssaas_bts_review-i22_fall-2015_v14-3/fileattachment/servicelevelssaas_bts_review-i22_fall-2015_v14-3.pdf). It's usually easier to win than a higher percentage, because the provider's worst case doesn't change.

## The dilution trap

Take a contract with 65 equal targets and 10% at risk, [a case CIO magazine uses](https://www.cio.com/article/191229/sla-service-level-agreement-mistakes.html) to make this point. One breach pays 1/65 of 10% of the fee. On the CAD 60,000 invoice above, the pool would be 6,000. Here is what a single miss pays when all targets count equally:

| Targets carrying money | One miss pays |
| --- | --- |
| 5 | CAD 1,200 |
| 8 | CAD 750 |
| 20 | CAD 300 |
| 65 | CAD 92 |

Nobody at the provider will change a staffing schedule over CAD 92. So use this rule: **five to eight metrics carry money, everything else is report-only.** Keep a clause that lets you swap a report-only metric in, with 60 or 90 days' notice, when it starts to matter.

## Eight back-office metrics you can use

Each needs a definition, a source both sides can see, and an exclusion for things the provider can't control. The targets are for you to set from three months of your own results.

| Metric | Definition | Measured from | Leave out |
| --- | --- | --- | --- |
| Invoices posted on time | Complete invoices posted within 2 working days of arrival ÷ all complete invoices | Workflow time stamps | Invoices with no purchase order, waiting for you |
| Invoice accuracy | Sampled invoices with supplier, amount, tax and coding all correct ÷ sample | Random sample you pick | Errors already in your supplier records |
| Duplicate payments | Number and value paid twice | Report you run on the bank file | Supplier billed twice under different numbers |
| Exceptions cleared | Problem invoices solved or passed up within 3 working days ÷ all | Queue report | Items waiting for a named approver on your side |
| Payroll file on time | File accepted by the bank before its cut-off | Bank confirmation | Hours you submitted after the agreed deadline |
| Payroll accuracy | Payslips needing no correction ÷ payslips issued | Log of off-cycle payments | Wrong hours approved by your managers |
| Data-entry accuracy | Fields correct ÷ fields checked | Sample you re-type | Unreadable originals |
| Data-entry turnaround | Batches finished in 1 working day ÷ batches received | Batch log | Volume above 120% of forecast |

For most companies the first three and the two payroll metrics carry money. Leave exceptions as report-only at first, because they show who is really causing the delay, and it's often the customer.

## Small samples let bad work through

Suppose the target is 99% accuracy and you check 100 invoices a month, allowing one error. A provider whose true accuracy is only 98% will still pass in about 40% of months, by luck. Check 300, allowing three errors, and that falls to about 15%.

So sample at least 300 items, or judge accuracy by the quarter. The luck runs both ways, though: a provider running at exactly 99% would still fail the 300-item test in about 35% of months. Expect them to ask for a wider margin, and agree one before the first credit is due. For small counts, drop percentages altogether. With 150 payslips a month, "no more than one correction" is clearer than "99.3%".

## Clauses to add around the numbers

- **A learning period.** Measure from day one, but apply credits after 90 days. Akin Gump's review mentions [90 to 120 days](https://www.lexology.com/library/detail.aspx?g=f80f7bd4-f7bf-4eea-92ce-21b2dfc655f4).
- **Repeat misses cost more.** Double the credit when the same metric fails twice in three months. Deloitte's guidance also calls for [severe disincentives for recurring failures](https://www2.deloitte.com/us/en/pages/operations/articles/service-level-agreements-in-business-process-outsourcing.html).
- **No report means a miss.** Otherwise the easiest way to avoid a credit is to stop measuring.
- **Automatic credits.** They come off the next invoice without you having to claim.
- **A way out.** If credits hit the cap in two months out of six, you can terminate without a fee. The UK government's model contract sets a similar warning line: credits that [reach 75% of the cap](https://assets.publishing.service.gov.uk/media/68af2675960e2d135b4c8eb6/MSC_-_Consolidated_Schedules_-_E_W_-_Word_v2.2A_2025.docx) count as an "intervention trigger event".

Agree what happens after termination at the same time. Our [insourcing transition plan](/insights/bring-outsourced-process-in-house) shows what you'd need the provider to hand over. When comparing bids, treat willingness to accept these clauses as a line in your [vendor scoring matrix](/insights/vendor-scoring-matrix).

One caution: if you're claiming credits every month, the contract isn't working and a bigger percentage won't fix it. Have a lawyer review the final wording, since the rules on penalties differ from place to place. If you want back-office work run to service levels you set, see our [business process outsourcing service](/services/business-process-outsourcing).

## Common questions

### Are service credits the only remedy we get?

Only if the contract says so, and providers often ask for that. Pillsbury's 2026 advice is to [reject "sole and exclusive remedy" wording](https://www.pillsburylaw.com/en/news-and-insights/sla-remedies.html), or at least to exclude catastrophic and chronic failures from it. A late payroll could cost you far more than CAD 3,600 in bank fees, overtime and trust.

### What is an earn-back clause?

It lets the provider cancel a credit by performing well afterwards, for example by beating the target for the next three months. CIO magazine says these clauses are [falling out of favour](https://www.cio.com/article/221712/10-dos-and-donts-for-crafting-more-effective-slas.html), because doing well later doesn't undo the earlier failure. If you concede one, limit it to a single minor metric and never let it cover repeat failures.

### Should we pay a bonus for beating the targets?

Rarely for speed or accuracy above the target, since posting an invoice in one day rather than two saves you little. A bonus makes sense where better work has a value you can count, such as duplicate payments recovered or early-payment discounts captured. Then pay a share of the money saved.

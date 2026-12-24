---
title: "Invoice processing automation: what each invoice costs"
description: Work out the full cost of an automated invoice, including checks, exceptions, software and upkeep, then see if a quote beats what you pay today.
topic: ai
published: 2026-12-24
query: invoice processing automation cost
page: /lab
image: paperwork
takeaways:
  - Reading the page costs ten cents or less at published prices. Staff time on checks and exceptions costs far more.
  - Compare the same scope. A benchmark of about US$6 per invoice covers all of accounts payable, not only data entry.
  - In the worked example, halving the exception rate saves seven times as much as halving the page price.
  - Below roughly 800 invoices a month, the example doesn't pay for itself.
related:
  - ai-automation-roi
  - human-review-document-processing
  - how-long-ai-automation-takes
sources:
  - APQC, What Is the Average Cost to Process an Invoice? | https://www.apqc.org/What-Is-the-Average-Cost-to-Process-an-Invoice
  - APQC, total cost to process accounts payable per invoice | https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/total-cost-perform-process-process-19
  - APQC, invoices processed without any manual intervention | https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/percentage-invoices-processed-without
  - CFO, Metric of the Month: Accounts Payable Cost, older APQC data | https://www.cfo.com/news/metric-of-the-month-accounts-payable-cost/659393/
  - Amazon Web Services, Textract pricing | https://aws.amazon.com/textract/pricing/
  - Google Cloud, Document AI pricing | https://cloud.google.com/document-ai/pricing
  - US Bureau of Labor Statistics, bookkeeping and accounting clerks | https://www.bls.gov/ooh/office-and-administrative-support/bookkeeping-accounting-and-auditing-clerks.htm
  - US Bureau of Labor Statistics, employer costs for compensation, September 2026 | https://www.bls.gov/news.release/ecec.nr0.htm
---
In the worked example below, an automated invoice costs US$3.50 at 1,000 invoices a month, $2.30 at 5,000 and $1.84 at 20,000. Reading the page accounts for ten cents of that. At the two larger volumes, more than half is staff time spent on checks and exceptions, so settle those two rates before you compare quotes.

## The formula to use on any quote

**Cost per invoice = reading fee + (review rate × review minutes + exception rate × exception minutes) × wage per minute + (monthly software + monthly upkeep + build cost ÷ 36) ÷ invoices per month**

A *review* is a quick look at a field the system wasn't sure about. An *exception* is an invoice that needs somebody to solve a problem: no purchase order, a price that doesn't match, an unknown supplier. Keep them apart, because one exception can take as long as six reviews.

| Part | Where to get your number |
| --- | --- |
| Reading fee | Published price or quote. [Amazon Textract](https://aws.amazon.com/textract/pricing/) lists $0.01 a page for its invoice service, for the first million pages a month in its Oregon region. [Google's invoice parser](https://cloud.google.com/document-ai/pricing) lists $0.10 for a document of up to 10 pages. |
| Review and exception rates | A test on your own invoices. Never the vendor's average. |
| Minutes | Time 50 of each with a stopwatch. |
| Wage per minute | Pay plus benefits, divided by 60. |
| Software and upkeep | The quote, plus support and the cost of changes. |
| Build | One-time setup and ERP connection, spread over 36 months. |

Prices above are US dollars, read in December 2026. Confirm both on the live pages before you budget.

## The same process at three volumes

These are example numbers, not a benchmark. The wage is $35 an hour. US accounting clerks earned [a median of $24.36 an hour in May 2025](https://www.bls.gov/ooh/office-and-administrative-support/bookkeeping-accounting-and-auditing-clerks.htm), and benefits made up [30% of private employers' compensation costs in September 2026](https://www.bls.gov/news.release/ecec.nr0.htm), which brings the full cost close to $35.

We assumed 40% of invoices get a two-minute review and 10% become 12-minute exceptions. Build costs $30,000, $60,000 and $100,000 at the three volumes, with 20% of that a year for upkeep.

| Cost per invoice | 1,000 a month | 5,000 a month | 20,000 a month |
| --- | --- | --- | --- |
| Reading fee | $0.10 | $0.10 | $0.10 |
| Review time | $0.47 | $0.47 | $0.47 |
| Exception time | $0.70 | $0.70 | $0.70 |
| Software ($900, $2,500, $7,000 a month) | $0.90 | $0.50 | $0.35 |
| Upkeep | $0.50 | $0.20 | $0.08 |
| Build, over 36 months | $0.83 | $0.33 | $0.14 |
| **Total** | **$3.50** | **$2.30** | **$1.84** |

If the same steps take seven minutes by hand today, they cost $4.08. Automation wins at all three volumes, but at 1,000 invoices the gap is only $580 a month.

Notice what doesn't change across the columns: volume dilutes software and build, but never review or exceptions.

## Work on exceptions before you haggle over page price

Take the 5,000-invoice column and move one input at a time.

| Change | New cost per invoice | Difference |
| --- | --- | --- |
| Reading fee cut by half | $2.25 | $0.05 less |
| Review rate falls from 40% to 20% | $2.07 | $0.23 less |
| Exceptions fall from 10% to 5% | $1.95 | $0.35 less |
| Exceptions rise from 10% to 20% | $3.00 | $0.70 more |

Many exceptions have nothing to do with reading. An invoice without a purchase order number is still an exception after a perfect scan. Asking your ten largest suppliers to quote the order number, or cleaning up the supplier list, can do more than a better model.

Ask what share of invoices the vendor assumes will pass untouched. [APQC's median](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/percentage-invoices-processed-without) is 55% processed without any manual intervention, across 700 companies. A quote that depends on 90% needs proof from your own documents. Our guide to [setting the review rate](/insights/human-review-document-processing) shows how to test it.

## Check the "manual cost" before you believe the saving

Two things go wrong with the "before" figure.

**It's too high.** APQC, an independent benchmarking body, puts the median at [$6.00 per invoice across 5,846 organizations](https://www.apqc.org/What-Is-the-Average-Cost-to-Process-an-Invoice). Its separate [measure page](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/total-cost-perform-process-process-19) shows $6.50 from 6,546, and doesn't explain the difference. In [an older APQC data set of 1,485 organizations, reported by CFO](https://www.cfo.com/news/metric-of-the-month-accounts-payable-cost/659393/) around 2018, only the most expensive quarter spent $10 or more, and the best quarter spent $2.07 or less. If a proposal starts from $10 to $15, ask whose invoices those were.

**It covers more work than the software replaces.** APQC's figure includes staff, systems, overhead and outsourcing for the whole of accounts payable. Approving, paying and answering supplier calls mostly continue after you automate data entry. Subtracting $2.30 from $6.00 therefore overstates the saving. Time only the steps that will disappear, as we did with the seven minutes above.

## When automation doesn't pay

**Break-even volume = monthly fixed cost ÷ (today's cost of the same steps − reading, review and exception cost)**

For the smallest example that's $2,233 ÷ ($4.08 − $1.27), or about 790 invoices a month. Below that, a simpler package, or no change at all, is the better answer.

Above it, look at hours as well as dollars. The 1,000-invoice case frees about 83 hours a month, roughly half a person. If nobody's hours or workload change as a result, the saving exists only on the spreadsheet. The 5,000-invoice case frees about 417 hours, enough to act on. [How to calculate the return](/insights/ai-automation-roi) explains which hours a finance director will accept.

Hold off if you're replacing the ERP within a year, or if a few suppliers send most of your invoices and could send structured files instead. Electronic invoices skip the reading step entirely.

To see how the pieces respond, change the rules in the invoice agent and enter your own figures in the calculator in our [Innovation Lab](/lab).

## Common questions

### How much does it cost to process an invoice manually?

APQC's median of US$6.00 per invoice covers the whole accounts payable process, including systems and overhead, at companies with and without automation. It isn't a manual-only figure, and data entry, coding and matching are only part of it. For a comparison with automation, time those steps on 50 of your own invoices and multiply by the full hourly cost of the people doing them.

### Is AI extraction charged per page or per invoice?

Both exist. Amazon charges per page for its invoice service. Google charges its invoice parser in bands of up to 10 pages, so a one-page invoice costs the same as a ten-page one. Accounts payable software usually wraps the reading fee in a subscription. Check what happens to the price when volume rises.

### How quickly does it pay back?

In the example, build cost is recovered in about 21 months at 1,000 invoices a month and under six months at 5,000, but only if the freed hours turn into lower cost or avoided hiring. Double the exception rate and the 5,000-invoice case takes more than eight months.

---
title: "Human-in-the-loop document processing: when to check"
description: Set a review threshold for each field from the cost of a mistake, prove it on 200 of your own documents, and work out how many reviewers you need.
topic: ai
published: 2026-12-24
query: human in the loop document processing
page: /lab
image: thinker
takeaways:
  - Check a field when the chance it's wrong, times the cost of that mistake, is more than the cost of looking.
  - Set a separate threshold for each field. A line description and a claim amount shouldn't share one.
  - Never let a score approve a bank account change. Compare it with your supplier record and call a known number.
  - A clean test on 200 documents can't prove an error rate below about 1.5%.
related:
  - invoice-processing-automation-cost
  - how-to-test-an-ai-agent
  - ai-agent-vs-rpa-vs-workflow
sources:
  - APQC, invoices processed without any manual intervention | https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/percentage-invoices-processed-without
  - Microsoft, confidence and grounding in document workflows | https://devblogs.microsoft.com/foundry/content-understanding-confidence-grounding-hitl/
  - Microsoft, transparency note for Document Intelligence | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/document-intelligence/transparency-note
  - BMJ, Probability of adverse events that have not yet occurred | https://doi.org/10.1136/bmj.311.7005.619
  - FBI, 2025 Internet Crime Report | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf
  - Canadian Anti-Fraud Centre, July 2025 notice on payment changes | https://antifraudcentre-centreantifraude.ca/news-nouvelles/2025/2025-07-24-eng.htm
  - European Union, Artificial Intelligence Act, Article 14 | https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng
  - European Commission, AI Act timeline | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
  - OSFI, Guideline E-23 on model risk, 2027 | https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/guideline-e-23-model-risk-management-2027
---
A person should check a field whenever the expected cost of a mistake is higher than the cost of looking. That gives each field its own rule. In the example below, a line description hardly ever deserves a look, an invoice number does when the AI is less than 97% sure, and a claim amount almost always does.

## The rule, in one line

Document-reading tools return a confidence score with each value. Microsoft's, for instance, [runs from 0 to 1 and estimates the chance that the extraction is correct](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/document-intelligence/transparency-note). So the chance of a mistake is one minus the score.

**Check the field if (1 − confidence) × cost of the mistake × share of mistakes a reviewer catches > cost of the check**

Turn it around and you get the threshold:

**Threshold = 1 − cost of the check ÷ (cost of the mistake × share caught)**

The last term is there because reviewers miss things. We assume they catch 90%. A 30-second check by someone who costs US$35 an hour comes to $0.29.

| Field | Cost if it's wrong and nobody notices (example) | Break-even chance of a mistake | Check when confidence is below |
| --- | --- | --- | --- |
| Line description | $0.60 | 54% | 0.46 |
| Invoice number | $12 of staff time on a supplier query | 2.7% | 0.973 |
| Invoice total | $60 | 0.54% | 0.995 |
| Claim amount | $150 | 0.22% | 0.998 |
| Bank account | A payment to the wrong party | Close to zero | Always check, whatever the score |

Your own costs will differ. Ask the people who fix the mistakes how long each kind takes, and add any money that doesn't come back.

## Bank details need a different control

The formula breaks down for bank accounts because one mistake can be so expensive. The FBI's 2025 figures show [24,768 complaints of business email compromise and US$3.05 billion in reported losses](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf). Dividing one by the other gives about $123,000 a complaint. One version is a convincing invoice or email with new payment details, and the AI can read a fraudster's account number perfectly.

So don't take the account from the invoice at all. Compare it with the supplier record. If they differ, stop the payment and follow the Canadian Anti-Fraud Centre's advice: [contact the supplier on a phone number you already trust](https://antifraudcentre-centreantifraude.ca/news-nouvelles/2025/2025-07-24-eng.htm), not one in the message.

## Prove the threshold on 200 documents

A score of 0.97 is useful only if fields scored 0.97 really are right about 97% of the time. Microsoft's own guidance says to check whether [confidence separates right from wrong answers for each field and document type](https://devblogs.microsoft.com/foundry/content-understanding-confidence-grounding-hitl/), and that high overall accuracy doesn't justify a looser threshold.

1. Pull 200 recent documents at random. Keep the bad scans in.
2. Have two people record the correct values separately, then settle any differences.
3. Run the documents through the system with no corrections. Save each value and its score.
4. For each field, sort by score and count the mistakes in each band.
5. Choose the lowest threshold you can support, then confirm it on a fresh batch.

Here's an invented result for the invoice number, where up to 2.7% wrong is acceptable:

| Confidence | Documents | Wrong |
| --- | --- | --- |
| 0.98 and above | 130 | 0 |
| 0.95 to 0.98 | 34 | 1 |
| 0.90 to 0.95 | 20 | 2 |
| Below 0.90 | 16 | 6 |

No mistakes in 130 doesn't mean no mistakes ever. A [standard statistical shortcut](https://doi.org/10.1136/bmj.311.7005.619) says that, at 95% confidence, the true rate could still be as high as 3 divided by the number checked: 3 ÷ 130 is 2.3%. That's inside the 2.7% limit, so 0.98 passes and 35% of documents need a look at this field. Now judge the next band on its own. One mistake in 34 is 2.9%, over the limit, so lowering the bar to 0.95 isn't justified yet.

The same arithmetic shows why 200 documents can't clear a claim amount. Proving 0.22% takes about 1,400 clean results. Until you have them, check every amount, or add a second test that doesn't rely on the score, such as "line items add up to the total" or "amount is within the policy limit".

If no threshold works for a field, leave that field with people. That's a valid result.

## Turn the review rate into staff

Low rates per field add up. If each of 10 fields is flagged 5% of the time, and the flags are independent, 40% of documents need a person. Always plan with the document rate.

**Reviewer hours = documents × (review rate × review minutes + exception rate × exception minutes) ÷ 60**

Take 8,000 documents a month, 35% with a 90-second review and 8% that need 10 minutes to sort out:

- Reviews: 70 hours
- Exceptions: 107 hours
- Total: 177 hours, or 1.5 people at 120 productive hours each

Then plan for the peak. If 40% of the month's documents arrive in one week, that week needs about 71 hours, or more than two people. A queue that's too long for the team leads to approving without reading.

These hours can decide the business case, as the [full cost of an automated invoice](/insights/invoice-processing-automation-cost) shows.

## Keep reviewers awake

People tend to agree with an answer that's already filled in. The EU's AI Act names this [automation bias](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) and says people overseeing high-risk systems must be able to stay aware of it. After a 2026 amendment, the rules for high-risk systems [start to apply on December 2, 2027](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), and later for AI built into products, so check whether they'll cover you. Three habits help in any case:

- Show the reviewer the piece of the page the value came from, next to the value.
- Slip in a few documents with known mistakes each week and record how many are caught. That replaces our 90% assumption with your number.
- Leave the confidence score off the review screen. It can tell people what to conclude before they've looked.

## When to loosen the rule, and when to tighten it

Keep checking a random sample of the documents that pass untouched, for example 100 a month, for good. Without it you only ever see mistakes in the pile you were already checking.

Loosen one field by one step when all three are true:

- The sample is large enough for that field, using the shortcut above. Three clean months of 100 supports "under 1%". That covers the invoice number, but not the invoice total or the claim amount.
- The error rate in the sample is below that field's break-even chance.
- The model, the document layouts and the supplier mix haven't changed in that time.

Tighten immediately, without waiting for a meeting, when the model version changes, a new layout appears, or one expensive mistake gets through. A change of model means running the [same acceptance tests](/insights/how-to-test-an-ai-agent) again.

You can move the limits yourself and watch which invoices go to a person in the invoice agent demo in our [Innovation Lab](/lab#invoice-agent).

## Common questions

### What is a good straight-through processing rate?

It depends on your documents and what a mistake costs, so there isn't one target. APQC reports a [median of 55% of invoices processed without manual intervention](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/percentage-invoices-processed-without) across 700 companies. Treat a promise far above that as a claim to test on your own files.

### How accurate is AI document processing?

A single accuracy figure tells you little. Typed forms are easier to read than photos and handwriting, and a 98% average can hide a field that's wrong one time in ten. Ask for results by field and document type, measured on your documents, with the errors listed.

### Do Canadian insurers have extra duties?

Federally regulated ones do. OSFI's [Guideline E-23 on model risk](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/guideline-e-23-model-risk-management-2027) covers AI models and takes effect on May 1, 2027. A written threshold for each field, the test behind it and a log of changes are useful evidence to have by then.

---
title: How to cut false fraud alerts without missing fraud
description: Review fraud rules one by one, change thresholds safely and see the effect on alerts, fraud caught and staff hours in a worked example of 100,000 payments.
topic: industries
published: 2026-12-24
query: reduce false positives fraud detection
page: /industries/finance
image: payment
takeaways:
  - Judge each rule by the fraud that only it catches. A rule whose catches are all found by other rules adds work and no protection.
  - Set different limits for different customers. One limit for business and personal accounts floods the team with normal business payments.
  - Run every new rule silently first, and wait until fraud reports have had time to arrive before you judge it.
  - Canada's new bank fraud duties were passed in 2026 but were still listed as not in force when we checked on 24 December 2026.
related:
  - open-banking-canada
  - human-review-document-processing
  - how-to-test-an-ai-agent
sources:
  - Google, Accuracy, recall, precision and related metrics | https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
  - Aparício and others, ARMS, Automated rules management system for fraud detection | https://arxiv.org/abs/2002.06075
  - Stripe, Fraud prevention rules | https://docs.stripe.com/radar/rules
  - Justice Laws, Bank Act amendments not in force | https://laws-lois.justice.gc.ca/eng/acts/b-1.01/nifnev.html
  - Canada Gazette, Part I, 27 June 2026, proposed regulations | https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg2-eng.html
  - Government of Canada, Budget 2026, chapter 5 | https://budget.canada.ca/2026/report-rapport/chap5-en.html
  - Justice Laws, Bank Act, definitions | https://laws-lois.justice.gc.ca/eng/acts/b-1.01/page-1.html
  - Parliament of Canada, LEGISinfo, Bill C-43 | https://www.parl.ca/legisinfo/en/bill/45-1/c-43
  - BC Financial Services Authority, notice on scams and fraud | https://www.bcfsa.ca/about-us/news/news-release/increased-vigilance-required-scams-and-fraud-grow-more-sophisticated
advice: legal
---

Work rule by rule. Remove the ones that never catch fraud by themselves, give business and personal customers separate limits, then spend some of the hours you saved on a rule that finds more. Test every change silently on live payments before it affects anyone. In the example below, this cuts false alerts by 30% and catches more fraud than before.

## Two numbers to watch together

- **Precision** is the share of alerts that turn out to be fraud. Low precision means a buried team and annoyed customers.
- **Recall** is the share of all fraud that raised an alert. Low recall means losses.

Tightening a limit usually [improves one and worsens the other](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall). So never accept "false alerts are down 40%" without asking what happened to recall. Ignore overall accuracy too. If 2 payments in 1,000 are fraud, a system that never raises an alert is 99.8% accurate.

## Find the rules that do nothing by themselves

Export three to six months of alerts with the rule names and the final outcome. Leave out the most recent weeks, because some fraud hasn't been reported yet. For each rule, count what it alone raised.

The figures are invented: 100,000 payments, of which 200 were fraud. The rules raised 2,000 alerts and caught 140 of the 200.

| Rule | Alerts | Fraud caught | Alerts only this rule raised | Fraud only this rule caught | Fraud share of the alerts only it raised |
| --- | --- | --- | --- | --- | --- |
| A. Amount over $1,000 | 700 | 45 | 600 | 12 | 2.0% |
| B. New payee, over $500 | 400 | 62 | 330 | 35 | 10.6% |
| C. Payment at night | 450 | 9 | 380 | 0 | 0% |
| D. New device | 500 | 50 | 400 | 28 | 7.0% |
| E. Three payments in an hour | 150 | 24 | 90 | 15 | 16.7% |

Rule C looks useful in a monthly report, because it "caught" nine frauds. All nine also set off another rule. Remove C and you lose nothing.

Old rule sets can carry a lot of this weight. In a 2020 study using past payments from two online merchants, researchers [switched off about half the rules in one and about 80% in the other](https://arxiv.org/abs/2002.06075) while roughly keeping the original performance.

Check the sample size before you delete anything. If 1% of a rule's alerts were really fraud, you'd still see none in the first 100 alerts 37% of the time. After 380 alerts with none, that chance falls to about 2%.

## Three changes, step by step

1. **Remove rule C.**
2. **Split rule A.** Most of its alerts are ordinary business payments. Raise the limit to $5,000 for business accounts and keep $1,000 for personal ones.
3. **Extend rule B.** Lower the new-payee limit from $500 to $300 for personal accounts, where the fraud is.

| Per 100,000 payments | Before | After step 1 | After step 2 | After step 3 |
| --- | --- | --- | --- | --- |
| Alerts | 2,000 | 1,620 | 1,300 | 1,450 |
| Fraud caught | 140 | 140 | 138 | 152 |
| Fraud missed | 60 | 60 | 62 | 48 |
| False alerts | 1,860 | 1,480 | 1,162 | 1,298 |
| Precision | 7.0% | 8.6% | 10.6% | 10.5% |
| Recall | 70% | 70% | 69% | 76% |
| Hours at 10 minutes an alert | 333 | 270 | 217 | 242 |

It's tempting to stop at step 2, which has the lowest alert count. It also misses two more frauds. Step 3 spends about a fifth of the hours saved and catches 14 more.

## Is a rule worth its alerts?

Put a price on both sides.

**Lowest acceptable precision = cost of one false alert / average loss one catch prevents**

Say a review costs $7.50 (10 minutes at $45 an hour), and delaying a good customer costs you $10 in calls and lost goodwill. If a catch prevents a $1,800 loss on average, the lowest acceptable precision is $17.50 / $1,800, or about 1%.

The alerts dropped in step 2 were 320, with 2 frauds: 0.6%. That's under 1%, so dropping them was right. Count only staff time and the cut-off falls to 0.4%, which would have justified keeping them. The answer depends on what you believe a delayed customer costs, so agree that number with the business and write it down.

Accept lower precision where a loss is hard to recover, such as wire transfers, or where the customer is especially exposed.

## Split limits by customer, not by feeling

A limit suits a group whose normal behaviour is similar. Try these splits first:

| Split by | Because |
| --- | --- |
| Personal or business account | Normal amounts differ widely |
| Account age, under or over 90 days | New accounts have no history to compare |
| New or known payee | A known payee makes a large payment ordinary |
| Channel: branch, app, phone | Fraud methods differ |

Stop at three or four groups. With more, each one has too few fraud cases to tell a good limit from a lucky one. Never split by a personal characteristic such as nationality or age without legal advice.

## Change rules without a bad surprise

1. **Test on history.** Apply the new rule to past payments and record alerts, catches and misses.
2. **Run it silently.** The rule records what it would have done and does nothing. Many systems support this. In Stripe, for example, you [set the rule's traffic allocation to 0%](https://docs.stripe.com/radar/rules). Five weeks always includes a month end and at least two biweekly pay days.
3. **Wait for the truth.** Fraud is reported late. Look at how many days it took for 90% of last year's cases to be reported, and wait that long before you judge.
4. **Switch it on for some customers**, then all of them, with one named person able to turn it off.
5. **Check again after 30 and 90 days.** Fraudsters adjust.

There's a blind spot. You learn the outcome of payments you let through, but a blocked payment never shows whether it was good. Have an investigator confirm a random sample of blocked payments, and review a random sample of about 200 payments a month that raised no alert.

Keep a one-line record of each change: rule, old limit, new limit, reason, test result, who approved it and the date. An auditor will ask for it, and so will the next head of fraud.

## When to use machine learning

A model scores a payment on many signals at once, so it can see that a large night-time payment is normal for one customer and odd for another. It's worth considering when you have cleaned up the rules, have a good number of confirmed cases with consistent labels (several hundred is our rough guide), and still can't get precision up.

It isn't a cure for poor records. If investigators close alerts as "OK" without saying why, a model learns their habits, not fraud. Keep firm rules for legal limits and known scams, and ask for the main reasons behind each score so staff can explain a decision. The approach in [when a person should check what the AI read](/insights/human-review-document-processing) works for payments too: set the score above which a person decides.

## Canadian rules as of 24 December 2026

| Measure | Status |
| --- | --- |
| Bank Act changes: policies to detect and prevent consumer-targeted fraud, staff training, consent before certain account features are switched on, a yearly report | Passed, [listed as not in force](https://laws-lois.justice.gc.ca/eng/acts/b-1.01/nifnev.html) when we checked. The list can run some weeks behind, so look again before you rely on it |
| Regulations: [first report due 15 May 2029](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg2-eng.html), covering 2028. When a customer asks for a higher limit, it applies at once if the bank has verified who is asking, otherwise the next business day | Proposed 27 June 2026. We found no final version |
| [Consumer liability capped at $0](https://budget.canada.ca/2026/report-rapport/chap5-en.html) when someone gains unauthorized access to a bank account, unless the consumer was grossly negligent | Proposed in Budget 2026. We couldn't confirm that it's in [Bill C-43](https://www.parl.ca/legisinfo/en/bill/45-1/c-43), the budget bill at House committee in December 2026 |

These rules cover banks. A [federal credit union counts as a bank](https://laws-lois.justice.gc.ca/eng/acts/b-1.01/page-1.html) under the Act, but a provincial credit union doesn't. We found no matching provincial rule, though a search can miss one. Regulators may still expect controls: in an older notice, British Columbia's told credit unions to [keep strengthening fraud prevention, staff training and member awareness](https://www.bcfsa.ca/about-us/news/news-release/increased-vigilance-required-scams-and-fraud-grow-more-sophisticated). Ask yours.

The $0 cap is about someone else getting into the account. As described in the budget, it doesn't clearly cover a customer who was tricked into sending the money. If more of the loss does move to the institution, your average loss per case rises, the lowest acceptable precision falls, and some rules you'd drop today become worth keeping. Recording outcomes properly now also gives you the data a yearly report would need. Our article on [open banking in Canada](/insights/open-banking-canada) covers the related changes to data sharing.

For help with rule reviews or scoring, see our [finance page](/industries/finance).

## Common questions

### What is a good false positive rate for fraud alerts?

There's no standard figure that fits every institution. Work out your own lowest acceptable precision from the cost of a false alert and the average loss prevented. In our example it's about 1%, so even a rule that's wrong nine times out of ten is well worth keeping.

### How often should fraud rules be reviewed?

Check volumes weekly and review every rule each quarter, counting the fraud only it caught. Review sooner after a new scam, a new product or a jump in alerts. Give each rule an owner and an expiry date, so it has to be renewed instead of living forever.

### Should we just raise the limits to reduce alerts?

Not across the board. A higher limit cuts alerts and lets more fraud through at the same time, and you may not notice for weeks. Split the limit by customer group first, test it silently, and compare the fraud missed as well as the alerts saved.

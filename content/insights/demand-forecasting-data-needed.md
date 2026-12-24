---
title: How much sales history demand forecasting needs
description: Find out if your ERP history is long enough to forecast from, which method to try first for each type of product, and how to check the export for errors.
topic: ai
published: 2026-12-24
query: how much data is needed for demand forecasting
page: /industries/retail
image: logistics
takeaways:
  - Plan on two full years for anything seasonal. Twelve months is enough only for steady items and short forecasts.
  - Length isn't the only test. Out-of-stock weeks recorded as zero sales will pull every forecast down.
  - Judge forecasts with WAPE, which adds up the errors, instead of MAPE, which slow sellers distort.
  - If a method can't beat last year's figure or a simple average on months it hasn't seen, use the simple one.
related:
  - intermittent-demand-forecasting
  - ai-automation-roi
  - erp-or-crm-customer-data
sources:
  - Oracle, Demand plan options for demand or replenishment plans | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faurp/demand-plan-options-for-demand-or-replenishment-plans.html
  - SAP, Triple exponential smoothing in Integrated Business Planning | https://help.sap.com/docs/SAP_INTEGRATED_BUSINESS_PLANNING/feae3cea3cc549aaa9d9de7d363a83e6/a7ad8c56f225763de10000000a4450e5.html
  - Amazon Web Services, Time-series forecasting with SageMaker AI | https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-create-experiment-timeseries-forecasting.html
  - Microsoft, Overview of forecasting methods in AutoML | https://learn.microsoft.com/en-us/azure/machine-learning/concept-automl-forecasting-methods?view=azureml-api-2
  - Hyndman and Kostenko, Minimum sample size requirements for seasonal forecasting models | https://robjhyndman.com/papers/shortseasonal.pdf
  - Amazon Web Services, Handling missing values | https://docs.aws.amazon.com/forecast/latest/dg/howitworks-missing-values.html
  - Amazon Web Services, FAQs on forecasting new product demand | https://docs.aws.amazon.com/prescriptive-guidance/latest/forecast-demand-new-product/faq.html
  - Amazon Web Services, DeepAR forecasting algorithm | https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - Hewamalage and others, Forecast evaluation for data scientists | https://arxiv.org/pdf/2203.10716
  - Makridakis and others, M5 accuracy competition results | https://www.sciencedirect.com/science/article/pii/S0169207021001874
---

As a working rule, two full years of clean monthly or weekly sales is enough to start for most products, and three is better. One year works only for steady items forecast a few months ahead, because a single year can't show which peaks repeat. New and slow-selling items need a different approach, however long your records go back.

## What to use for each kind of product

Sort your products first. No single answer fits a whole catalogue.

| Product type | History you need | Try first | Measure with |
| --- | --- | --- | --- |
| Steady seller, no seasons | 12 months | Average of the last 3 to 6 months | WAPE |
| Seasonal | 24 months, ideally 36 | Same month last year, adjusted for growth | WAPE, compared with last year's figure |
| Slow mover, months with no sales | 24 months, to see enough sales | Average rate per month, then a stock rule | Stock-outs and stock held, not a percentage |
| New item | None of its own | Launch history of three to five similar items | Error against plan, checked every week |
| Hundreds of related items with prices and promotions | 24 months or more for most of them | Machine learning across all items together | WAPE by product group |

The months in this table are our working rule. The reasons follow.

## What the software makers' minimums mean in months

Vendors publish minimums, but often as formulas. Here they are for monthly sales data.

| Source | What it says | For a 3-month forecast |
| --- | --- | --- |
| [Oracle](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faurp/demand-plan-options-for-demand-or-replenishment-plans.html) | At least 12 months, 18 to 36 is best practice | 18 to 36 months |
| [SAP](https://help.sap.com/docs/SAP_INTEGRATED_BUSINESS_PLANNING/feae3cea3cc549aaa9d9de7d363a83e6/a7ad8c56f225763de10000000a4450e5.html) | Two full seasonal cycles for its seasonal smoothing method | 24 months |
| [Microsoft Azure](https://learn.microsoft.com/en-us/azure/machine-learning/concept-automl-forecasting-methods?view=azureml-api-2) | 2 x forecast length + (test rounds - 1) x gap between rounds + longest look-back + 1 | 21 months, with 3 rounds one month apart and a 12-month look-back |
| [Amazon](https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-create-experiment-timeseries-forecasting.html) | 3 to 5 past points for each future point | 9 to 15 months |

Treat Amazon's figure as a bare minimum. Nine months of sales may not include a single December, and the same page tells you to supply enough data to capture seasonal patterns. The Azure formula is the one in Microsoft's current documentation as of December 2026. The older version of the tool uses a slightly simpler formula, which also comes to 21 months here.

There's a mathematical floor too. A standard seasonal model needs [at least 17 monthly figures](https://robjhyndman.com/papers/shortseasonal.pdf) before it can be calculated at all. The authors add that this holds only when sales barely fluctuate, and that many practical problems need far more.

## Check the export before you count the years

Four years of flawed data is worth less than two clean ones. Export item code, date, quantity, order type and stock on hand, then run these checks.

| Check | How to find it | What to do |
| --- | --- | --- |
| Missing periods | Count the months per item. An item sold for three years should have 36 rows | Find out if the month had no sales or no record |
| Stock-outs shown as zero | Zero sales in a month with no stock on hand | Mark as unknown, not zero |
| Changed item codes | One item stops in the month another starts | Join the two histories |
| Returns and credits | Negative quantities | Put them against the original month |
| One-off orders | A month over three times the item's average | Confirm with sales, then set aside |
| Unit changes | A sudden jump of 6, 12 or 24 times | Convert to one unit |

Stock-outs do the most harm. Here is an example item that was out of stock for three months of the year:

40, 42, **0, 0**, 38, 44, 41, 39, **0**, 43, 40, 45

Count the zeros as demand and the average is 31 a month. Leave them out and it's 41.3. The first number is 25% too low, so you order too little, run out again and record another zero. Amazon's documentation describes this trap: a zero for an item that wasn't available [doesn't mean customers weren't interested](https://docs.aws.amazon.com/forecast/latest/dg/howitworks-missing-values.html), and filling the gap with zeros can push forecasts too low.

If your ERP doesn't keep past stock levels, start saving a daily snapshot now. It's cheap to store and very hard to rebuild later.

## Use WAPE, not MAPE

MAPE averages the percentage error of every item. WAPE adds up all the errors, then divides by total sales. The difference matters as soon as small sellers are in the mix.

| Example item | Sold | Forecast | Error in units | Error in percent |
| --- | --- | --- | --- | --- |
| A | 400 | 360 | 40 | 10% |
| B | 120 | 132 | 12 | 10% |
| C | 5 | 8 | 3 | 60% |
| D | 2 | 5 | 3 | 150% |

MAPE is the average of the last column: 58%. WAPE is 58 units of error divided by 527 sold: 11%. The first says the forecast failed and the second says it's useful, and both describe the same month. In a month with no sales, the percentage error [can't be calculated at all](https://arxiv.org/pdf/2203.10716).

WAPE has a weakness of its own. On items that rarely sell, [it can favour a forecast of zero](https://arxiv.org/pdf/2203.10716). Judge those by stock results instead.

## When a simple average is the honest choice

Don't pay for a complex model until it beats a free one. This test needs only a spreadsheet:

1. Hide the last three months of sales.
2. Forecast them with the average of the previous six months, and again with the same months a year earlier.
3. Forecast them with the method you're considering.
4. Compare WAPE, then repeat with two earlier three-month periods.

Use the more complex method only if it wins at least two of the three rounds, and by enough to change what you'd order.

Simple methods are hard to beat. In the M5 competition, run on Walmart sales data, only [7.5% of teams beat the best standard benchmark](https://www.sciencedirect.com/science/article/pii/S0169207021001874), a form of exponential smoothing, which is a weighted average that favours recent sales. The winner did beat it by 22.4%, so machine learning can pay off with many related items, rich data and skilled people. It isn't the safe default for a catalogue of 300 items and a spreadsheet.

## Forecasting items with no history

A new item borrows its history. AWS advises collecting [sales of similar products from launch to discontinuation](https://docs.aws.amazon.com/prescriptive-guidance/latest/forecast-demand-new-product/faq.html), along with product attributes and a record of promotions.

In practice, pick three to five earlier launches with the same type of buyer and price. Express each one's first 12 weeks as a share of its first-year sales, average the shares, and multiply by your first-year plan. After four weeks, replace the plan with the actual rate. Keep the first order small if the supplier allows it, because this is the least certain forecast you'll make.

For items that sell a few times a month, more history won't fix the problem. Use the sorting method in [how to forecast slow-selling stock](/insights/intermittent-demand-forecasting). To judge whether better forecasts would pay for the work, start with [the return on an AI automation project](/insights/ai-automation-roi). Our [retail page](/industries/retail) shows how the forecast links to stock, stores and orders.

## Common questions

### Is one year of sales data enough?

For steady items and a forecast of one to three months, usually yes. For seasonal items, no. One year shows each month only once, so you can't tell a yearly peak from a one-time event. With less than a year, [Oracle says](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faurp/demand-plan-options-for-demand-or-replenishment-plans.html) seasons and holidays are difficult or impossible to judge. Use a simple average and keep collecting.

### Is machine learning better than a spreadsheet forecast?

Sometimes. Amazon expects its own neural network method to [beat classical methods once you have hundreds of related items](https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html), and says the classical ones may be more accurate for a single series. With a few steady products, a spreadsheet average is easier to explain and often as good. Let the three-round test on hidden months decide.

### What accuracy should we expect?

There is no fair general figure, because it depends on volume, how far ahead you forecast and how many items you add together. High-volume groups are easier than single items in single stores. Set the target as an improvement on your own simple forecast, not as a percentage taken from a sales brochure.

### Should we use daily, weekly or monthly data?

Match how often you order. If you order monthly, monthly totals are steadier and easier to check. Use weekly data for short lead times or promotions. Store the daily detail either way, because you can always add it up but you can't split a monthly total later.

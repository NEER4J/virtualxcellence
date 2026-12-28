---
title: How to forecast slow-selling stock
description: Sort products into four demand groups with two spreadsheet formulas, choose a method for each, and see when to keep one unit or buy only to order.
topic: industries
published: 2026-12-24
query: intermittent demand forecasting
page: /industries/retail
image: warehouse-poster
takeaways:
  - Sort every product by the gap between sales and the variation in order size. Only smooth items suit the usual safety stock formula.
  - For slow items, forecast how much and how often separately, then set stock from a table of chances and not from a bell curve.
  - Take one-off large orders out of the history. In our example, one project order nearly triples the stock the usual formula asks for.
  - Stop forecasting when an item averages less than half a sale per delivery period. Decide between one unit, two units and buying to order.
related:
  - demand-forecasting-data-needed
  - ai-automation-roi
  - erp-or-crm-customer-data
sources:
  - Syntetos, Boylan and Croston, On the categorization of demand patterns | https://eprints.lancs.ac.uk/id/eprint/73095
  - Kostenko and Hyndman, A note on the categorization of demand patterns | https://robjhyndman.com/papers/idcat.pdf
  - Hyndman and Athanasopoulos, Forecasting, time series of counts | https://otexts.com/fpp3/counts.html
  - Hyndman and others, forecast package reference, May 2026 | https://cran.r-project.org/web/packages/forecast/forecast.pdf
  - Oracle, How safety stock is calculated in Replenishment Planning | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/faurp/how-safety-stock-is-calculated-in-oracle-replenishment-planning.html
  - SAP, Decision between normal and Poisson distribution | https://help.sap.com/doc/saphelp_scm700_ehp02/7.0.2/en-US/8e/2bc95360267614e10000000a174cb4/content.htm?no_cache=true
  - Winter Simulation Conference 2017, Using simulation to determine the safety stock level for intermittent demand | https://www.informs-sim.org/wsc17papers/includes/files/318.pdf
---

Don't forecast a slow seller month by month. Work out how often it sells and how many go each time, then choose a stock level from the chance of needing one, two or three units before the next delivery. If it sells less than about once every two delivery periods, skip the forecast: keep one or two, or buy to order.

## Why the usual formula goes wrong

The common safety stock formula multiplies the variation in demand by a factor from the bell curve, such as 1.65 for 95%. That fits a product that sells around 40 units every month.

A product that sells nothing in seven months out of twelve doesn't follow a bell curve. Most months are zero and a few are not. The formula squeezes those zeros and spikes into one variation figure, so its answer can land too high or too low without any warning, and one large order distorts it badly.

Large planning systems switch methods for this reason. Oracle's replenishment software uses [a Poisson formula when demand is intermittent and a normal formula when it isn't](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/faurp/how-safety-stock-is-calculated-in-oracle-replenishment-planning.html). [SAP's supply chain documentation](https://help.sap.com/doc/saphelp_scm700_ehp02/7.0.2/en-US/8e/2bc95360267614e10000000a174cb4/content.htm?no_cache=true), in an older release, draws the same line. Poisson is a way of counting rare events, and any spreadsheet has it built in.

## Sort your products with two numbers

Put 12 to 24 months of sales in columns B to M, or further, one product per row. Then calculate:

- **Average gap:** the number of months divided by the number of months with a sale. `=COUNT(B2:M2)/COUNTIF(B2:M2,">0")`
- **Size variation:** the standard deviation of the non-zero months divided by their average, then squared. `=(STDEV.P(IF(B2:M2>0,B2:M2))/AVERAGEIF(B2:M2,">0"))^2` (older versions of Excel need Ctrl+Shift+Enter)

Enter a zero in months with no sales, because blank cells aren't counted. If the item was out of stock, leave the cell blank instead: you don't know what would have sold.

| | Size variation under 0.49 | Size variation 0.49 or more |
| --- | --- | --- |
| **Gap under 1.32** | Smooth: sells most months, similar amounts | Erratic: sells most months, uneven amounts |
| **Gap 1.32 or more** | Intermittent: sells now and then, similar amounts | Lumpy: sells now and then, uneven amounts |

The cut-offs come from a 2005 study by Syntetos, Boylan and Croston, tested on [3,000 demand histories from the automotive industry](https://eprints.lancs.ac.uk/id/eprint/73095). They mark where one forecasting method starts to beat another, not where business risk changes. A later paper worked out the exact boundary and found that [a slanted line fits it better than four boxes](https://robjhyndman.com/papers/idcat.pdf). So treat an item at 1.30 and one at 1.35 as practically the same. Before you rely on the groups, check 20 products you know well and see if they land where you'd expect.

## Which method for which group

| Group | Forecast | Stock rule |
| --- | --- | --- |
| Smooth | Average of recent months | The usual safety stock formula |
| Erratic | Average of recent months, with large orders checked | Set from the largest totals you've actually seen over a delivery period |
| Intermittent | Size and gap forecast separately | Poisson table below |
| Lumpy | Remove one-off orders, then treat as intermittent | Hold for everyday buyers, buy to order for big ones |

Forecasting size and gap separately is called [Croston's method](https://otexts.com/fpp3/counts.html). You keep a running average of the order size and another of the gap, update both only when something sells, and divide one by the other. The result is a monthly rate, not a prediction for a particular month.

Croston's method runs slightly high. The usual correction multiplies the result by [1 minus half the smoothing factor](https://cran.r-project.org/web/packages/forecast/forecast.pdf). With a factor of 0.1, multiply by 0.95.

## One steady and one slow product, worked through

Both products are invented. Delivery takes two months.

| Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Steady | 42 | 38 | 45 | 40 | 44 | 39 | 41 | 46 | 37 | 43 | 40 | 45 |
| Slow | 0 | 3 | 0 | 0 | 4 | 0 | 2 | 0 | 0 | 3 | 0 | 4 |

| | Steady | Slow |
| --- | --- | --- |
| Months with a sale | 12 | 5 |
| Average gap | 1.0 | 2.4 |
| Size variation | 0.005 | 0.05 |
| Group | Smooth | Intermittent |
| Monthly rate | 41.7 | 3.2 / 2.4 = 1.33 |
| Usual formula at 95%, for two months | 90 | 7 |
| Most sold in any two months in a row | 87 | 4 |

For the steady product, the formula suggests reordering at 90 and the busiest two months took 87. That's sensible.

For the slow one, it suggests 7, though no two months in a row needed more than 4. Neither number settles it. Customers order two to four units or nothing, which isn't a smooth spread around an average, and five orders are a thin history. Count orders instead. Five a year is 0.83 per delivery period, which means about a 20% chance that two or more arrive before the next delivery. Whether to hold stock for that second order is a cost decision, and the next section lets you make it.

Now suppose the order in month 10 was 20 units for a single project. Size variation jumps from 0.05 to 1.04, the product becomes lumpy, and the formula asks for 19. You'd hold 19 units for customers who buy three or four at a time, and still run short if the project buyer came back for 20. Take that order out and handle it by quotation.

## How many units to keep

Use this table when customers usually buy one unit at a time and you reorder each time one sells. Multiply your monthly rate by the delivery time in months to find the row. The cells show the share of customers you could serve from stock.

| Average sales during one delivery period | Keep 1 | Keep 2 | Keep 3 | Keep 4 |
| --- | --- | --- | --- | --- |
| 0.1 | 90% | 99%+ | 99%+ | 99%+ |
| 0.25 | 78% | 97% | 99%+ | 99%+ |
| 0.5 | 61% | 91% | 99% | 99%+ |
| 1.0 | 37% | 74% | 92% | 98% |
| 2.0 | 14% | 41% | 68% | 86% |

To fill in other values: `=POISSON.DIST(units-1, average, TRUE)`.

If customers buy several at a time, use orders per delivery period instead of units and multiply the answer by the usual order size. For the slow product above, at 0.83 orders and 3.2 units an order:

| Stock for | Units, rounded up | Share of orders served |
| --- | --- | --- |
| One order | 4 | 43% |
| Two orders | 7 | 80% |
| Three orders | 10 | 95% |

This assumes sales arrive independently. If one customer buys on a schedule, ask for the schedule.

For expensive items where a mistake matters, simulate instead: draw delivery periods at random from your own history a few thousand times and count how often each stock level runs out. A [2017 conference paper](https://www.informs-sim.org/wsc17papers/includes/files/318.pdf) found simulation much more accurate than the standard calculation, though it studied only three products.

## When to stop forecasting

Below an average of 0.5 per delivery period, better forecasting changes little: the answer is one unit, two or none. Decide with money.

**Sales a year needed to justify one unit = yearly cost of holding it / margin lost when a customer won't wait**

| Example item | Cost | Holding cost at 25% | Margin per sale | Sales needed a year | Actual sales | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| Pump seal | $40 | $10 | $25 | 0.4 | 2 | Keep one |
| Control board | $400 | $100 | $120 | 0.8 | 1 | Keep one, review yearly |
| Gearbox | $4,000 | $1,000 | $600 | 1.7 | 1 | Buy to order |

Replace the 25% with your own figure for finance, space, damage and items that go out of date.

Override the sum in two cases. Keep a spare when its absence would stop a customer's plant or break a contract. Keep none when a replacement model is due or the item expires, however good the sum looks.

Repeat the sorting twice a year, because products move between groups as they age. If your history is short or full of stock-outs, fix that first with the checks in [how much sales history forecasting needs](/insights/demand-forecasting-data-needed). To put a value on the cash released, use the method in [how to work out the return on an automation project](/insights/ai-automation-roi). If you'd like these rules connected to live stock and ordering, see our [work for retailers](/industries/retail).

## Common questions

### How do I set a reorder point for spare parts?

Multiply average monthly use by the delivery time in months, then read the stock level from a Poisson table at the service you want. A part used 0.5 times per delivery period needs two units for about 91%. For parts that stop production, choose by the cost of the stoppage, not by a percentage.

### What do ADI and CV2 mean?

ADI is the average gap between periods with a sale. CV2 is the squared variation in order size, ignoring the periods with none. Together they place a product in one of four groups: smooth, erratic, intermittent or lumpy. The usual cut-offs are 1.32 and 0.49.

### Does machine learning help with slow sellers?

Rarely for a single product, because five sales a year is too little to learn from. It can help when many similar products are modelled together with extra information, such as the number of machines in use that need the part. Try the sorting table and Poisson rule first. They cost an afternoon.

### Should I use weeks or months?

Use months, or your ordering cycle if it's longer. The group depends on the period: a product that sells every month can look intermittent by week. Choose one period for the whole range, or the groups won't be comparable.

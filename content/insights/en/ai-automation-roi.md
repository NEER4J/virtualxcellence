---
title: How to calculate ROI on an AI automation project
description: Copy a worked AI business case that a finance director will accept, see what the vendor version leaves out, and set the point at which you'd stop.
topic: ai
published: 2026-12-24
query: how to calculate ROI of AI automation
page: /lab
image: planning
takeaways:
  - Use the ordinary formula: benefits minus costs, divided by costs, over three years. The argument is always about what goes in.
  - Count an hour as money only when a post isn't filled, overtime stops or an outside bill falls.
  - In the invented example here, the vendor's version shows a 348% return and the version finance would sign shows 2%.
  - Turn the case into one break-even number, such as minutes saved per order, and test it in the pilot.
related:
  - invoice-processing-automation-cost
  - ai-agent-running-cost
  - software-adoption-plan
sources:
  - UK Government Efficiency Framework | https://www.gov.uk/government/publications/the-government-efficiency-framework/the-government-efficiency-framework--2
  - UK Digital and Data Benefits Framework, 2026 | https://www.gov.uk/government/publications/digital-and-data-benefits-framework/digital-and-data-benefits-framework
  - Brynjolfsson, Li and Raymond, Generative AI at Work, Quarterly Journal of Economics | https://academic.oup.com/qje/article/140/2/889/7990658
  - METR, early-2025 AI and experienced developers | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
  - METR, February 2026 update on that research | https://metr.org/blog/2026-02-24-uplift-update/
---
ROI on AI automation is the money it saves or earns, minus everything it costs, divided by everything it costs. Use three years. What decides the answer is which hours you count as money, how much of the work really goes through the system, and whether you've added back checking time, internal effort and a contingency.

**ROI = (three-year benefits − three-year costs) ÷ three-year costs**

Below, one project goes through that formula twice.

## The project

A distributor receives 3,000 emailed customer orders a month. Staff key each one into the ERP in 10 minutes, at a full cost of C$42 an hour. A supplier offers to automate it for C$80,000, plus C$24,000 a year to run. All the figures are invented for this example, in Canadian dollars.

**The vendor's version.** The system handles 90% of the work, saving 450 hours a month. That's $226,800 a year from day one, or $680,400 over three years, against $152,000 of cost. The return is 348% and payback takes under five months.

Nothing in that arithmetic is wrong. It just leaves things out.

## What a finance director will change

| Line | Vendor version | Finance version | Why |
| --- | --- | --- | --- |
| Orders that go through the system | 36,000 a year, 90% of the work | 27,000 a year | Phone orders, odd formats and customers with special terms stay manual |
| Minutes saved per order | 10 | 7 | A person still checks some orders and fixes the ones that fail |
| Hours freed per year | 5,400 | 3,150 | The two lines above, multiplied |
| Share that becomes cash | 100% | 60% | One post left unfilled and some overtime stopped |
| Yearly cash benefit | $226,800 | $79,380 | 1,890 hours × $42 |
| Months of benefit in three years | 36 | 30 | Six months to build and settle in |
| Build | $80,000 | $104,000 | 30% contingency |
| Your own staff's time | Not mentioned | $12,600 | 300 hours of testing, training and decisions |
| Running cost per year | $24,000 | $31,200 | The same contingency |
| **Three-year benefit** | **$680,400** | **$198,450** | |
| **Three-year cost** | **$152,000** | **$194,600** | Running cost for 30 months |
| **ROI** | **348%** | **2%** | |

The second version barely breaks even, about 35 months after the project starts, and the discount rate your finance team applies will probably push it below zero. That doesn't make it a bad project. It means the case has to rest on something other than saved minutes, or the scope has to change.

## Decide which hours are money

The UK government's efficiency rules draw the line clearly. A saving is [cash-releasing](https://www.gov.uk/government/publications/the-government-efficiency-framework/the-government-efficiency-framework--2) if it can lead to a direct cut in spending. If staff simply get more done for the same budget, the benefit is real, but it isn't cash.

Put every freed hour in one of three groups:

1. **Cash.** A leaver isn't replaced, overtime stops, a temp contract ends, an outsourcing bill falls. Name the budget line and the month.
2. **Growth without hiring.** You were going to add a person next year and now won't. Count it only if the hire was already in the plan.
3. **Capacity.** People have more time. Describe what they'll do with it and leave it out of the ROI.

In the example, 1,260 hours a year land in the third group. At $42 they'd be worth $52,920, so expect the longest argument here. If every freed hour became cash, the finance version's return would be 70% instead of 2%.

## Take your savings figure from a stopwatch

People misjudge how much AI helps them. In [a 2025 trial of 16 experienced software developers](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), tasks took 19% longer with AI tools, yet the developers believed afterwards that they'd been 20% faster. In February 2026 the researchers said that result was out of date: newer tools [probably do speed developers up, but they can't say reliably by how much](https://metr.org/blog/2026-02-24-uplift-update/). So don't quote the 19%. The gap between feeling and measurement is the part to remember.

Averages mislead too. A study of 5,172 customer support agents found AI help raised [issues resolved per hour by 15% on average](https://academic.oup.com/qje/article/140/2/889/7990658). Newer staff gained most and experienced staff gained little. If your team is experienced, a published average is probably too generous.

## Add a contingency you can defend

"We added 30%" sounds arbitrary until you can say where it came from. The UK's 2026 [Digital and Data Benefits Framework](https://www.gov.uk/government/publications/digital-and-data-benefits-framework/digital-and-data-benefits-framework) starts from upper limits of 200% added to costs and 54% taken off benefits, then reduces both as risks are dealt with. In its worked example, the adjustments end at 28.6% on costs and 7% on benefits.

So 30% on cost is close to where that example finishes, after its risks have been managed. It isn't a pessimist's number. If you have no process owner, no sample data and no quote for the ERP connection, use more.

## Set the point where you'd stop

Rearrange the formula to find what the project needs to survive:

**Break-even minutes = yearly cost ÷ (orders a year × wage per minute × cash share)**

Here the yearly cost is $194,600 ÷ 2.5 years = $77,840. Divide that by 27,000 orders × $0.70 × 60%, and each order must save 6.9 minutes. The plan says 7. One slow month would sink it.

That gives you a rule for the pilot:

- **7.9 minutes or more** (15% above break-even): go ahead.
- **Between 6.9 and 7.9:** go ahead only with a change to scope, price or staffing that restores the margin.
- **Under 6.9:** stop, and write down why.

Agree these numbers before the pilot starts, along with [the other decisions a pilot needs](/insights/before-you-start-an-ai-pilot). It's much harder once people have grown fond of the system.

## How to present it

Show both versions side by side on one page. Lead with the cash figure, list capacity and quality gains separately without adding them in, and state the single assumption that matters most. A finance director who finds the weak spot unaided will wonder what else is hidden.

The before-and-after calculator in our [Innovation Lab](/lab#impact) works out the monthly difference from your own volumes and times, and says so when a process wouldn't pay. For the running-cost line, use the [monthly cost sheet for an AI agent](/insights/ai-agent-running-cost).

## Common questions

### Do time savings count as savings?

Only when spending falls or a planned hire is cancelled. Otherwise the time is extra capacity, which can still be worth having: faster replies, fewer errors, a backlog cleared. Report it in hours next to the ROI, with a sentence on what the team will do with it.

### What costs do AI business cases usually leave out?

Checking and correcting the output, your own staff's time for testing and training, support after launch, retesting when the AI model changes, and fees that grow with usage. In the example above, internal time and contingency added about C$55,000 over three years.

### What is a good payback period for AI automation?

There's no reliable public figure, and vendor examples are chosen to flatter. Set your own limit. A sensible one is shorter than the time until you expect to replace the system it connects to, because the integration will need rebuilding then.

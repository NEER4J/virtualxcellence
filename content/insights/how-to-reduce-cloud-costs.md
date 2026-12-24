---
title: How to reduce cloud costs in 30 days, in the right order
description: A four-week plan to cut a cloud bill without breaking anything, with the arithmetic for schedules and discounts, an owner per step and what to leave alone.
topic: cloud
published: 2026-12-24
query: how to reduce cloud costs
page: /services/cloud-infrastructure
image: tower
takeaways:
  - Work in this order. Find what you pay for, delete what nobody uses, schedule what sleeps, resize what's too big, and only then buy a discount.
  - A test server that runs 50 hours a week instead of 168 costs about 70% less to run, but its disks still bill around the clock.
  - A commitment with a 28% discount loses money once you use less than 72% of it. The break-even is always 100% minus the discount.
  - Never delete on sight. Stop it, snapshot it, wait two weeks, then remove it.
related:
  - cloud-migration-cost-estimate
  - how-to-set-rto-and-rpo
  - windows-server-2016-end-of-support
  - ai-agent-running-cost
sources:
  - AWS, Tips for right sizing | https://docs.aws.amazon.com/whitepapers/latest/cost-optimization-right-sizing/tips-for-right-sizing-your-workloads.html
  - AWS, The State of Cost Efficiency Report | https://aws.amazon.com/blogs/aws-cloud-financial-management/the-aws-state-of-cost-efficiency-report/
  - AWS, Savings Plans user guide | https://docs.aws.amazon.com/pdfs/savingsplans/latest/userguide/savingsplans.pdf
  - Microsoft, FinOps best practices for storage | https://learn.microsoft.com/en-us/cloud-computing/finops/best-practices/storage
  - Microsoft, Exchanges and refunds for Azure reservations | https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/exchange-and-refund-azure-reservations
  - FinOps Foundation, Rate optimization | https://www.finops.org/framework/capabilities/rate-optimization/
---

Cut the bill in five steps, lowest risk first: find what you're paying for, delete what nobody uses, switch off test systems at night, shrink oversized servers, and commit to a discount last. The first four fit in 30 days. Doing the discount first feels quicker, but it locks in payment for the waste you were about to remove.

AWS warns its own customers about this. Buy commitments before resizing and you [lock a discount onto oversized capacity](https://aws.amazon.com/blogs/aws-cloud-financial-management/the-aws-state-of-cost-efficiency-report/), so later resizing frees up commitment and leaves the bill where it was.

## Week 1: find out whether the jump is a step or a slope

Open the cost tool from your provider and chart the last 90 days by day, grouped by service. The shape tells you who to call.

- **A step** (flat, then suddenly higher) means somebody changed something on that date. Find the change before you do anything else.
- **A slope** (a little more every week) is usually storage, snapshots or logs that nobody ever deletes.
- **A flat line through weekends** means nothing is being switched off. If the office is closed and Sunday costs as much as Tuesday, week 3 will be your best week.

Then regroup by account or project and give every line above 1% of the bill a named owner. Lines nobody claims go on the deletion list. Change nothing yet.

## Week 2: delete, but stop and copy first

This is the quickest saving, but [deleting a disk can't be undone](https://learn.microsoft.com/en-us/azure/advisor/advisor-reference-cost-recommendations), so put a waiting period in front of it. Tag the item, stop or detach it, take a snapshot, and wait 14 days. If nobody shouts, remove it. What you tag in week 2 is off the bill by day 30.

Look for these first:

- **Disks left behind by deleted servers.** Microsoft warns that when a virtual machine goes, its [managed disks may stay and keep costing money](https://learn.microsoft.com/en-us/cloud-computing/finops/best-practices/storage).
- **Logs with no end date.** On AWS, CloudWatch logs are [kept indefinitely by default](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html). Set a retention period that your auditors and security team agree with.
- **Old snapshots, idle load balancers and abandoned test environments.**

## Week 3: switch off test systems outside office hours

A week has 168 hours. A test server that runs ten hours a day, five days a week, runs for 50.

**Saving on running cost = 1 − (hours on ÷ 168) = 1 − (50 ÷ 168) = 70%**

AWS uses [the same 50-hour example and the same 70%](https://docs.aws.amazon.com/whitepapers/latest/cost-optimization-right-sizing/tips-for-right-sizing-your-workloads.html). Three details decide whether you really get it:

1. **Disks still bill.** The 70% applies to the server, not to storage attached to it.
2. **On Azure, "off" has two meanings.** An answer on Microsoft's support forum explains the trap: a machine shut down from inside Windows shows as Stopped and is [still billed for](https://learn.microsoft.com/en-us/answers/questions/574969/whats-the-difference-between-deallocated-and-stopp). It has to show as "Stopped (deallocated)".
3. **Some databases wake themselves.** Amazon RDS lets you stop a database for [seven days at most](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html), then starts it again. Use a schedule that repeats, not a one-time stop.

Give developers a button that turns a system back on for two hours. Without one, somebody will disable the schedule the first time they work late, and it won't come back.

## Week 4: resize one step at a time

Pull four weeks of processor and memory use, not one, so that a month-end peak is in the sample. AWS suggests looking at servers whose peak processor and memory use [stayed under 40% over four weeks](https://docs.aws.amazon.com/whitepapers/latest/cost-optimization-right-sizing/tips-for-right-sizing-your-workloads.html). Move each one down a single size, in a maintenance window because it needs a restart, and watch it through one busy period before touching it again.

## What the four weeks are worth: an example

These are invented figures for a company spending CAD 40,000 a month, with savings rounded to the nearest hundred. Replace them with yours.

| Step | Working | Monthly saving |
| --- | --- | --- |
| Delete | Loose disks 900, idle network items and logs 600, dead test servers 1,000 | 2,500 |
| Schedule | 7,000 of test servers left, 80% can sleep: 5,600 × 70% | 3,900 |
| Resize | 6,000 of production servers move down to half the price | 3,000 |
| **Bill at day 30** | 40,000 − 9,400 | **30,600** |
| Commit, later | 70% of the remaining 13,000 of production servers, at 28% off | 2,500 |

Suppose this company had bought first and covered all CAD 16,000 of production servers for three years at 28% off. It would pay 11,520 a month for them whatever happened. After resizing, it needs only 13,000 worth, which would cost 9,360 at the same discount. Unless other servers can use the surplus, that's CAD 2,160 a month for nothing, or close to CAD 78,000 over the term.

## After day 30: commit only to what never moves

A commitment swaps a lower price for a promise to pay a fixed amount per hour for one or three years. You pay it whether you use it or not, so there's a level of use below which you'd have been better off without it.

**Break-even use = 100% − discount**

| Discount offered | Loses money if you use less than | Months of full use to pay back a 1-year plan | Same, 3-year plan |
| --- | --- | --- | --- |
| 20% | 80% | 9.6 | 28.8 |
| 28% | 72% | 8.6 | 25.9 |
| 40% | 60% | 7.2 | 21.6 |
| 55% | 45% | 5.4 | 16.2 |

Now apply that to the servers from week 3. They run 30% of the time, so a commitment would need a discount above 70% to beat simply switching them off. Never cover a scheduled server.

AWS suggests waiting until your hourly spend has [held steady for 30 to 60 days](https://docs.aws.amazon.com/prescriptive-guidance/latest/optimize-costs-microsoft-workloads/savings-plans.html) before buying, and covering only the steady part of it, with 75% as an example. Buy in small slices a quarter apart, so they don't all expire on the same day.

Check the exit before you sign. As of December 2026:

- AWS Savings Plans [can't be cancelled](https://docs.aws.amazon.com/pdfs/savingsplans/latest/userguide/savingsplans.pdf), with one exception. A plan of USD 100 an hour or less can be [returned within seven days](https://aws.amazon.com/about-aws/whats-new/2024/03/aws-7-day-window-return-savings-plans/), but only in the calendar month you bought it, and the number of returns is limited.
- Azure savings plans [can't be cancelled or refunded](https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-overview). Azure reservations can, up to [USD 50,000 in any 12 months](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/exchange-and-refund-azure-reservations). Microsoft charges no early termination fee for this at present but says it might later.
- Google Cloud commitments [can't be cancelled after purchase](https://docs.cloud.google.com/compute/docs/instances/signing-up-committed-use-discounts).

## Give each step one owner

| Step | Who does it | Who approves | How to undo it |
| --- | --- | --- | --- |
| Find | IT lead with someone from finance | Nobody, it's read-only | Not needed |
| Delete | IT lead | The system's business owner | Restore the snapshot |
| Schedule | Development lead | Development lead | Turn the schedule off |
| Resize | Whoever runs the system | The business owner, for the restart | Move back up a size |
| Commit | IT lead proposes | CFO | Usually none |

## Leave these alone

Some things look like waste and aren't. Standby systems for disaster recovery are idle on purpose, so check them against your [recovery time targets](/insights/how-to-set-rto-and-rpo) before you touch them. Month-end servers look asleep for three weeks out of four, and year-end ones for most of the year. Backups, audit logs and licence servers cost little and hurt a lot when they vanish. And an old server that's about to be replaced, such as one caught by the [Windows Server 2016 deadline](/insights/windows-server-2016-end-of-support), isn't worth resizing twice.

If you'd rather have someone work through the list with your team, that's part of our [cloud infrastructure service](/services/cloud-infrastructure).

## Common questions

### Why is my cloud bill suddenly so high?

Look at the daily chart. A sudden step points to one change: a new environment, a copy job, a trial that became permanent. A gradual climb points to storage, snapshots and logs. If the increase came after a move from your own servers, compare it with the [original migration budget](/insights/cloud-migration-cost-estimate), including the period when you paid for both.

### Will a budget alert stop us overspending?

No. On Azure, a budget sends a message when you cross a threshold, but [resources aren't affected and spending isn't stopped](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets). Set alerts at 50%, 80% and 100% of the month's plan, send them to the owner of that system, and agree in advance who may switch things off.

### Should we commit for one year or three?

Start with one. The FinOps Foundation suggests commitments that [break even within nine months](https://www.finops.org/framework/capabilities/rate-optimization/). By the formula above, a one-year plan passes with a 25% discount, while a three-year plan would need 75%. Three years suits a system you're certain to keep, unchanged, in the same cloud.

### Who should own the cloud budget?

The team that can change the spending. Finance sets the total and reports against it, but only the people running a system know what can sleep or shrink. Give each system's owner a monthly number, and give one person the discounts, because those are bought across the whole company.

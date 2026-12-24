---
title: "Cloud migration rollback plan: set the point of no return"
description: A one-page rollback plan for a migration weekend, with a formula for the latest safe time to turn back, trigger thresholds and a worked timeline.
topic: cloud
published: 2026-12-24
query: cloud migration rollback plan
page: /services/cloud-infrastructure
image: summit
takeaways:
  - Latest rollback time = end of the outage window, minus the rollback duration you measured in rehearsal, minus checks, minus a margin.
  - There are two points of no return. One is on the clock. The other is the first new record saved in the new system.
  - Keep users out until the go decision is made, so the easy way back stays open for as long as possible.
  - Name one person who decides, and agree the triggers before the weekend starts.
related:
  - cloud-migration-cost-estimate
  - how-to-set-rto-and-rpo
  - rewrite-vs-modernize-legacy-application
sources:
  - AWS, Cutover stage | https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html
  - AWS, Migration rollback strategies | https://aws.amazon.com/blogs/migration-and-modernization/migration-rollback-strategies-when-your-migration-doesnt-go-as-planned/
  - AWS, Rolling back from a migration with AWS DMS | https://aws.amazon.com/blogs/database/rolling-back-from-a-migration-with-aws-dms/
  - Microsoft, Execute your n-tier workload migration | https://learn.microsoft.com/en-us/azure/migration/migrate-n-tier-from-on-premises-3-execute
  - Microsoft, Azure Catalyst (formerly Azure Migrate) common questions | https://learn.microsoft.com/en-us/azure/migrate/common-questions-server-migration?view=migrate-classic
  - Microsoft, Cutover strategy for Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy
  - Microsoft, Zero-downtime migration to AKS | https://learn.microsoft.com/en-us/azure/aks/zero-downtime-migration
---

A rollback plan states who can call off a migration, what would make them do it, and the last moment when turning back still works. Find that moment with one sum: the end of your outage window, minus the time a rollback took in rehearsal, minus time for checks, minus a margin. After that time you fix problems in the new environment instead.

## Work out the latest rollback time

**Latest rollback time = end of window − tested rollback duration − checks − margin**

Say the window runs from Friday 18:00 to Monday 06:00. In rehearsal, returning to the old servers took five hours. Checking them takes two. You add three hours as a margin.

Monday 06:00 − 5 h − 2 h − 3 h = **Sunday 20:00**.

At 20:00 on Sunday someone must say "go" or "back". Not deciding counts as a decision, because each hour of delay eats the margin.

The formula only works if the rollback duration was measured. An estimate made in a meeting is usually the restore time alone and leaves out finding people, switching traffic and testing. If you haven't rehearsed, double the estimate, and accept that the real figure is unknown.

## There are two points of no return

The clock gives you the first one. New data gives you the second, and it can arrive earlier.

Until someone saves a new record in the new system, going back is simple. AWS's guidance says it can be [as simple as restarting the old servers and redirecting traffic](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html). Once customers have placed orders in the new system, the old database is out of date, and turning back means carrying those orders with you or losing them.

Microsoft is stricter still. After the new environment accepts live entries, the old one [shouldn't take traffic again](https://learn.microsoft.com/en-us/azure/migration/migrate-n-tier-from-on-premises-3-execute) unless a tested procedure has brought it fully up to date.

The practical rule follows from that. Keep users and automatic feeds out until the go decision, and record the exact time of the first live entry. Watch for quiet writers: overnight jobs, web orders, scanners and partner feeds don't know it's a migration weekend.

## Write the plan on one page

Copy this and fill in the right-hand column. If it won't fit on a page, people won't use it at 3 a.m.

| Item | Example entry |
| --- | --- |
| Decision maker, and a deputy | Head of operations; deputy is the finance director |
| Who advises | Migration lead, database lead, one business tester |
| Outage window | Friday 18:00 to Monday 06:00 |
| Measured rollback time | 5 h, rehearsed on 12 March |
| Latest rollback time | Sunday 20:00 |
| Checkpoints | Saturday 08:00, Saturday 20:00, Sunday 12:00, Sunday 20:00 |
| Steps to go back | Stop new servers, redirect traffic, start old servers, run checks |
| How we prove the old system is healthy | Ten test transactions, last invoice number, stock total |
| Who tells staff and customers | Communications lead, using two messages written in advance |
| What happens to new data | None expected before go. After go, use the method chosen below |

Give the decision to a business person who can weigh a late opening against a risky one. After a long night, it's easy for an engineer to believe the fix is an hour away.

## Agree the triggers in advance

Vague triggers start arguments. Attach a number and an action to each.

| What happens | Threshold in this example | Action |
| --- | --- | --- |
| Data copy runs late | Over 4 hours behind at any checkpoint | Decision maker reviews, may roll back early |
| Record counts or totals don't match | Any unexplained difference in money or stock | Stop. No go until explained |
| A key process fails testing | Orders, invoices or payroll fail, and no cause is found in 60 minutes | Roll back |
| Pages or reports are slow | Over twice the old time for main screens | Fix forward if the cause is known |
| Minor faults | A workaround exists and under 5 percent of staff are affected | Go, and log the fault |

The 60-minute limit matters most. AWS recommends a fixed time for diagnosis: if the team [can't state the problem and the fix](https://aws.amazon.com/blogs/migration-and-modernization/migration-rollback-strategies-when-your-migration-doesnt-go-as-planned/) inside it, roll back. The exact length is less important than having one.

## A worked weekend

| Time | What happens |
| --- | --- |
| Two weeks before | Full rehearsal, including the way back. Record the times |
| Wednesday | Shorten the time that address records are remembered |
| Friday 18:00 | Block entry to the old system. Take a final backup |
| Saturday 08:00 | Checkpoint: is the copy complete? |
| Saturday 20:00 | Checkpoint: do totals match? |
| Sunday 12:00 | Checkpoint: have business testers signed off? |
| Sunday 20:00 | **Go or back** |
| Monday 06:00 | Open to users. Record the first live entry |
| Monday 10:00 | Last point at which staff could retype the morning's orders |

The Wednesday step is easily forgotten. Computers remember the old address for a set time, so shorten it [24 to 48 hours ahead](https://learn.microsoft.com/en-us/azure/aks/zero-downtime-migration). Otherwise some users will keep reaching the wrong system in either direction.

Microsoft's guidance for Dynamics 365 projects suggests practising in a test environment with [the same data, tools, people and timing](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy). Rehearse the return trip as well. It's the half that gets skipped when time is short.

## When users have already entered new data

This is the hard case. Choose the method before the weekend, because the better ones need building in advance.

| Method | Suits | Catch |
| --- | --- | --- |
| Retype the new entries | Low volumes and a short time live | The limit arrives within hours |
| Copy changes back to the old database continuously | Orders, finance, anything busy | Must be built and tested beforehand |
| Copy changes to a fresh database on the old platform | Systems where the original must stay untouched | One more environment to run |
| Don't go back, fix forward | The old system is no longer usable | You need strong support on hand |

AWS explains the [database versions of these options](https://aws.amazon.com/blogs/database/rolling-back-from-a-migration-with-aws-dms/), including the main weakness of copying back: the return path is hard to test until the new system is live.

Retyping has a limit you can calculate. Suppose 90 orders arrive each hour and each takes four minutes to retype. Every hour live creates six hours of typing. With eight people, four hours live means three hours of work for everyone. That's why the timeline sets a second deadline at Monday 10:00. After that, this company fixes forward.

## Know what your migration tool can't do

Don't assume there is an undo button. Microsoft's tool for moving servers is Azure Catalyst, called Azure Migrate until recently. Its FAQ says that once a final migration is complete and the source machine is shut down, [you can't roll back to your own premises](https://learn.microsoft.com/en-us/azure/migrate/common-questions-server-migration?view=migrate-classic). Your way back is the old server itself, untouched and ready to start.

So leave it alone. Don't wipe disks, end leases or cancel licences during the weekend.

## When a full rollback plan is too much

An internal system used by ten people, where a day's outage is a nuisance, needs a backup, a named decision maker and a phone number. Save this level of planning for systems that take money, ship goods, pay people or hold records you must keep. Your [recovery targets for each system](/insights/how-to-set-rto-and-rpo) tell you which those are. The overlap period also costs money, which belongs in the [migration budget](/insights/cloud-migration-cost-estimate).

Planning and rehearsing cutovers is part of our [cloud infrastructure service](/services/cloud-infrastructure).

## Common questions

### How long should we keep the old environment?

Until checks are finished and the business has been through one full cycle, which for most companies means a month-end close. Keep it switched off or read-only so nobody enters data by accident. Budget for that overlap from the start, and give the shutdown a date and an owner so it doesn't drift.

### When is fixing forward better than rolling back?

When the cause is known, the fix is short, few people are affected, or live data has already built up beyond what you could carry back. Rolling back is better when the fault is serious and unexplained and the latest rollback time hasn't passed. Decide by those tests, not by how tired or hopeful the team is.

### Who should make the go or no-go decision?

One named business leader, advised by the technical leads, with a deputy who has the same authority. A committee is slow at midnight. The project manager shouldn't decide alone, since they carry the pressure to finish. Write the name in the plan and check that the person will be awake and reachable at every checkpoint.

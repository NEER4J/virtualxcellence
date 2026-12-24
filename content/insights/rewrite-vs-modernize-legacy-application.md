---
title: "Rewrite or modernize a legacy application: how to decide"
description: Score your old system on ten questions, compare five-year costs and set stop conditions, so you can choose to retain, move, improve or replace it.
topic: software
published: 2026-12-24
query: rewrite vs modernize legacy application
page: /solutions/digital-engineering-cloud
image: coffee
takeaways:
  - Score two things separately, how badly the business needs change and how sound the system is. The pair points to one of four routes.
  - Price the cost of keeping the system first. Without it, every other option looks expensive.
  - Improving in stages is the safer default when the system must change and can still be modified.
  - Approve a full rewrite only with written stop conditions, including working software in users' hands within six months.
related:
  - software-maintenance-cost
  - replace-microsoft-access-database
  - integrate-legacy-system-without-api
sources:
  - Microsoft, Strangler Fig pattern | https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig
  - Microsoft, The 6 Rs of application modernization | https://learn.microsoft.com/en-us/azure/app-modernization-guidance/plan/the-6-rs-of-application-modernization
  - Microsoft, Select your cloud migration strategies | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/adopt/migrate-or-modernize
  - Martin Fowler, Strangler Fig | https://martinfowler.com/bliki/StranglerFigApplication.html
  - McKinsey, Delivering large-scale IT projects | https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/delivering-large-scale-it-projects-on-time-on-budget-and-on-value
  - Oracle, Modernization business benefits | https://docs.oracle.com/en/cloud/foundation/cloud_strategy/modernization/benefits.html
  - 18F, Questions to ask | https://guides.18f.gov/derisking/state-field-guide/questions-to-ask/
---

Rewrite a legacy application only when the business needs it to change and the system can no longer be changed at a sensible price. If it needs to change and still can, improve it in stages. If it does its job but sits on failing technology, move it. If neither problem is pressing, leave it alone and look again in a year.

## Score the system on ten questions

Most arguments about old software mix up two separate matters: whether the business needs something different, and whether the software is in poor shape. Score them apart. Give each question 0 for no, 1 for partly and 2 for yes.

**Need for change**

1. Do changes the business asks for wait more than three months because of this system?
2. Does it block a sale, a customer requirement or a legal duty?
3. Do staff keep spreadsheets or retype data to get around it?
4. Will the process it supports look different in three years?
5. Do other systems need data from it that it can't supply?

**Weakness of the system**

6. Is any part of it past vendor support, or due to be within 18 months?
7. Are there fewer than two people who can change it safely?
8. Is the source code missing, incomplete or impossible to build from scratch?
9. Do small changes often break something unrelated?
10. Did it stop work more than twice in the last year?

Then read the result from this grid.

| | Weakness 0 to 4 | Weakness 5 to 10 |
| --- | --- | --- |
| **Need for change 0 to 4** | **Retain.** Patch it, document it, review yearly | **Move.** Put the same software on supported technology |
| **Need for change 5 to 10** | **Improve in stages.** Replace one function at a time | **Replace.** Look for a product to buy before planning a build |

The cut-off is a judgement, not a research finding. If either score is 4, 5 or 6, price both neighbouring options. Have two people score separately, one from the business and one from IT. Where they differ by two points on a question, you've found something to discuss.

## What the technical words mean for your budget

Suppliers use a set of terms beginning with R. Microsoft's [short definitions](https://learn.microsoft.com/en-us/azure/app-modernization-guidance/plan/the-6-rs-of-application-modernization) are a fair reference.

| Term | In plain words | Fits when |
| --- | --- | --- |
| Rehost | Same software, new server | The hardware or data centre is the problem |
| Replatform | Same software, some parts swapped, such as a managed database | Upkeep is the problem |
| Refactor | Rework the code without changing what it does | Changes are slow and risky |
| Rebuild | Write it again | Improving it would cost more than it returns |

Two cautions. Microsoft advises rehosting only when you're confident the system will [stay as it is for at least two years](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/adopt/migrate-or-modernize), otherwise you may do the work twice. And refactoring on its own is a hard sell: Oracle's planning guide says it can be [very difficult to cost justify](https://docs.oracle.com/en/cloud/foundation/cloud_strategy/modernization/benefits.html) at the business level. Users see nothing new, so attach it to changes they want.

## Put a yearly price on doing nothing

"Technical debt" is hard to approve because it sounds like an IT complaint. These lines turn it into money.

**Yearly cost of keeping it = support hours x rate + licences and hosting + (outage hours x cost per hour) + (workaround hours x wage)**

In this invented example, support costs C$60,000 and licences and hosting C$35,000. The system is down 30 hours a year at C$1,500 an hour, which is C$45,000. Staff spend 20 hours a week on workarounds for 48 weeks at C$45, which is C$43,200. The total is C$183,200 a year.

Now compare the routes over five years. The example assumes that running costs settle at C$143,200 a year after a move, C$95,000 after staged improvement and C$105,000 after a rebuild. With a move or a rebuild, the old system's full cost continues until the work is finished. Staged improvement delivers a third of its saving at the end of each of its three years.

| Route | One-time cost | Running cost, 5 years | Total |
| --- | --- | --- | --- |
| Retain | None | C$916,000 | C$916,000 |
| Move, over 1 year | C$90,000 | C$756,000 | C$846,000 |
| Improve in stages, over 3 years | C$420,000 | C$651,000 | C$1,071,000 |
| Rebuild, over 2 years | C$700,000 | C$681,000 | C$1,381,000 |
| Rebuild, 45 percent over budget | C$1,015,000 | C$681,000 | C$1,696,000 |

On cost alone, moving wins and rebuilding loses. The case for bigger change must therefore rest on what the business gains, so put a number on that too.

Improving in stages costs C$155,000 more than retaining over the five years. If benefits start in year two, faster changes need to be worth about C$39,000 a year for the four remaining years. The rebuild costs C$465,000 more and delivers nothing until year three, so its benefits must reach about C$155,000 in each of the last three years. Ask the business sponsor which of those figures they'd sign for.

## Why staged replacement is usually the safer route

The staged approach is often called the strangler fig, after a plant that grows around a host tree. A routing layer sits in front of the old system. New functions are built beside it, and requests move across [one piece at a time](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) while the old system keeps running. Users avoid a single risky switch-over weekend.

Martin Fowler, who named the pattern, argues that [lower risk is the main reason](https://martinfowler.com/bliki/StranglerFigApplication.html) to prefer it to an all-at-once rewrite. If the money stops halfway, you keep what has already been delivered.

It doesn't suit every case. Microsoft lists the exceptions: requests to the old system can't be intercepted, the old system can't be modified, it is small enough to replace outright, or it must be shut down quickly. You'll also pay to run and synchronize two systems for a while. Where the old system has no way to connect, start with [options for a legacy system without an API](/insights/integrate-legacy-system-without-api).

## Set stop conditions before approving a rewrite

Large technology projects have a poor record. McKinsey and the University of Oxford studied over 5,400 of them and found that those above US$15 million ran [45 percent over budget and delivered 56 percent less value](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/delivering-large-scale-it-projects-on-time-on-budget-and-on-value) than predicted. Each extra year on a project added 15 percent to the cost overrun. The study dates from 2012 and covers bigger projects than most, but the advice holds: shorter is safer.

Copy these into the approval paper, and adjust the numbers to suit.

- **Six months, no users.** Stop if no real user is working in the new system within six months of the contract. US government guidance goes as far as [dismissing a vendor that misses that mark](https://guides.18f.gov/derisking/state-field-guide/questions-to-ask/).
- **Half the money, under a third of the functions.** Pause and re-estimate.
- **Scope up 15 percent with nothing removed.** The sponsor chooses what to drop.
- **Data doesn't match twice running.** Fix the data before writing more code.
- **The old system keeps changing.** If more is being added to it than moved out of it, the finish line is moving away.

Stopping should mean falling back to something. Keep the old system patched until its replacement has run a full month-end or season.

Whichever route you choose, budget for [yearly maintenance](/insights/software-maintenance-cost) as well, because a new system needs it too.

If you'd like help with the scoring, or with pricing the two closest routes, see our [digital engineering and cloud work](/solutions/digital-engineering-cloud).

## Common questions

### When is a full rewrite justified?

When four things are true together: the business needs major change, no product on the market fits, the existing code can't be improved for a sensible price, and you can fund the work in releases of six months or less. If a product covers most of the need, price that first, including the cost of changing your process to fit it.

### Can we modernize without downtime?

Close to it, if functions move one at a time behind a routing layer and each move can be reversed. Expect short planned pauses when data ownership passes from the old system to the new one. The hard part is keeping both sets of data in step during the overlap, so budget for that work.

### Does moving to the cloud count as modernizing?

Only partly. Moving the same software to cloud servers solves ageing hardware and can reduce outages. It doesn't make the software easier to change or remove the workarounds staff rely on. Treat it as buying time, and write down what you'll do with that time.

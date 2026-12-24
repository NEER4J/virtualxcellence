---
title: "Software maintenance cost: how much to budget per year"
description: Build a yearly maintenance budget for custom software line by line, test a vendor's support quote and see when the 15 to 20 percent rule misleads.
topic: software
published: 2026-12-24
query: software maintenance cost per year
page: /services/development
image: lead-poster
takeaways:
  - Use 15 to 20 percent of the build cost as a first guess only. In one agency's five client projects the figure ran from 6 to 40 percent.
  - Budget eight lines instead, from hosting and patches to incidents, forced upgrades and small changes.
  - Split the total into keeping the system running and improving it, so a cut to one doesn't quietly hit the other.
  - Set money aside every year for end-of-support dates. They are published years ahead, so they should never be a surprise.
related:
  - custom-software-cost-canada
  - rewrite-vs-modernize-legacy-application
  - software-handover-checklist
sources:
  - Blue Acorn iCi, How many hours will you spend maintaining your site | https://www.blueacornici.com/blog/how-many-hours-will-you-spend-maintaining-your-site
  - 18F, Budgeting and overseeing state-level tech projects | https://guides.18f.gov/derisking/state-field-guide/budgeting-tech/
  - Schach et al., Determining the distribution of maintenance categories (2003) | https://researchers.mq.edu.au/en/publications/determining-the-distribution-of-maintenance-categories-survey-ver/
  - Microsoft, .NET 8 and .NET 9 end of support | https://devblogs.microsoft.com/dotnet/dotnet-8-9-end-of-support/
  - Microsoft, .NET support policy | https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core
  - PostgreSQL, Versioning policy | https://www.postgresql.org/support/versioning/
  - Node.js Release Working Group, Release schedule | https://github.com/nodejs/release
  - Microsoft, Extended Security Updates FAQ | https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates
---

For a first guess, set aside 15 to 20 percent of what the software cost to build, every year. Then replace that guess with a list, because the percentage depends on the price you paid and not on the work the system needs. A usable budget has eight lines: hosting, licences, security updates, forced upgrades, incidents, integration upkeep, routine checks and small changes.

## The 15 to 20 percent rule is a habit, not a finding

The rule is repeated widely, but we couldn't find a primary study behind it. The nearest thing to evidence is thin. One agency published [figures for five of its client projects](https://www.blueacornici.com/blog/how-many-hours-will-you-spend-maintaining-your-site): yearly maintenance effort came to 6, 12, roughly 15 to 20, 23 and 40 percent of the original build. The average was 19.6 percent, and the same post calls the average "a terrible way to estimate cost". The projects launched in 2014 and 2015, and five is a small sample.

There is also a flaw in the arithmetic. Suppose a system needs C$54,000 of care a year. If you built it for C$240,000, that is 23 percent. If a cheaper team built the same thing for C$90,000, it is 60 percent. If it cost C$900,000, it is 6 percent. The work is identical in all three cases.

## Maintenance is more than fixing faults

Finance teams often picture repairs. Repairs are only one part. A 1978 survey of maintenance managers put fault correction at 17 percent of effort and improvements at 60 percent. When researchers later [measured three products instead of asking managers](https://researchers.mq.edu.au/en/publications/determining-the-distribution-of-maintenance-categories-survey-ver/), fault correction was more than double the survey figure in every one.

The lesson isn't which number is right. It is that people's impressions of where maintenance time goes can be well off, so ask for the ticket log.

A US government [guide to budgeting for custom software](https://guides.18f.gov/derisking/state-field-guide/budgeting-tech/) puts it another way: unlike a bridge, custom software is never "done", so plan to keep changing it. That makes it a yearly operating cost and not a one-time purchase with a small tail.

## Build the budget from eight lines

This example is an order management system that cost C$240,000 to build, with 60 users and two integrations. All figures are invented to show the method, at C$130 an hour. Put your own numbers in the middle column.

| Line | How to work it out | Example, per year |
| --- | --- | --- |
| Hosting, backup and monitoring | Monthly bill x 12 | C$7,800 |
| Licences and paid services | List every subscription the system calls on | C$3,600 |
| Security updates and patches | 6 hours a month | C$9,360 |
| Forced version upgrades | 90 hours every second year, so 45 a year | C$5,850 |
| Incident support | 8 incidents x 5 hours | C$5,200 |
| Integration upkeep | 2 connections x 16 hours | C$4,160 |
| Routine checks | 20 hours: restore test, access review, documentation | C$2,600 |
| **Keeping it running** | | **C$38,570** |
| Small changes | 10 hours a month | C$15,600 |
| **Total** | | **C$54,170** |

Keeping it running comes to 16 percent of the build cost. Small changes take it to 23 percent. Show those two subtotals separately. When a budget is cut, small changes can pause for a quarter with little harm. Patches can't.

Two lines need evidence. Take the incident count from last year's tickets. Take integration hours from how often the other systems changed. A supplier that updates its connection twice a year will cost you more than one that hasn't touched it since launch.

## Treat end-of-support dates as a known bill

Every system stands on parts that other people maintain: an operating system, a database, a programming framework. Each has a published date after which security fixes stop. The four entries below fall within six months of each other, and as of December 2026 the first two have already passed.

| Component | Security fixes end |
| --- | --- |
| [.NET 8 and .NET 9](https://devblogs.microsoft.com/dotnet/dotnet-8-9-end-of-support/) | 10 November 2026 |
| [PostgreSQL 14](https://www.postgresql.org/support/versioning/) | 12 November 2026 |
| [Windows Server 2016](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates) (without paid extended updates) | 12 January 2027 |
| [Node.js 22](https://github.com/nodejs/release) | 30 April 2027 |

The pattern repeats. PostgreSQL supports each major version for five years, and a [long-term .NET release gets three](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core). So a system built on both will need at least one forced upgrade about every three years. Ask your developer for a one-page list of components, versions and end dates, then divide the hours for each upgrade by the years until it falls due. If you run older servers, the choices are set out in [Windows Server 2016 end of support](/insights/windows-server-2016-end-of-support).

## When the percentage will steer you wrong

Skip the shortcut and use the eight lines if any of these is true.

- **It's the first year.** New software meets real users and real data for the first time. Add a separate line for settling-in work over the first three months, after checking what the build contract's warranty already covers.
- **It connects to three or more other systems.** Each one can change without asking you. Integration upkeep grows with the number of connections, not with the build price.
- **It holds regulated or sensitive data.** Access reviews, penetration tests and audit evidence are extra work that a build quote rarely mentions.
- **The build was unusually cheap or dear.** Offshore rates, a fixed-price discount or an expensive rush will all distort the base.
- **The system is old.** After seven years or so, the build price is out of date and few people may still know the code. At that point, compare the yearly bill with the cost of change in [rewrite or modernize](/insights/rewrite-vs-modernize-legacy-application).

## Test a support quote with six questions

A single monthly figure tells you nothing. Send the vendor the table above and ask them to fill it in. Then ask:

1. How many hours are included, and what happens to hours we don't use?
2. Are security patches included, and how soon after release are they applied?
3. Who pays when a framework or database reaches end of support?
4. What response time applies at night and on weekends, and what does that add to the price?
5. What counts as a fault, and what counts as a change we pay for?
6. If we leave, what do we receive, and in what state?

Settle question five in writing, with three examples of each. For question six, the [software handover checklist](/insights/software-handover-checklist) lists what you should be able to collect.

A quote well under your own running total isn't always a bargain. Check whether patches and upgrades are missing. If they are, you'll still pay for them, just later and in a hurry.

If you're planning a new system and want upkeep priced alongside the build, that is part of our [development service](/services/development).

## Common questions

### Is the 15 to 20 percent rule accurate?

It's reasonable as a placeholder before you have details, and weak as a budget. Published data is scarce, and the one small sample we found ranged from 6 to 40 percent. Use the rule to reserve money during planning. Replace it with a line-by-line figure before you sign a support agreement or lock the yearly budget.

### Should new features come out of the maintenance budget?

Small changes can, if you cap the hours and report them separately. Anything that needs its own design, testing and training belongs in a project budget with its own approval. Mixing the two hides rising upkeep costs, and it encourages people to skip patches in order to finish features.

### How can we lower the yearly cost safely?

Remove things. Retire unused features, cancel duplicate licences and close idle test environments. Automate tests so that patches take less time to check. Agree a longer response time for systems that can wait until morning. Don't save money by postponing security updates, because the work remains and the risk grows.

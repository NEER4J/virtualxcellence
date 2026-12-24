---
title: "Custom software cost in Canada: estimate it by scope"
description: Estimate a custom software budget yourself by counting roles, screens, integrations and reports, with three worked scopes in Canadian dollars.
topic: software
published: 2026-12-24
query: custom software development cost canada
page: /services/development
image: team-poster
takeaways:
  - Count six things (roles, simple screens, complex screens, integrations, reports, data sources) and you can estimate a budget in an afternoon.
  - At an assumed $1,000 a day, a small internal tool comes to about $56,000, a customer portal $181,000 and an operations system $464,000.
  - Give a range, not a figure. We use 25% below to 50% above, and wider if you're guessing the counts.
  - Budget separately for what quotes leave out, above all your own staff's time, data cleaning and the first year of maintenance.
related:
  - software-maintenance-cost
  - fixed-price-vs-time-and-materials
  - offshore-software-development-cost-canada
sources:
  - Public Services and Procurement Canada, Guide to the Market Rate Card for IT professional services | https://canadabuys.canada.ca/en/buyer-s-portal/procurement-initiatives-and-tools/transforming-professional-services-procurement/strengthened-measures/guide-market-rate-card
  - Job Bank, Wages for software developers and programmers | https://www.jobbank.gc.ca/wagereport/occupation/22548
  - 18F, Buying custom software development services | https://guides.18f.gov/derisking-government-tech/buying-development-services/
  - Construx, The Cone of Uncertainty | https://www.construx.com/books/the-cone-of-uncertainty/
  - Agile Business Consortium, MoSCoW prioritisation | https://www.agilebusiness.org/dsdm-project-framework/moscow-prioritisation.html
---

No average price for custom software in Canada will tell you what yours costs. A count will. List the user roles, screens, integrations, reports and data sources, give each a number of days, add 60% for testing and management, and multiply by a daily rate. On the example assumptions here, a small internal tool comes to about $56,000 and a customer portal to $181,000.

## The estimating sheet

Count what the first version needs. Then multiply by the days in the table. These day figures are our planning assumptions, not a published standard, so replace them if a developer you trust gives you better ones.

| Count this | What it means | Build days each |
| --- | --- | --- |
| User roles | Groups who see or do different things, such as clerk, manager, customer | 3 |
| Simple screens | Lists, forms, detail pages | 3 |
| Complex screens | Calculators, schedulers, multi-step forms, drag and drop | 8 |
| Integrations | Each system it must exchange data with, if that system has clear documentation | 12 |
| Reports | Each report or export with its own layout | 3 |
| Data sources | Each spreadsheet or old system you must bring data from | 8 |

Then apply three steps:

1. **Total days = build days × 1.6.** The extra 60% covers design, testing, project management, setup and release.
2. **Cost = total days × average daily rate.** The examples use $1,000 a day, a round number for the arithmetic. It isn't our price or a quote.
3. **Range = 25% below to 50% above.** It's lopsided on purpose. Forgotten work adds days, and very little ever removes them.

Double the days for an integration when the other system has no documented connection, and for a data source that needs cleaning by hand.

## Three example scopes

| | Internal tool | Customer portal | Operations system |
| --- | --- | --- | --- |
| Replaces | A shared spreadsheet | Phone calls about orders | Several tools and paper job sheets |
| Roles | 2 | 3 | 6 |
| Simple screens | 6 | 12 | 30 |
| Complex screens | 0 | 3 | 10 |
| Integrations | 0 | 2 | 4 |
| Reports | 1 | 4 | 10 |
| Data sources | 1 | 1 | 3 |
| Build days | 35 | 113 | 290 |
| Total days (× 1.6) | 56 | 181 | 464 |
| **Estimate at $1,000 a day** | **$56,000** | **$181,000** | **$464,000** |
| Range to budget | $42,000 to $84,000 | $136,000 to $271,000 | $348,000 to $696,000 |
| Rough duration | 6 weeks, 2 people | 10 weeks, 4 people | 17 weeks, 6 people |

Duration assumes each person gives 4.5 productive days a week and that you answer questions within a day. In practice your own decisions usually set the pace.

### How the portal adds up

Three roles (9 days), 12 simple screens (36), three complex screens (24), two integrations (24), four reports (12) and one data source (8) make 113 build days. Times 1.6 is 180.8 days. At $1,000, that's $180,800.

Look at where the money sits. The two integrations cost as much as eight simple screens. If the portal could launch with a nightly file export instead of a live connection, you'd save far more than by dropping a page.

## Pick a daily rate you can defend

Two public figures mark the edges as of December 2026.

- **What developers are paid.** The [median wage for software developers in Canada is $50 an hour](https://www.jobbank.gc.ca/wagereport/occupation/22548), from 2024-2025 data. That's $375 for a 7.5-hour day, before benefits, holidays, equipment, office costs, unbilled time and profit.
- **What the federal government recommends as a ceiling.** Its [market rate card](https://canadabuys.canada.ca/en/buyer-s-portal/procurement-initiatives-and-tools/transforming-professional-services-procurement/strengthened-measures/guide-market-rate-card) lists maximum recommended daily rates for one type of IT contract. For 2026-2027 they are $1,111.56 for a mid-level software developer (level 2) and $1,350.33 for a senior one (level 3). A mid-level tester is $1,050.55 and a senior architect $1,565.51.

A mixed team at $1,000 a day sits between the two. Recalculate at $800 and $1,300 to see how much the rate matters: the portal moves from $145,000 to $235,000. A quote far outside that spread isn't wrong, but ask what explains it. If the difference is that the work happens abroad, use the [full cost of offshore development](/insights/offshore-software-development-cost-canada) rather than the hourly rate.

As a check on the method, a US government guide prices software the same way, as people multiplied by time. Its [sample team of nine costs US$1.96 million for a year](https://guides.18f.gov/derisking-government-tech/buying-development-services/) at June 2024 rates and 1,880 hours each, which works out at about US$116 an hour.

## How wrong will this be?

Possibly by a lot. Early software estimates are poor for a structural reason: the decisions that drive the cost haven't been made yet. [Construx's widely used model](https://www.construx.com/books/the-cone-of-uncertainty/) puts estimates made at the idea stage off by up to four times in either direction, and the error narrows only as decisions are made.

So match the range to what you know:

- **You guessed the counts in a meeting.** Halve and double the estimate. Use it to decide whether to look further, not to approve money.
- **You counted from sketches or a walk-through of the current process.** Use 25% below to 50% above.
- **You've had a paid design phase and have tests for each feature.** Firm quotes should now land fairly close together. If they don't, the scope is still unclear somewhere.

## Cut the first release before you cut the rate

A lower rate saves a percentage. A shorter list saves whole weeks. The Agile Business Consortium advises keeping [must-have items to about 60% of the effort](https://www.agilebusiness.org/dsdm-project-framework/moscow-prioritisation.html), with around 20% in things you could drop if time runs short.

| Usually needed on day one | Usually can wait |
| --- | --- |
| The one task that justifies the project | Second and third user groups |
| Sign-in and basic permissions | Fine-grained permission settings |
| One integration, the one that stops double entry | Live connections where a daily file will do |
| One report, the one people run the business on | Dashboards and custom report builders |
| Current open records | Ten years of history, kept readable in the old system |
| An audit trail, if money or personal data is involved | Mobile app, if the website works on a phone |

Apply that to the portal: two roles, eight simple screens, one complex screen, one integration, one report and one data source come to 61 build days, or about **$98,000**. That's 46% less, and people are using it weeks sooner. Some of what you postponed will turn out not to matter.

## What quotes leave out

| Often missing | How to budget for it |
| --- | --- |
| Your own people's time for decisions and testing | One person, one to two days a week throughout |
| Cleaning old data | Try 100 records by hand, time it, multiply |
| Hosting, licences and paid services | Ask for a monthly figure at your real volumes |
| Independent security test | See [penetration testing costs in Canada](/insights/penetration-testing-cost-canada) |
| Training and a slower first month | At least half a day per user |
| Fixes and changes after launch | See [yearly software maintenance](/insights/software-maintenance-cost) |
| Sales tax | Matters if you can't recover it, as with many clinics and charities |

### Why two quotes for one project differ so much

Usually because the bidders counted different things. One assumed two integrations and the other five. One included testing and the other mentioned it. Send every bidder your filled-in sheet, ask each to correct the counts and price the same list, and ask for days and rates, not one total. If the numbers still differ widely, their questions will tell you more than their prices.

## When not to build

Don't commission software when an existing product does most of the job and the rest is habit. The same goes if the process will change within a year, or if nobody inside can own the product afterwards. Bring the sheet to whoever you're considering, including our [software development team](/services/development), and ask them to argue for a smaller first version.

## Common questions

### How much does an internal business app cost?

On the assumptions here, a simple tool with two roles, six screens, one report and one spreadsheet to bring in is about $56,000, with a sensible budget of $42,000 to $84,000. Each integration adds roughly $19,000. If you're [replacing an Access database](/insights/replace-microsoft-access-database), look at low-code options first, since they may cost less.

### What is the hourly rate for software developers in Canada?

Staff earn a median of $50 an hour according to Job Bank. Firms charge more, because the rate also covers benefits, management, testing, tools and unbilled time. The federal ceiling for a mid-level contract developer, about $1,112 a day, is roughly $148 an hour over 7.5 hours.

### Can I estimate before writing requirements?

Yes, and you should. Walk through the current process with the people who do it and count roles, screens, connections, reports and data sources. An afternoon gives you a range good enough to decide whether the idea deserves a proper design phase. Don't sign a fixed price on it.

### What should an MVP include?

Enough for one group of users to complete one valuable task from start to finish, with real data. It needs sign-in, backups and basic error handling, because people will rely on it. It doesn't need every role, every report or a mobile app. If users couldn't stop using the old method for that task, it's too small.

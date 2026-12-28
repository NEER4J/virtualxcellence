---
title: "iPaaS or custom integration: a three-year cost view"
description: Compare iPaaS and custom integration cost over three years for 5, 10 and 20 connections, and work out the most a platform licence is worth to you.
topic: integration
published: 2026-12-24
query: iPaaS vs custom integration cost
page: /services/integration-and-professional-services
image: hero-team
takeaways:
  - Work out the most a licence is worth to you before you ask for a quote. It's the hours the platform saves in a year times your hourly rate, plus the hosting you no longer pay for.
  - With our example hours, that ceiling is about US$21,000 a year for 5 connections, $35,000 for 10 and $63,000 for 20.
  - Per-message and per-action pricing can turn one busy connection into the biggest line on the bill.
  - A mix is often the cheapest answer. Put standard links on a platform and build the one or two busiest by hand.
related:
  - integrate-legacy-system-without-api
  - zoho-crm-sap-integration
  - software-maintenance-cost
  - erp-or-crm-customer-data
sources:
  - Boomi, Pay-As-You-Go | https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_Pay_As_You_Go_d9f80432-a9de-4717-a7cf-4c9e3ea786c5
  - Boomi, Pay-As-You-Go FAQ | https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_Pay_As_You_Go_FAQ_88ebfd22-b959-43ee-828b-0c4f99a5a8ef
  - Microsoft, Azure Logic Apps metering and billing | https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing
  - Microsoft, Power Automate pricing | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing
  - Zoho, Flow pricing | https://www.zoho.com/flow/pricing.html
  - Workato, tasks | https://docs.workato.com/recipes/tasks.html
  - Celigo, platform editions | https://docs.celigo.com/hc/en-us/articles/43232045459611-Celigo-platform-editions
  - Zapier, how pay-per-task billing works | https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier
  - MuleSoft, Mule Credits usage and rates | https://docs.mulesoft.com/general/mule-credits-usage-and-rates
---

A platform wins when its yearly licence costs less than the developer hours and hosting it saves you. In the example below, that ceiling is about US$21,000 a year for 5 connections, $35,000 for 10 and $63,000 for 20. Few platform vendors publish full prices, so knowing your own ceiling is the most useful number to take into a sales call.

iPaaS stands for integration platform as a service: a subscription that supplies ready-made connectors, a visual builder and monitoring. Custom integration means developers write and host the links themselves.

## The three-year table

All figures are an example in US dollars. Replace them with your own.

| Assumption | Custom | Platform |
| --- | --- | --- |
| Shared groundwork (security, logging, alerts, training) | 160 hours | 60 hours |
| Build, per connection | 90 hours | 45 hours |
| Upkeep, per connection, per year | 20 hours | 10 hours |
| Hosting and monitoring | $4,000 a year | In the licence |
| Hourly rate | $110 | $110 |

For the licence we assumed $15,000, $30,000 and $50,000 a year, plus overage of 10% in years two and three.

| Three-year cost | 5 connections | 10 connections | 20 connections |
| --- | --- | --- | --- |
| Custom: groundwork and build | $67,100 | $116,600 | $215,600 |
| Custom: upkeep and hosting | $45,000 | $78,000 | $144,000 |
| **Custom total** | **$112,100** | **$194,600** | **$359,600** |
| Platform: setup and build | $31,350 | $56,100 | $105,600 |
| Platform: upkeep | $16,500 | $33,000 | $66,000 |
| Platform: licence and overage | $48,000 | $96,000 | $160,000 |
| **Platform total** | **$95,850** | **$185,100** | **$331,600** |

The platform comes out 5% to 15% cheaper here, which is well inside the error of any estimate. With hours like these the two are close, and the licence decides it.

## Your licence ceiling

Turn the table around and you don't need a vendor's price to start:

**Most you should pay per year = (custom cost over three years − platform labour over three years) ÷ 3**

| | 5 connections | 10 connections | 20 connections |
| --- | --- | --- | --- |
| Ceiling if the platform halves the hours per connection | $21,400 | $35,200 | $62,700 |
| Ceiling if it saves only a quarter of them | $14,500 | $21,400 | $35,200 |

The second row matters more than the first. Halving the hours is plausible when both systems have ready-made connectors and simple data. With an old ERP, unusual fields or heavy logic, plan on a quarter or less. Have the vendor build one of your awkward connections in a trial and count the hours.

Use a rate that reflects real cost. For your own staff, that's salary and benefits divided by the hours they can give to this work, not the hourly wage.

## Four ways platforms charge, and who each one hurts

| Charged by | Published example (December 2026) | Hurts you when |
| --- | --- | --- |
| Message | Boomi's pay-as-you-go plan: [$0.05 a message](https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_Pay_As_You_Go_d9f80432-a9de-4717-a7cf-4c9e3ea786c5) plus $99 a month | You move many small records |
| Action or task | Zoho Flow counts [each action](https://www.zoho.com/flow/pricing.html). Workato counts [each action step](https://docs.workato.com/recipes/tasks.html). Azure Logic Apps, on its consumption plan, bills [each operation, including checks that find nothing](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing) | Your flows have many steps, or check too often |
| Connection or flow | Celigo's editions set [limits on endpoints and flows](https://docs.celigo.com/hc/en-us/articles/43232045459611-Celigo-platform-editions) | You have many systems with little traffic |
| User or bot | Power Automate: [$15 per user a month, or $150 per bot](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) | Many staff need the flows, not just the back office |

### What volume does to a per-message price

Boomi counts [each inbound and outbound document, and the reply as well](https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_Pay_As_You_Go_d9f80432-a9de-4717-a7cf-4c9e3ea786c5). So one order that arrives, goes to the ERP and gets a confirmation is three messages.

- 500 orders a day × 3 messages × 30 days × $0.05 = $2,250 a month. With the base fee, that's about **$28,000 a year for one connection**.
- 50 orders a day on the same plan costs about $3,900 a year, which is hard to beat with custom work.
- 10,000 stock records a night, sent one by one in and out, would be $30,000 a month. Sent as one file, the count drops to a handful.

The pricing model isn't good or bad. It fits a volume. Before any demo, list each connection with its records per day, steps per record and how often it must run.

## Overage is a contract term, so negotiate it

Vendors handle going over in different ways. Zapier's pricing page lists [1.25 times the base task cost](https://zapier.com/pricing), while its blog says [2.5 times on monthly plans](https://zapier.com/blog/what-is-a-task-in-zapier/), so check the rate in your own billing settings. New runs are held once you reach [three times the plan's limit](https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier). MuleSoft's credit model sends [a monthly overage invoice at the contracted rate](https://docs.mulesoft.com/general/mule-credits-usage-and-rates). Ask four things and get the answers into the order form:

1. What is the rate above the limit?
2. Is there a cap, and do flows stop when we reach it?
3. When are we warned? 80% is a sensible point.
4. Do test runs and retries count? On Boomi's plan, [test messages do](https://help.boomi.com/docs/Atomsphere/Platform/atm-Boomi_Pay_As_You_Go_FAQ_88ebfd22-b959-43ee-828b-0c4f99a5a8ef).

## Plan for the day you leave

The table above leaves out exit cost, because you may never pay it. Work it out anyway.

- **Leaving a platform:** the flows usually can't be moved to another product, so you rebuild them. The field mapping and rules carry over if you kept them in a document of your own. At 30 hours each, ten connections cost $33,000.
- **Leaving a developer:** the code is yours if the contract says so, but someone has to learn it. At 10 hours each plus a week for the shared parts, ten connections cost about $15,000.

A one-page mapping record per connection, kept outside the tool, is the cheapest protection in either case.

## The rule for choosing

The connection counts here are a rule of thumb, not a published finding. Your own ceiling overrides them.

- **Pick a platform** when you have eight or more connections, most are to well-known cloud systems, they change often, and a named person will be trained to run it.
- **Pick custom** when you have four or fewer, the volume is high, the logic is unusual or the platform lacks a connector for your main system.
- **Pick both** when one or two links carry most of the traffic. Build those and put the rest on a small plan.
- **Pick neither** for two or three light links. A low-cost automation tool or a nightly file may do the job.

Between five and seven connections, let the licence ceiling decide.

If you'd rather have someone else run the numbers, our [integration service](/services/integration-and-professional-services) covers both routes. Older systems need a different first question, covered in [connecting a legacy system without an API](/insights/integrate-legacy-system-without-api).

## Common questions

### Is middleware worth it for a mid-sized company?

Often, once you pass about eight connections. With fewer, there are fewer hours to save, so the licence has to be small to pay for itself. The exception is a company with no developers: a platform that one trained analyst can run may be worth more than the arithmetic shows.

### How much does it cost to maintain custom integrations?

Our example uses 20 hours a year for each connection, or $2,200 at $110 an hour, plus hosting. Your own figure depends on how often the connected systems change. See [how to budget for software maintenance](/insights/software-maintenance-cost) for a method that uses your repair history.

### When should we move off point-to-point integrations?

When nobody can say what breaks if one system changes. The number of possible links grows quickly: 5 systems can have 10, and 12 can have 66. Other signs are the same customer rule written in three places, and failures that users report before IT notices.

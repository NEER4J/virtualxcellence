---
title: Microsoft 365 Copilot vs custom RAG: how to choose
description: Compare Copilot seats, pay-per-use agents and a custom assistant with real arithmetic, and see which one fits where your answers are stored.
topic: ai
published: 2026-12-24
query: Microsoft 365 Copilot vs custom RAG
page: /lab
image: pair
takeaways:
  - There are three things to compare, not two. Copilot seats, pay-per-use agents and a custom assistant each win in a different situation.
  - At list price, one US$30 seat costs the same as about 250 pay-per-use questions a month, or roughly 12 a working day.
  - Buying seats for heavy users and metering everyone else often beats seats for all.
  - Build your own when the answers live in the ERP, CRM or shared drives, or when you need control over how they are produced.
related:
  - ai-search-file-permissions
  - private-llm-vs-api-cost
  - ai-vendor-evaluation-checklist
sources:
  - Microsoft, Copilot enterprise pricing (US) | https://www.microsoft.com/en-us/copilot/pricing/enterprise
  - Microsoft, Copilot enterprise pricing (Canada) | https://www.microsoft.com/en-ca/microsoft-365-copilot/pricing/enterprise
  - Microsoft Learn, Copilot Studio billing rates | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
  - Microsoft Learn, pay-as-you-go overview | https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/overview
  - Microsoft, changes to AI purchasing options | https://microsoftpartners.microsoft.com/abs/Blog/?title=Upcoming+changes+to+Microsoft+AI+purchasing+options
  - Microsoft Learn, connector prerequisites | https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/prerequisites
  - Microsoft Learn, SharePoint Advanced Management for Copilot | https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management
---

Buy Copilot seats for people who live in Word, Excel, Outlook and Teams all day. Use pay-per-use agents when many people ask an occasional question about SharePoint content. Build a custom assistant when the answers sit outside Microsoft 365, or when you must control how each answer is found and shown. On cost alone, a mix of the first two often comes out cheapest.

"RAG" (retrieval-augmented generation) is the method behind most custom assistants: search your documents first, then have a model write an answer from what was found. Copilot uses the same idea. So the choice is about cost, reach and control, not about which one "has AI".

## Start with one question: where does the answer live?

Collect 50 questions your staff asked last month. Beside each, write the system that holds the answer, then count.

| Where most answers are | Look first at |
| --- | --- |
| SharePoint, OneDrive, Teams and email | Copilot seats, pay-per-use agents, or both |
| Mostly Microsoft 365, plus one well-known system | Copilot with a connector |
| ERP, CRM, line-of-business databases or old file shares | A custom assistant |
| Half and half | Copilot for general work, one custom assistant for the specific group |

Connectors narrow the gap, so check them before ruling Copilot out. Microsoft offers ones that copy outside content into its search index and others that query the source live. As of December 2026, using either kind [inside Copilot needs a Copilot licence](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/prerequisites), or the Microsoft 365 E7 suite, for each user. Pay-per-use agents can draw on the copied kind, but not the live kind. A connector finds and reads records. It won't apply your pricing rules or explain why an order is on hold unless someone builds that.

## What each option costs

Prices are Microsoft's US list prices as of December 2026. The Canadian page shows [CA$40.70 per user a month](https://www.microsoft.com/en-ca/microsoft-365-copilot/pricing/enterprise) for the enterprise seat, paid yearly.

- **Seats.** [US$30 per user a month](https://www.microsoft.com/en-us/copilot/pricing/enterprise), paid yearly, on top of a qualifying Microsoft 365 plan. Smaller companies can look at [Copilot Business](https://www.microsoft.com/en-us/copilot/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/), listed at [US$21, with a promotional US$18](https://www.microsoft.com/en-us/copilot/pricing/business) showing as of December 2026. It is sold for up to 300 users, so confirm you qualify and when the promotion ends.
- **Pay per use.** Copilot Chat itself comes [at no extra cost](https://www.microsoft.com/en-us/copilot/pricing/enterprise) with an eligible subscription. Agents that read your company content are [metered for people without a seat](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/overview). Microsoft's own example is [12 Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) for one answer drawn from company content: 10 for the search and 2 for the answer. At [US$0.01 a credit](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/MicrosoftCopilotStudioLicensingGuide.pdf), that is 12 cents.
- **Custom.** A one-time build, then hosting, model use and upkeep. No seats, but someone has to look after it.

One date matters if you're budgeting now. The prepaid pack of 25,000 credits goes [from US$200 to US$250 a month on January 1, 2027](https://microsoftpartners.microsoft.com/abs/Blog/?title=Upcoming+changes+to+Microsoft+AI+purchasing+options) for new purchases and renewals. At the new price a pack credit costs the same one cent as pay-as-you-go, so the discount for committing disappears.

## The break-even, worked through

US$30 divided by 12 cents is 250. Somebody who asks agents fewer than 250 questions a month, about 12 per working day, is cheaper on the meter. That only compares agent questions. A seat also puts Copilot into Word, Excel, Outlook and Teams, so give those features a value separately and be honest about who would use them.

Here is an example for 300 staff. Heavy users ask 400 questions a month and light users ask 30.

| Heavy users | Seats for all | Pay per use for all | Seats for heavy, meter for the rest | Custom (example) |
| --- | --- | --- | --- | --- |
| 5% | $9,000 | $1,746 | $1,476 | $5,543 |
| 10% | $9,000 | $2,412 | $1,872 | $5,649 |
| 25% | $9,000 | $4,410 | $3,060 | $5,965 |
| 50% | $9,000 | $7,740 | $5,040 | $6,493 |

The custom column is invented to show the method: a US$60,000 build spread over 36 months ($1,667), $600 for hosting and search, three days of upkeep a month ($3,000), and 1.9 cents of model use per question (7,000 tokens in and 500 out, at US$2 and US$10 per million). Put your own quotes in.

If you qualify for the US$21 Business price, seats for all would be $6,300 and the break-even drops to 175 questions a person. At the US$18 promotion, it is $5,400 and 150 questions.

The figures show two things. Seats for everyone don't win on questions alone while some staff ask very few. And a custom build rarely wins on price at this size: here it needs about 52,000 questions a month to beat the meter. If a supplier's case for custom rests on saving seat costs, ask to see this table filled in. The rest of our [questions to ask an AI vendor](/insights/ai-vendor-evaluation-checklist) apply too.

## When custom is worth paying for

Price aside, there are good reasons to build:

- The answer combines a document with live data, such as a contract clause and the customer's current balance.
- Dealers or customers need it, each with their own view of the records.
- You must decide exactly which passage is quoted, when the assistant declines, and what is logged.
- Processing has to stay in a set country. Microsoft expects in-country processing of Copilot prompts for Canada to [follow in 2027](https://www.microsoft.com/en-us/copilot/blog/2025/11/04/microsoft-offers-in-country-data-processing-to-15-countries-to-strengthen-sovereign-controls-for-microsoft-365-copilot/).

Don't build if the only complaint is that Copilot gives poor answers from messy SharePoint sites. A custom assistant reading the same sites will give poor answers too.

## Clean up first, whichever you choose

Copilot shows people content they [already have permission to view](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy). That sounds safe until someone finds a salary file that was shared with the whole company in 2019. Every option exposes old sharing mistakes, because every option makes them easy to find.

Do these four jobs before launch:

1. Find sites shared too widely. SharePoint Advanced Management is [included with Copilot licences](https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management) and has a built-in assessment, which Microsoft suggests repeating every 30 days.
2. Get a named owner for every site you plan to include.
3. Archive old versions, so the 2021 policy can't be quoted as current.
4. Test with two accounts, using the steps in [how to keep file permissions intact](/insights/ai-search-file-permissions).

## A 60-day way to decide

- **Weeks 1 and 2.** Sort the 50 questions by where the answer lives. Start the clean-up.
- **Weeks 3 to 6.** Give seats to 20 people across different roles, and open one metered agent to 50 more. Set a spending limit on the meter first.
- **Weeks 7 and 8.** Count questions per person, the share answered correctly, and which questions neither option could reach. Buy seats for the people above 250 questions or with clear daily use of the Office features. If the unreachable pile is large and valuable, that pile is the brief for a custom assistant.

To see sources, permissions and a "no answer found" reply at work on sample policies, try the knowledge search demo in our [Innovation Lab](/lab).

## Common questions

### Can staff use Copilot agents without a licence?

Yes, within limits. With pay-as-you-go billing set up, people without a seat can use agents grounded in company content, and each use draws credits. Agents based only on instructions or public websites [aren't charged](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/overview). Check the current list of covered services, because Microsoft has been adding to it.

### Is Copilot free for seat holders who use custom agents?

Mostly. Microsoft [lists no charge](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) for most Copilot Studio features when a licensed user is signed in. The page excludes agents that run on its "Copilot harness", and flows that start on their own are billed. Ask which type you're being sold before assuming zero.

### What about ChatGPT Enterprise or a similar assistant?

Treat it as another seat-based option and run the same arithmetic. The deciding points are the same: which of your systems it can reach, whether it respects each person's permissions there, and how many people would use it daily. It adds another supplier to review, with its own data terms.

### How long does a custom assistant take?

It depends mostly on how many systems it must reach and how clean the permissions are. One document set is a much smaller job than an ERP, a CRM and a file server. Ask for a first version limited to one team and one source before approving the rest. Our guide to [how long AI automation takes](/insights/how-long-ai-automation-takes) shows how to build a schedule.

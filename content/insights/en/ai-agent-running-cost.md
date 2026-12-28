---
title: "AI agent running cost per month: a worked budget"
description: Build a monthly budget for an AI agent in five lines, compare pricing per action, conversation and outcome, and choose which number to cap.
topic: ai
published: 2026-12-24
query: AI agent running cost per month
page: /services/ai-automation
image: tower
takeaways:
  - A 3,000-request service desk agent comes to about US$6,400 a month in this invented example, between a best case of $2,600 and a bad case of $14,650.
  - The AI model is 3% of the likely bill. People checking and correcting its work are 39%.
  - The same 3,000 requests cost from $810 to $6,000 a month in platform fees, depending on the pricing unit.
  - Cap total monthly spend and the number of steps per request. A low unit price won't limit the bill.
related:
  - private-llm-vs-api-cost
  - ai-automation-roi
  - ai-agent-vs-rpa-vs-workflow
sources:
  - Salesforce, Flex Credits Rate Card, December 15, 2026 | https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf
  - Salesforce, flexible Agentforce pricing, May 2025 | https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/
  - Microsoft, Copilot Studio billing rates | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
  - Microsoft, Copilot Studio usage-based billing | https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview
  - Microsoft, Copilot Studio pricing | https://www.microsoft.com/en-us/copilot/pricing/copilot-studio
  - Microsoft, Copilot Studio Licensing Guide, June 2026 | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Microsoft-Copilot-Studio-Licensing-Guide-June-2026-PUB.pdf
  - Microsoft, manage Copilot Credits and capacity | https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity
  - Intercom, Fin pricing by outcome | https://fin.ai/help/en/articles/13975800-fin-pricing-outcomes
  - Anthropic, Claude API pricing | https://platform.claude.com/docs/en/about-claude/pricing
  - Gartner, agentic AI project forecast, June 2025 | https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
advice: legal
---
A service desk agent that handles 3,000 requests a month costs about US$6,400 a month to run in the example below: roughly $2,600 if it goes well and $14,650 if it goes badly. The AI model itself is the smallest line. Most of the bill is people, either checking the agent's work or keeping it working.

## Five lines that make up the bill

An AI agent is software that uses a language model to decide on steps and then carries them out in your systems, such as resetting a password or updating a ticket. Every month you pay for five things:

1. **Model calls.** The AI provider charges by the token, a piece of text a little shorter than a word.
2. **Platform and connectors.** Hosting, search over your documents, connections to other systems, logs, licences.
3. **Human review.** Checking answers, correcting them and picking up requests the agent got stuck on.
4. **Monitoring and support.** Watching quality, handling faults, answering users.
5. **Change work.** New policies, changed systems, model upgrades and the retesting each one needs.

Quotes tend to cover the first two. The other three arrive anyway, often as somebody's unplanned time.

## The example: 3,000 requests a month

The agent answers IT questions for staff and completes simple tasks. Review time costs $40 an hour and technical time $100. All amounts are invented except the model price, and they're in US dollars.

| Line | Best | Likely | Bad |
| --- | --- | --- | --- |
| Model calls | $99 | $192 | $1,050 |
| Platform and connectors | $400 | $900 | $1,800 |
| Human review | $800 (10% of requests, 4 min) | $2,500 (25%, 5 min) | $6,300 (45%, 7 min) |
| Monitoring and support | $800 (8 hours) | $1,600 (16 hours) | $3,000 (30 hours) |
| Change work, averaged | $500 (5 hours) | $1,200 (12 hours) | $2,500 (25 hours) |
| **Total per month** | **$2,599** | **$6,392** | **$14,650** |
| Share of requests fully resolved | 80% | 60% | 35% |
| **Cost per resolved request** | **$1.08** | **$3.55** | **$13.95** |

Report the last row. A low monthly total can hide an agent that resolves very little.

Count only the extra time the agent creates in the review line. If a person would have handled a ticket anyway, that cost belongs in your ["before" figure](/insights/ai-automation-roi), or you'll count it twice.

## How to estimate the model line

**Monthly model cost = requests × calls per request × (input tokens × input price + output tokens × output price)**

One request isn't one call. The agent may call the model to understand the question, again to search, again to act and again to reply. It sends its instructions and the conversation so far each time, which is why input grows quickly.

We used a mid-range model at [$2 per million input tokens and $10 per million output](https://platform.claude.com/docs/en/about-claude/pricing), as listed by Anthropic in December 2026, and ignored its discounts for repeated text.

| Case | Calls per request | Input tokens per call | Output tokens per call | Cost per request |
| --- | --- | --- | --- | --- |
| Best | 3 | 4,000 | 300 | 3.3 cents |
| Likely | 4 | 6,000 | 400 | 6.4 cents |
| Bad: the agent retries and reads long documents | 10 | 15,000 | 500 | 35 cents |

The same provider's small model costs about a twentieth as much. Switching would save about $180 a month here. If it also raised the review rate from 25% to 30%, it would add $500. Judge a cheaper model by its effect on review. [Running your own model](/insights/private-llm-vs-api-cost) is a separate calculation that starts to matter at much higher volumes.

## The same work, priced four ways

If you buy a packaged agent, lines 1 and 2 are bundled into a unit price. These are published list prices as of December 2026, before other licences and discounts. The exception is the per-conversation price, which dates from May 2025, so ask for the current one. "Simple" means three actions per request, "complicated" eight. We assume 60% of requests are resolved.

| Pricing unit | List price | Simple | Complicated |
| --- | --- | --- | --- |
| Per conversation | [$2, the Salesforce price in May 2025](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/) | $6,000 | $6,000 |
| Per action | [20 credits, or $0.10, on Salesforce](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf) | $900 | $2,400 |
| Per feature used | [Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management): 12 credits for an answer from company data, 5 per action, [$0.01 a credit](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio) | $810 | $1,560 |
| Per outcome | [$0.99 on Intercom's Fin](https://fin.ai/help/en/articles/13975800-fin-pricing-outcomes) | $1,782 | $1,782 |

Microsoft's per-feature rates are for its standard type of agent. Agents built on its newer "Microsoft Copilot harness" are [charged for tokens, tools and the harness itself](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview), starting while you build, so ask which type is being quoted.

Two things to take from this:

- **Per-action pricing moves the risk to you.** An agent that takes more steps costs more, whether or not it helps. At $0.10 an action, it passes the $2 conversation price at 20 actions.
- **Per-outcome pricing depends on the definition.** Intercom counts a customer who leaves without asking for more help as an assumed resolution. That's published and may suit you. Read the definition before you compare the price.

None of these units includes review, monitoring by your team or change work. In the likely case, those three came to $5,300 a month.

## Which number to cap in the contract

Suppliers like to discuss the unit price. Your exposure comes from volume and steps, so cap those:

1. **A monthly spending limit for all usage**, with a warning at 70% and a stop, or your written approval, at 100%.
2. **A maximum number of steps per request.** After ten, for example, the agent hands over to a person. This is what prevents the bad-case model bill.
3. **A fixed price for the agreed change work**, such as retesting after a model upgrade.

Check how the stop behaves. Microsoft lets administrators set a monthly credit limit for each agent, but notes that [an agent can keep responding for some time after reaching it](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity). Set the limit below the figure that would hurt.

Contract wording to adapt with your lawyer: *"Usage charges in any calendar month won't exceed [amount] without the customer's written approval. The supplier will notify the customer at 70% of that amount. A request that reaches [number] steps is passed to a person and creates no further usage charges."*

## Signs it isn't worth running

Gartner forecast in 2025 that [over 40% of agentic AI projects will be cancelled by the end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), citing rising cost, unclear value and weak risk controls. It's a prediction, but the reasons are easy to watch for.

Set a review after three months. Stop or shrink the agent if cost per resolved request is above what a person costs, or if the review rate hasn't fallen. And if the steps are always the same, you may not need an agent: [a plain workflow](/insights/ai-agent-vs-rpa-vs-workflow) has no model bill and far less to check.

For help putting your own numbers into the five lines, see our [AI and automation service](/services/ai-automation).

## Common questions

### How much does AI agent maintenance cost?

In the likely case above, monitoring, support and change work come to 28 hours, or $2,800 a month. A quieter agent needs less and one connected to several changing systems needs more. Ask for hours per month in the quote, with a list of what they cover and what's billed separately.

### Are AI agents cheaper than staff?

Sometimes, for high volumes of short, repetitive requests that end in a clear result. Compare cost per resolved request with the cost of a person resolving the same type. Low volume, long conversations or a high review rate usually tip the balance back to people.

### What hidden costs should we ask about?

Ask about unused credits, sandbox usage, voice, extra connectors and price changes at renewal. Microsoft's prepaid Copilot credits, for example, [don't roll over to the next month](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Microsoft-Copilot-Studio-Licensing-Guide-June-2026-PUB.pdf). Then ask who pays for retesting when the AI provider retires the model your agent uses.

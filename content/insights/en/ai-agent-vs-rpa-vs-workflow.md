---
title: AI agent, RPA or workflow: how to choose
description: Score a process on five questions, see which type of automation fits it, compare licence prices and decide what to do with the bots you already run.
topic: ai
published: 2026-12-24
query: AI agent vs RPA vs workflow automation
page: /services/ai-automation
image: dusk
takeaways:
  - If you can draw every step and every system has an API, use a workflow. It is the cheapest option and the easiest to check.
  - Use RPA only for the steps where a system offers no other way in than its screens.
  - Pay for an agent when the steps change from case to case, and keep a person's approval on anything that can't be undone.
  - Keep existing bots that rarely break. Replace one when its yearly upkeep is more than its yearly saving.
related:
  - ai-agent-running-cost
  - integrate-legacy-system-without-api
  - how-to-test-an-ai-agent
  - ai-automation-roi
sources:
  - Anthropic, Building effective agents | https://www.anthropic.com/research/building-effective-agents
  - Microsoft, Agent Framework overview | https://learn.microsoft.com/en-us/agent-framework/overview/
  - OpenAI, A practical guide to building agents | https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
  - Microsoft, Power Automate pricing | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing
  - Microsoft, Copilot Studio billing rates and management | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
  - Microsoft, Copilot Credits Guide, December 2026 | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/CopilotCreditsGuide.pdf
  - Microsoft, Fix failed to get UI element errors | https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors
  - Gartner, press release of 25 June 2025 | https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
---

Use a workflow when you can draw every step and your systems can talk to each other. Use RPA when a system can only be reached through its screens. Use an AI agent when the steps themselves change from case to case. Score each process, not the whole department, start with the simplest type that passes, and expect to combine them.

## What each one does

- **Workflow automation** follows fixed rules and passes data between systems through an API, which is a doorway that software makers build for other software.
- **RPA** (robotic process automation) also follows fixed rules, but it works the screen like a person would: open, click, copy, paste.
- **An AI agent** is given a goal and some tools. It decides which step to take next, looks at the result and decides again.

There is a useful middle option: a workflow with one AI step, such as reading a PDF or sorting an email. The path stays fixed and only that step uses judgment. OpenAI's guide makes the same distinction: a [simple chatbot, a single model call or a classifier isn't an agent](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), because it doesn't control the workflow.

Companies that sell agent technology advise restraint. Anthropic recommends [the simplest solution possible, adding complexity only when needed](https://www.anthropic.com/research/building-effective-agents). Microsoft's agent documentation says that if you can [write a function to handle the task, do that instead](https://learn.microsoft.com/en-us/agent-framework/overview/).

## Score the process on five questions

Give the process 0, 1 or 2 points on each line. The points are our suggestion, not an industry standard, so adjust the volume bands to your size.

| Question | 0 points | 1 point | 2 points |
| --- | --- | --- | --- |
| A. Can you draw the whole flowchart? | Yes, every branch | Yes, except one or two judgment steps | No, the next step depends on what turns up |
| B. How varied is the input? | Fixed fields | Same facts, many layouts | Free text, conversations, mixed files |
| C. What does a wrong action cost? | A quick correction | Hours or money to put right | Can't be undone, or causes legal or safety harm |
| D. How many cases a month? | Under 500 | 500 to 5,000 | Over 5,000 |
| E. Do the systems have an API? | All of them | Some | None |

Now read the result in three parts.

1. **Add A and B. This is your need for AI.** At 0, you don't need any. At 1 or 2, keep a fixed workflow and add one AI step for the reading or the judgment. At 3 or 4, or whenever A alone scores 2, an agent is worth testing.
2. **Add C and D. This is your risk.** At 0 or 1, an agent can act by itself within set limits. At 2 or more, it prepares the action and a person approves it, at least until you have months of results. The exception is a score of 0 on C and 2 on D: mistakes are cheap and approving every case is not, so check a sample.
3. **Use E to choose the hands.** Where there's an API, use it. Where there isn't, RPA does that one step. An agent doesn't remove this question, because it also needs a way in: an API, a bot or permission to work the screen itself.

## Five processes sorted

These are example scores for a mid-sized company. Yours will differ.

| Process | A | B | C | D | E | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Web orders into the ERP | 0 | 0 | 1 | 1 | 0 | Workflow, no AI |
| Statements from supplier portals with no API | 0 | 0 | 1 | 0 | 2 | RPA |
| Supplier invoices arriving as PDFs | 1 | 1 | 1 | 1 | 0 | Workflow with an AI reading step, exceptions to a person |
| Finding the cause of internal access problems | 2 | 2 | 0 | 0 | 0 | Agent that looks things up by itself and reports the cause |
| Refund disputes outside policy | 2 | 2 | 2 | 1 | 1 | Agent gathers the facts and drafts, a person decides |

The invoice line is the easiest one to overbuy. The steps are fixed: read, match, approve, post. Only the reading varies. Our article on [when a person should check what the AI read](/insights/human-review-document-processing) covers that hand-off.

## What the licences cost

Prices below are in US dollars from Microsoft's US site as of December 2026, used because they are published. The Power Automate prices assume you pay yearly, and Microsoft notes that [the prices it shows may differ from the actual list price](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing). They exclude tax, building work, support and licences for the programs a bot opens.

| Type | Published price | 2,000 cases a month | 20,000 cases a month |
| --- | --- | --- | --- |
| Workflow | [Premium, $15 per user a month](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) | $15 | From $15, subject to service limits |
| RPA, unattended | [Process, $150 per bot a month, or $215 with a hosted machine](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) | $150 | $300 or more |
| Agent | [5 credits per agent action](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) at [$0.01 per credit](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/CopilotCreditsGuide.pdf) | $400 | $4,000 |

The agent line assumes four actions per case, as in [Microsoft's own order-processing example](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management): 4 x 5 credits x $0.01 = $0.20. Longer reasoning and document reading add to it. The RPA line assumes three minutes per case, so 20,000 cases need 1,000 hours of bot time. One bot runs one job at a time and a month has about 730 hours, so you'd need at least two.

Look at the shape as well as the size. A workflow's licence barely moves as you grow, RPA goes up in steps, and an agent's bill rises with every case. We work through the full bill in [what an AI agent costs to run each month](/insights/ai-agent-running-cost).

## What to do with the bots you already have

Work out two numbers for each bot, once a year:

**Upkeep** = licence + (repair hours x hourly cost) + (hours spent on cases it failed x hourly cost)

**Saving** = hours of manual work it replaces x hourly cost

| Example, per year | Bot 1: bank downloads | Bot 2: order entry |
| --- | --- | --- |
| Licence | $1,800 | $1,800 |
| Repairs | 24 hours x $70 = $1,680 | 120 hours x $70 = $8,400 |
| Failed cases | 12 hours x $35 = $420 | 60 hours x $35 = $2,100 |
| **Upkeep** | **$3,900** | **$12,300** |
| **Saving** | 480 hours x $35 = **$16,800** | 240 hours x $35 = **$8,400** |
| Decision | Keep | Replace |

Bot 1 is dull and reliable, so leave it alone. Bot 2 costs more than it saves. A common cause is a changing screen: Microsoft lists [changed window names and element structure](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors) among the usual reasons a bot can't find a button.

A broken bot isn't a reason to buy an agent, though. Score the process again. If A and B still add up to 0, check whether the system now has an API and replace the bot with a plain workflow. If there's still no API, compare the other routes in [how to connect a legacy system that has no API](/insights/integrate-legacy-system-without-api).

When upkeep is between half the saving and all of it, fix the cause of the failures first and score again in six months.

## When to choose none of them

Don't automate a process that is about to change, that nobody can describe the same way twice, or that takes less than a few hours a month. An agent on top of an unclear process gives you unclear results faster. Gartner forecast in June 2025 that [over 40% of agentic AI projects will be cancelled by the end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), naming rising costs, unclear business value and weak risk controls. That's a forecast, not a count, but the three causes make a good checklist.

If the score points to an agent, agree the pass mark before building and [test it against real past cases](/insights/how-to-test-an-ai-agent). If you'd like a second opinion on a process list, that is part of our [AI and automation service](/services/ai-automation).

## Common questions

### Is RPA still worth it?

Yes, for stable, repetitive work in systems that can't be reached any other way. It's a poor choice where an API exists, because a screen can change without warning and stop the bot. Treat each bot as a bridge with an end date: review it when the system behind it is upgraded or replaced.

### Can RPA and AI agents work together?

Yes. A common split is that the agent works out what should happen, a workflow applies the rules and records the decision, and RPA types the result into the one system without an API. Keep the approval step in the workflow, so the agent can't skip it.

### Should we replace our RPA bots with AI agents?

Not as a program. Replace a bot only when its upkeep is higher than its saving, and then choose the replacement by scoring the process again. If the broken bot was doing fixed-rule work, a workflow is the better replacement wherever the system has an API.

### How is an agent different from automation rules?

A rule says "when this happens, do that", and does the same thing every time. An agent is given a goal and chooses its own steps, so two similar cases can take different paths. That flexibility is why it needs limits, logs and testing that a simple rule doesn't.

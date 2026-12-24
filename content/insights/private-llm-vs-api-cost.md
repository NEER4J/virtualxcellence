---
title: Self-hosted LLM vs API cost: finding your break-even
description: Work out how many tokens a month would justify a private AI model, why published figures disagree, and when cost isn't the deciding question.
topic: ai
published: 2026-12-24
query: self-hosted LLM vs API cost
page: /services/ai-automation
image: server-room-poster
takeaways:
  - Break-even in tokens a month equals the private model's full monthly cost, staff included, divided by the API price per token.
  - In our worked example, document search for 200 staff costs about US$50 to US$1,000 a month by API at December 2026 list prices. The private set-up costs US$7,500.
  - Check that your servers can physically process the break-even volume. If they can't, the saving never arrives.
  - If the data may not leave your control, cost sets the budget. It doesn't make the decision.
related:
  - ai-agent-running-cost
  - canadian-data-residency-ai-models
  - microsoft-365-copilot-vs-custom-assistant
sources:
  - Pan and others, on-premise LLM cost-benefit analysis, version 3 | https://arxiv.org/html/2509.18101v3
  - Knoop and Holtmann, private LLM inference on consumer GPUs | https://arxiv.org/html/2601.09527v1
  - Olympio and others, reproducible LLM inference benchmarking | https://arxiv.org/html/2610.09778v1
  - Lenovo Press, LLM sizing guide | https://lenovopress.lenovo.com/lp2130-lenovo-llm-sizing-guide
  - OpenAI, API pricing | https://developers.openai.com/api/docs/pricing
  - Anthropic, Claude API pricing | https://platform.claude.com/docs/en/about-claude/pricing
---

At the volumes most mid-sized companies run, the paid API is usually cheaper, often by a wide margin. In our worked example a private model starts to pay somewhere between 2.7 and 54 billion tokens a month, depending on the API model it replaces. Divide the private model's full monthly cost by the API price per token, and you have your own break-even.

A token is a fragment of a word. API providers charge for tokens read (input) and tokens written (output), and output costs more. Prices below are in US dollars.

## Why published break-even points disagree so much

Search for this question and you'll find answers from 50 million tokens a month to nearly 15 billion. Each study can be right for its own assumptions, because three inputs move the result.

| Study | What it counted as the private cost | API it compared with | Result |
| --- | --- | --- | --- |
| [Consumer GPU study, January 2026](https://arxiv.org/html/2601.09527v1) | One $2,000 graphics card plus electricity | From GPT-5 nano to Claude Opus 4.5 | At 30 million tokens a day, 4 days against the dearest and 292 against the cheapest. At 1 million a day, 8,772 days against the cheapest. The authors call this the best case and say document search takes 5 to 30 times longer |
| [On-premise analysis, version 3](https://arxiv.org/html/2509.18101v3) | Purchased hardware and [its electricity](https://arxiv.org/html/2509.18101v1) | Several commercial models | Often within 3 months for small models, 3.8 to 34 months for medium ones, up to 5 to 9 years for large ones |
| [Benchmarking paper, October 2026](https://arxiv.org/html/2610.09778v1) | One rented cloud server at $3.07 an hour, about $2,241 a month | $0.15 to $0.60 per million tokens | 14.9 billion down to 3.7 billion tokens a month |

The pattern is easy to see once the assumptions sit side by side:

- **What counts as cost.** A card you buy is one figure. A rented server running all month is another. The second study says future work should [add staffing and maintenance](https://arxiv.org/html/2509.18101v3), and the third leaves out [engineering, storage and networking](https://arxiv.org/html/2610.09778v1).
- **Which API is replaced.** Replacing a premium model at $15 per million tokens pays back about a hundred times faster than replacing one at $0.15, before running costs.
- **How fast the server really runs.** The consumer study's main case works out to about 900 million tokens a month through one card. The October paper put a data-centre card kept 70% busy at [about 288 million](https://arxiv.org/html/2610.09778v1), well short of its own break-even.

The often-quoted 50 million isn't a break-even at all. It is the volume above which the on-premise authors consider a private model [worth looking at](https://arxiv.org/pdf/2509.18101v2).

## The formula, with staff included

**Break-even (million tokens a month) = private cost per month ÷ blended API price per million tokens**

Blended price means the input and output prices weighted by your own mix. If nine tokens in ten are input, it is 0.9 × input price + 0.1 × output price.

Here is an example private set-up. The server rate comes from the October paper. The staff and support lines are invented, so replace them with yours.

| Monthly cost | Example |
| --- | --- |
| Two rented GPU servers, so one can fail | $4,482 |
| A quarter of one engineer, for patching, monitoring and model updates | $2,500 |
| Storage, backups, logging and security tools | $518 |
| **Total** | **$7,500** |

Now the API side. As of December 2026, OpenAI lists [$0.10 in and $0.50 out](https://developers.openai.com/api/docs/pricing) per million tokens for its smallest current model, $1 and $5 for the middle one, and $2 and $10 for the larger one. Its flagship costs $8 and $40. Anthropic lists [the same $0.10 and $0.50](https://platform.claude.com/docs/en/about-claude/pricing) for its smallest model on prompts up to 100,000 tokens (five times that above it), and $2 and $10 for its mid-range one.

| API tier | Blended price (90% input) | Break-even against $7,500 |
| --- | --- | --- |
| Small | $0.14 | 53.6 billion tokens a month |
| Middle | $1.40 | 5.4 billion |
| Larger | $2.80 | 2.7 billion |

## Three workloads, priced both ways

Volumes here are examples. Swap in your own counts.

| Workload | Tokens a month | API cost: small, middle, larger | Private |
| --- | --- | --- | --- |
| 200 staff searching documents, 15 questions each on 21 working days, 6,000 tokens in and 400 out | 403 million | $50, $504, $1,008 | $7,500 |
| 20,000 invoices, 3,000 in and 500 out | 70 million | $11, $110, $220 | $7,500 |
| Agent handling 100,000 customer messages, five model calls each, 8,000 in and 400 out | 4.2 billion | $500, $5,000, $10,000 | $7,500 if two servers can cope |

Only the last row passes break-even, and only against the larger API model. It also depends on a question that is easy to skip.

## Can the servers do that much work?

Break-even assumes your hardware can handle the volume. At the 288 million tokens a month measured in the October paper, two servers manage 576 million. At the middle API price, that much work is worth about $806. You would spend $7,500 to avoid an $806 bill. The customer-message agent, at 4.2 billion tokens, would need about 15 of those servers. At $2,241 each, that is about $33,600 a month against a $10,000 API bill.

That benchmark is one test on one type of card, and newer hardware can do much more. So don't accept anyone's estimate in either direction. Ask for a measured figure on your model, your document lengths and your busiest hour, then run this check:

**Largest possible saving = measured monthly capacity × blended API price**

If that is lower than the private cost, no growth in volume will rescue the case. More volume only means more servers.

Memory is the other limit. Lenovo's sizing guide puts a 70-billion-parameter model at [168 GB of GPU memory](https://lenovopress.lenovo.com/lp2130-lenovo-llm-sizing-guide) at 16-bit precision, before anyone uses it. Serving 100 people at once with 8,000 tokens of context each adds about 262 GB. The guide's formula gives 42 GB if the model is compressed to 4 bits. So if a quote shows a single 80 GB card, ask how far the model was compressed and how answer quality was tested.

## Go or no-go in four questions

1. **Does a law, contract or policy forbid sending this data to an outside provider?** If it does, a private set-up is the requirement and the sums above only tell you the budget. If it doesn't, compare on cost.
2. **Would a provider's regional service satisfy the rule?** "Must be private" sometimes means only "must stay in the country and never be used for training". Read [what to check on Canadian data residency](/insights/canadian-data-residency-ai-models) before buying hardware.
3. **Is your steady volume above break-even against the cheapest model that passes your tests?** Compare with the model you need, not with the most expensive one on the list.
4. **Can your servers process that volume, with a named person looking after them?**

If cost is your only reason, go ahead only with a clear yes to both 3 and 4. Otherwise stay with the API and look again in six months, because prices and hardware both move quickly.

There are middle options too. You can run an openly licensed model on a cloud provider's pay-per-token service, with no servers to manage. Or you can rent a GPU server only while a nightly batch runs: at $3.07 an hour, 120 hours a month costs about $368.

## What tips the balance besides price

A private model gives you control over versions, so nothing changes until you change it. It can work without an internet connection. It also makes you responsible for security patches, spare capacity and replacing the model when a better one appears. An API gives you new models without a project, but the provider can retire the one you tested.

Model use is often a small part of the bill either way. Our breakdown of [what an AI agent costs to run each month](/insights/ai-agent-running-cost) covers support, review time and monitoring. If you'd like both options priced on your real volumes, that is part of our [AI and automation service](/services/ai-automation).

## Common questions

### When does a private LLM pay off?

When three things are true together: steady volume above your break-even, servers that can process it, and an API alternative that is fairly expensive. A legal or contractual ban on outside processing can justify one at any volume, but then you are paying for compliance and not for savings.

### Does buying the hardware change the answer?

It lowers the monthly figure if the server stays busy for years. Spread the purchase over three years, then add power, space, warranty, spares and the same staff time. A server that sits idle most of the day rarely pays back.

### Is a self-hosted model more secure than an API?

It removes one outside party. It doesn't secure itself. Access control, patching, logging and backups become your job, and an unpatched private server can be a bigger risk than a well-configured regional service. Compare the actual controls on both sides, not the location alone.

### How accurate does the volume estimate need to be?

Within a factor of two is enough to start, because the gap is usually much bigger than that. Run one month on the API with logging switched on, then use the real token counts. That month costs little and replaces every assumption in the table.

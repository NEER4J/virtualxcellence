---
title: Fixed price or time and materials for custom software?
description: Choose the right contract for a software project, compare one project costed four ways, and copy the controls that keep an hourly budget in check.
topic: software
published: 2026-12-24
query: fixed price vs time and materials software development
page: /services/development
image: boardroom-poster
takeaways:
  - Fixed price suits work you can describe well enough for two bidders to price the same thing.
  - Time and materials suits work that will change, but only if someone on your side reviews it every two weeks.
  - "Capped" has two meanings. Ask whether the supplier must finish the job or may stop when the money runs out.
  - You can mix them. Pay by time to work out the scope, then fix the price release by release.
related:
  - software-acceptance-criteria-contract
  - custom-software-cost-canada
  - vendor-scoring-matrix
sources:
  - 18F, Deciding what to buy | https://guides.18f.gov/derisking/federal-field-guide/deciding-what-to-buy/
  - UK Cabinet Office, Contracting for Agile guidance note | https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook/contracting-for-agile-guidance-note-html
  - US Federal Acquisition Regulation, 16.601 Time-and-materials contracts | https://www.acquisition.gov/far/16.601
  - CanadaBuys, Types of basis of payment | https://canadabuys.canada.ca/en/buyer-s-portal/buyer-s-guide/plan/basis-payment/types-basis-payment
  - CanadaBuys, Supply Manual chapter 4 (archived) | https://canadabuys.canada.ca/en/supply-manual/chapter-4
  - CanadaBuys, Standard clauses on price (archived) | https://canadabuys.canada.ca/en/how-procurement-works/policies-and-guidelines/standard-acquisition-clauses-and-conditions-manual-5c
  - TechFAR Hub, Contract types for agile development | https://techfarhub.usds.gov/solicitation/contract-design/
---

Choose a fixed price if you can describe the finished software well enough for two bidders to price the same thing. Choose time and materials with a limit if you can't, provided someone on your side can check the work every two weeks. If neither is true, buy a short paid discovery phase first and decide afterwards. Never sign an hourly contract with no limit.

## Who carries the risk of a wrong estimate

Under a fixed price, the supplier is paid the agreed amount whatever the work takes. Under time and materials, you pay for hours at agreed rates, so a wrong estimate is your problem.

Most advice on this comes from suppliers, and we're one too. Public buyers have less reason to take sides, and even they disagree:

- A US government guide [recommends time and materials with a not-to-exceed limit](https://guides.18f.gov/derisking/federal-field-guide/deciding-what-to-buy/) for this kind of work, because you're really buying a team's time, and it's easier to leave if the work is poor.
- The UK's guidance warns that time and materials [can drive the wrong behaviour](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook/contracting-for-agile-guidance-note-html). The buyer carries the risk of poor quality, and the supplier may end up selling time instead of results. It suggests fixed-price stages.
- US purchasing rules allow time and materials [only when the work can't be estimated accurately](https://www.acquisition.gov/far/16.601), and point out that it gives the supplier no profit reason to control cost.

These fit together better than they seem to. An hourly contract works when the buyer pays attention, and goes wrong when the buyer doesn't.

## Pick by scope, change and attention

| Your situation | Best fit | Reason |
| --- | --- | --- |
| Scope is clear, unlikely to change, little time to oversee | Fixed price | You can test the result, and the supplier manages the effort |
| Scope is clear but long, over about four months | Fixed price per release | Limits how much rides on one estimate |
| Goal is clear, details will move, you can review every two weeks | Time and materials with a limit | You steer, and stop when it's good enough |
| Goal is clear, details will move, nobody can review | Paid discovery, then fixed price | An unwatched hourly contract is the worst option here |
| Goal is still unclear | Discovery only, two to six weeks | No contract type fixes an unknown goal |
| Steady stream of changes on a live system | Monthly team or hours package | There's no end point to price |

Most comparisons ask which contract is more flexible. Ask instead how much attention you can give. Before you choose an hourly contract, name the person who'll spend half a day every week checking the work. If no name comes to mind, that settles it.

## "Capped" can mean two opposite things

A capped contract sounds safe. Ask one question before you sign: **what happens on the day the money runs out and the software isn't finished?**

Canadian federal purchasing has separate names for the two answers, and [every hourly contract must include one or the other](https://canadabuys.canada.ca/en/buyer-s-portal/buyer-s-guide/plan/basis-payment/types-basis-payment).

| | Ceiling price | Limitation of expenditure |
| --- | --- | --- |
| When the money runs out | Supplier must finish at its own cost | Supplier may stop |
| Who carries an overrun | Supplier | You |
| Needs | Full agreement on what the work is | Only an agreed purpose and budget |
| Suits | Well-understood work | Work that can't be estimated yet |

The [federal Supply Manual](https://canadabuys.canada.ca/en/supply-manual/chapter-4) (now archived) says a ceiling price requires full agreement on what the work includes. If a supplier offers you a hard cap on a vague scope, expect an argument later about what was in it.

Write the answer in words. "Capped at $225,000" doesn't tell anyone which kind you bought.

## One project, four contracts

Take an example project estimated at 1,500 hours, at $130 an hour. That's $195,000. The fixed-price bid adds 25% for risk, making $243,750. The two limited contracts stop at $224,250, which is 15% above the estimate.

| How it turns out | Fixed price | Hourly, no limit | Hourly, supplier must finish | Hourly, supplier may stop |
| --- | --- | --- | --- | --- |
| Goes well, 1,350 hours | $243,750 | $175,500 | $175,500 | $175,500 |
| As estimated, 1,500 hours | $243,750 | $195,000 | $195,000 | $195,000 |
| Goes badly, 2,100 hours | $243,750 | $273,000 | $224,250 | $224,250, with 375 hours of work missing |
| As estimated, plus 200 hours you add | $269,750 | $221,000 | $221,000 | $221,000 |

Now weigh it. If you think there's a 25% chance it goes well, 50% as estimated and 25% badly, the hourly contract averages about 1,610 hours, or $210,000. The fixed price costs about $34,000 more than that on average. In return, your worst case is $29,000 better.

**Decision rule:** a fixed price is worth the extra if an overrun would hurt you more than the premium does. For a business that would have to stop the project at $250,000, it probably is. For one that can absorb $273,000, it probably isn't.

The "supplier must finish" column looks like a bargain, and that's the catch. A careful supplier will price the promise into its rate or insist on a tight definition. A careless one will cut testing when the hours run low. Agree [acceptance criteria with fault limits](/insights/software-acceptance-criteria-contract) whichever you pick.

## How changes work under a fixed price

A fixed price fixes the scope too. Each change becomes a negotiation, at a point when you can't easily go elsewhere. Four terms keep it fair:

1. **Agree the change rate now.** Put the hourly or daily rate for extra work in the contract.
2. **Allow swaps.** Any feature not yet started can be exchanged for one of similar size at no charge.
3. **Set a reply time.** The supplier prices a request within five working days, in hours, with the effect on the date.
4. **Keep a reserve.** Hold 10% to 15% of the price for changes and don't tell the supplier the amount.

If you make more than a handful of changes in the first month, the scope wasn't ready to be fixed. Stop and re-plan.

## Controls for an hourly contract

These are the clauses to ask for, in plain words for your lawyer to finish:

- **A limit**, with one sentence saying which of the two kinds it is.
- **A warning.** The supplier writes to you when 75% of the money is committed, or sooner if it looks too little, with a forecast to finish. [Standard federal clauses](https://canadabuys.canada.ca/en/how-procurement-works/policies-and-guidelines/standard-acquisition-clauses-and-conditions-manual-5c) use this figure.
- **A two-week rhythm.** Working software is shown every two weeks, not slides.
- **A right to stop.** You can end the contract on ten working days' notice and pay only for work done.
- **Your repository.** Code goes into your account as it's written, so stopping leaves you with something. Settle [who owns the code](/insights/who-owns-outsourced-source-code-canada) at the same time.
- **Named people.** Changes to the team need your agreement, and learning time for replacements isn't billed.
- **Clear invoices.** Hours by person and by feature.

### A monthly check that takes ten minutes

| Number | Example |
| --- | --- |
| Share of the money spent | 55% |
| Share of must-have features accepted | 35% |
| Supplier's forecast of total hours | 1,850 |
| Open critical and high faults | 3 |

Compare the first two. A gap in the first month is normal, because setup produces few features. If spending is still more than 15 points ahead of accepted features for two months running, pause new work and decide whether to cut scope, raise the limit or stop. In the example the gap is 20 points. If last month looked the same, hold that meeting now.

## Mix the two by phase

The US government's [advice on contract types](https://techfarhub.usds.gov/solicitation/contract-design/) suggests moving hourly work to fixed prices once costs and the team's pace are known, and the UK note suggests paying by time for discovery. A sensible order for many projects:

1. **Discovery, two to six weeks.** Time and materials with a small limit. You get screens, a feature list, tests and a price, and you own all of it.
2. **First release.** Fixed price, as short as possible.
3. **Later releases.** Fixed price each, or hourly with a limit if you now trust each other.
4. **After launch.** A monthly fee for fixes and a rate for changes.

Work out a budget before you ask for bids, using the [scope-based cost estimate](/insights/custom-software-cost-canada), so you can tell a cheap bid from an incomplete one, and compare the answers in a [vendor scoring matrix](/insights/vendor-scoring-matrix). Whoever you talk to about [building the software](/services/development), ask them to price discovery on its own.

## Common questions

### What is capped time and materials?

You pay for hours at agreed rates up to a maximum. What happens at the maximum depends on the wording. In one version the supplier has to finish without more pay. In the other it can stop, and you decide whether to add money. Insist that the contract says which.

### Which contract has less risk for the buyer?

A fixed price has less budget risk, and more risk of disputes over scope and of corners cut when the work runs over. An hourly contract has less risk of being stuck with the wrong thing, and more of overspending. Your risk is lowest with short stages, clear tests and a right to leave, under either type.

### When does a dedicated team make sense?

When you have at least six months of steady work, an ordered list of what comes next and your own person leading the product. Without that person, a dedicated team stays busy but not necessarily useful. Agree a notice period of 30 days or less.

### Can a supplier change a fixed price?

Not on its own, unless the contract allows it. It can ask for more if you change the scope, or if a condition it relied on turns out to be false, such as access to your data by a set date. Read the list of assumptions in the quote.

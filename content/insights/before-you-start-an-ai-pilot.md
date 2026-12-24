---
title: Five things to settle before you start an AI pilot
description: Settle the process, baseline, hand-over rule, data limits and stopping point in one week, and copy a one-page pilot charter with the sums shown.
topic: ai
published: 2026-12-24
query: how to start an AI pilot project
page: /services/ai-automation
image: briefing
takeaways:
  - Pick one frequent process with one named owner. If any of the five selection tests scores zero, choose another.
  - Measure today's volume, time, errors and cost first, and keep part of the work outside the pilot to compare against.
  - Write three lists before any code. They say what the system may do alone, what needs approval and what it must never touch.
  - Set two numbers and a date. One number means go, the other means stop, and the meeting is already booked.
related:
  - how-long-ai-automation-takes
  - ai-automation-roi
  - how-to-test-an-ai-agent
  - ai-agent-vs-rpa-vs-workflow
sources:
  - RAND, The Root Causes of Failure for Artificial Intelligence Projects, 2024 | https://www.rand.org/pubs/research_reports/RRA2680-1.html
  - Anthropic, Building effective agents | https://www.anthropic.com/research/building-effective-agents
  - Anthropic, Demystifying evals for AI agents | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
---

To start an AI pilot project, settle five things first: one process with one owner, how it performs today, when a person takes over, where the data may go, and the result that would make you stop. You can agree all five in a week and fit them on one page. Code comes after that.

The page matters because the start is where many projects go wrong. In a 2024 RAND study based on interviews, people working in industry said [the most common root cause of failure](https://www.rand.org/pubs/research_reports/RRA2680-1.html) was business leaders misunderstanding how to set the project up to succeed.

## Check that a pilot is the right step

A pilot answers one question: is this worth running for real? If you're asking something else, you need a different exercise.

| | Question | Data and users | Ends with |
| --- | --- | --- | --- |
| Proof of concept | Can it be done at all? | Samples, project team only | Yes or no |
| **Pilot** | **Is it worth running for real?** | **Live work, limited volume, real staff** | **Go, change or stop** |
| Rollout | How do we run it for everyone? | All of it | Handover to the team that will run it |

Don't run a pilot if the process will be replaced within a year, or if nobody can approve the next stage. Pause too if the steps follow fixed rules. Anthropic, which sells AI models, still recommends [the simplest solution possible](https://www.anthropic.com/research/building-effective-agents), adding complexity only when it's needed. Our comparison of [AI agents, RPA and workflows](/insights/ai-agent-vs-rpa-vs-workflow) helps you choose.

## 1. One process, with one owner

"Improve customer service" is too wide. "Answer delivery-status emails" is about right. Score each candidate from 0 to 2 on five tests:

| Candidate (example) | Happens daily | Similar each time | Has an owner who feels the pain | Mistakes are easy to undo | Data is available now | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Delivery-status emails | 2 | 2 | 2 | 2 | 1 | **9** |
| Matching supplier statements | 1 | 2 | 2 | 1 | 1 | **7** |
| Setting credit limits | 1 | 1 | 2 | 0 | 1 | **5** |
| "Improve customer service" | 2 | 0 | 0 | 1 | 0 | **3** |

**Start with the highest score, provided it has no zeros.** A zero for the owner is the one people try to argue around. Without a name, nobody will release staff for testing or make the final call.

## 2. A baseline you measured

Record four figures: volume, time per case, error rate and cost. Two to four weeks of real data is usually enough. If your systems don't log handling time, put a stopwatch on 50 cases and have a second person check 100 finished ones for errors. Do this before the pilot is switched on, even if it delays the start.

Then keep a comparison group. In the example below, orders ending in an odd number go through the pilot and even ones are handled as usual. If a snowstorm doubles the number of delivery questions, both halves feel it, and you can still see what the system changed. A simple before-and-after comparison would credit or blame it for the weather.

Don't replace this with a survey. Staff can tell you whether they like the tool. They're often poor judges of the minutes it saves, as our [guide to AI return on investment](/insights/ai-automation-roi) shows.

## 3. The line where a person takes over

Write three lists in plain language. For delivery-status emails they might read:

- **May do alone:** find the order, look up the carrier's status, sort the email into the right queue.
- **Needs approval:** send any reply to a customer.
- **Must never do:** promise a new delivery date, offer a refund, change an address, mention another customer's order.

In a first pilot, keep the top list short. Enforce the bottom list through what the system can access, not by asking it to behave. If it can't write to the address field, that rule holds. The lists are also something your auditors can test.

## 4. Where the data may go

List each piece of data the pilot needs, who may see it and which countries it may be processed in. For our example that means order number, status, customer name and email text. Payment details and notes about complaints stay out.

Do this in the first week, because the answer can rule out a hosted AI model and change the whole design. It also takes longer than sponsors expect. The RAND study found leaders often [weren't prepared for the time and cost](https://www.rand.org/pubs/research_reports/RRA2680-1.html) of getting and cleaning their organization's data. Canadian buyers can use our [data residency checks for AI models](/insights/canadian-data-residency-ai-models).

## 5. The result that would make you stop

Agree one number for going ahead and another for stopping. A pilot that can't fail can't teach you anything, and a clean stop is a good use of a small budget. Here's how to find the numbers, using an invented distributor and Canadian dollars:

- **Today:** 1,400 emails a month, 6 minutes each, at C$36 an hour. That's C$0.60 a minute.
- **Cost of the system:** C$600 a month to run, plus C$30,000 still to spend on the full build, spread over 24 months (C$1,250). Total C$1,850 a month.
- **Value of one minute saved per email:** 1,400 × C$0.60 = C$840 a month.
- **Break-even:** C$1,850 ÷ C$840 = 2.2 minutes saved, so 3.8 minutes per email.

**Stop above 3.8 minutes. Go at 3.3 or less**, which leaves about C$420 a month to spare. In between, fix one named problem, run two more weeks and decide. Leave the pilot's own cost out of this sum, because by decision day it's spent and stopping won't bring it back. The sum also treats every saved minute as money, which your finance team may not accept, so agree that with them first.

Add one rule that has nothing to do with money. Here, a single reply showing one customer another's order ends the pilot.

## The one-page pilot charter

Copy the left column and replace the right.

| Item | Example entry |
| --- | --- |
| Question | Should we use AI to draft delivery-status replies for all customers? |
| Process and owner | Delivery-status emails. Owner: customer service manager |
| Baseline | 1,400 a month, 6 minutes each, 4% need a correction, C$3.60 each |
| Pilot group | Odd-numbered orders for six weeks, about 970 emails |
| Alone, approve, never | As listed in section 3 |
| Data and location | Order number, status, name, email text. Processed in Canada only |
| Go | 3.3 minutes or less including checking, and no more than 4% need a correction |
| Stop | Above 3.8 minutes, or any customer sees another's order |
| Decision meeting | Date, time and four names, booked now |
| If the answer is go | Budget holder, amount and the team that will run it |
| If the answer is stop | How we switch it off, return the data and write up what we learned |

The last two rows are the ones that get left blank. Without them, a pilot that works can sit for months waiting for a budget round.

## Who decides what, day by day

| Day | Decision | Who makes it | What it looks like |
| --- | --- | --- | --- |
| Monday | Process and owner | Business sponsor | One sentence and one name |
| Tuesday | How to measure the baseline | Process owner | Volume, time, errors, cost |
| Wednesday | Hand-over rule | Process owner and risk | Alone, approve or never |
| Thursday | Data limits | Security and legal | Data list and permitted locations |
| Friday | Go and stop numbers | Business sponsor and finance | Two numbers and a date |

If your baseline needs three weeks of counting, start on Tuesday and book the system work around it. For the rest of the schedule, see [how long AI automation takes](/insights/how-long-ai-automation-takes).

If you'd like someone to challenge your page before you commit, that's a good first conversation to have with our [AI and automation team](/services/ai-automation).

## Common questions

### How much should an AI pilot cost?

Less than it could earn you. In the example, a system that just reaches "go" leaves about C$420 a month after running and build costs, or roughly C$10,000 over 24 months. A C$50,000 pilot couldn't pay for itself on that process alone. Pick a bigger process or a smaller pilot, and ask for a fixed price that includes testing and switching off.

### How many cases do we need to test before going live?

Plan on at least 100 real cases. Begin with 20 to 50 simple ones, which Anthropic calls [a great start when they come from real failures](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), then add to them before you rely on the score. Our guide to [testing an AI agent](/insights/how-to-test-an-ai-agent) shows what a clean result proves at each number.

### Can we use real customer data in a pilot?

Only if your privacy and security people have agreed the fields, the location and who can see them. A pilot isn't exempt because it's small. Begin with old cases that have names removed, then move to live ones once the approvals are in writing.

### Should we run several pilots at once?

Usually not for the first round. Each needs an owner, a baseline and time from the same few experts. Two at once is manageable if they have different owners. Five is a sign that nobody has chosen, and most will end without a decision.

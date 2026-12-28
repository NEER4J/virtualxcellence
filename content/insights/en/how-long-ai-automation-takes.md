---
title: "How long does AI automation take? A 22-week example"
description: Plan an AI automation project week by week, see what a six-week promise leaves out, and give your board a date range that you can defend.
topic: ai
published: 2026-12-24
query: how long does it take to implement AI automation
page: /services/ai-automation
image: workshop
takeaways:
  - Plan on five to eight months for one process that reads real documents and writes to an ERP.
  - In the example plan, building takes six of 22 weeks. Approvals, sample data and the pilot take most of the rest.
  - Give the board a range now and a date for narrowing it. Add 54% before anything is proven and 10% near the end.
  - Ask for system access, a test environment and sample documents in week one.
related:
  - ai-automation-roi
  - human-review-document-processing
  - ai-vendor-evaluation-checklist
sources:
  - Gartner, Duration of Generative AI Projects | https://www.gartner.com/en/documents/6588202
  - Gartner survey on AI in production, May 2024 | https://www.gartner.com/en/newsroom/press-releases/2024-05-07-gartner-survey-finds-generative-ai-is-now-the-most-frequently-deployed-ai-solution-in-organizations
  - Gartner, Lack of AI-Ready Data Puts AI Projects at Risk, February 2025 | https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk
  - HM Treasury, Optimism Bias guidance | https://assets.publishing.service.gov.uk/media/5a74dae740f0b65f61322c72/Optimism_bias.pdf
---
Allow five to eight months to automate one process that reads real documents and posts to your ERP, counted from choosing the process to relying on the result. The low end is the 22-week example below with nothing going wrong. The high end adds contingency. Only six of those weeks are building, so a six-week promise may be an honest answer to a smaller question.

## What the surveys found

Survey averages run to months, not weeks. A 2024 Gartner survey put generative AI projects at [29.3 weeks from idea to production](https://www.gartner.com/en/documents/6588202), with 7.2 of those weeks spent just vetting the idea. Gartner's May 2024 figures, covering AI projects in general, were [eight months from prototype to production](https://www.gartner.com/en/newsroom/press-releases/2024-05-07-gartner-survey-finds-generative-ai-is-now-the-most-frequently-deployed-ai-solution-in-organizations), with only 48% of projects getting there at all.

The two figures measure different things and both date from 2024 or earlier. They're still a fair test for a proposal: if yours says six weeks, find out what the other 23 were for.

## A 22-week plan for one process

This example automates supplier invoices: read them, check them against purchase orders, post them to the ERP. Stages overlap where different people do the work.

| Stage | Weeks | Who you need | What holds it up |
| --- | --- | --- | --- |
| 1. Agree the process, the owner, today's figures and a stopping point | 1 to 3 | Sponsor, process owner | Nobody has measured today's time or error rate |
| 2. Get approvals and access | 1 to 7 | IT, security, privacy, ERP administrator | Review queues, no test system, a missing ERP licence |
| 3. Collect samples and record the correct answers | 3 to 6 | Two experienced staff, about three days each | Those two are the busiest people you have |
| 4. Build, and connect to the test ERP | 6 to 11 | Supplier or developers, ERP specialist | Field mappings and rules nobody wrote down |
| 5. Test on documents the builders haven't seen | 11 to 12 | Process owner | Arguing about what counts as a pass |
| 6. Run on live work, with every result checked | 13 to 18 | The team that does the job | Needs at least one month-end |
| 7. Decide and sign off | 19 | Sponsor, finance, security | The meeting isn't booked |
| 8. Release in steps: one supplier group, then the rest | 20 to 22 | Process owner, support | New layouts, holidays |

Stage 2 is the easiest one to leave out. It takes little effort and a lot of waiting, so check whether the supplier's quote mentions it. It also depends almost entirely on your side.

## Why the supplier's number is smaller

Suppliers estimate what they control. A six-week figure may describe stage 4 alone, with clean samples, a working test system and someone available to answer questions. All three are your job.

Ask three things about any timeline:

1. On what day does the clock start: signature, or when access works?
2. Which of the eight stages above does it include?
3. What happens to the price if access arrives three weeks late?

Sample data deserves its own warning. In a Gartner survey published in 2025, [63% of organizations lacked the right data practices for AI, or weren't sure they had them](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk). For a document project, that can mean supplier records with duplicates, purchase orders closed late, or approval rules that live in one person's head.

## Add contingency, then take it away as you learn

The UK Treasury publishes ranges for correcting early estimates, based on how far past public projects overran. For equipment and software development, its [adjustment to planned duration runs from 10% to 54%](https://assets.publishing.service.gov.uk/media/5a74dae740f0b65f61322c72/Optimism_bias.pdf). Your project is far smaller, so borrow the range as a starting point, not a forecast.

Our suggestion is to apply it only to the weeks that remain, and to lower it when something is proven. The 30% step is our own midpoint.

| What you've proven | Add to the remaining weeks | In the example |
| --- | --- | --- |
| Nothing yet | 54% | 22 weeks becomes 34 |
| Access works and samples are in hand (week 7) | 30% | 15 weeks left becomes 20, finishing around week 27 |
| The pilot has passed a month-end (week 18) | 10% | 4 weeks left becomes 5, finishing around week 23 |

Now you have something to tell the board: "Between 24 and 34 weeks. We'll narrow that in week 7, when we know whether access and data are sorted." The 24 is the plan plus 10%. A range with a date for the next update is more use to them than a single date that moves.

## Start these in week one

None of them needs a signed design, and each can cost weeks later:

- Request a separate system account for the automation, with the smallest set of rights that works.
- Ask whether the ERP has a test copy, how old its data is, and whether connecting needs a licence.
- Book the security and privacy reviews. Ask for the form today.
- Reserve the two staff who'll record correct answers, with their manager's written agreement.
- Export 300 recent documents, including the ugly ones.
- Get the ERP change calendar. Many finance teams freeze changes at year-end.
- Put the go or stop meeting in everyone's calendar now.

The [decisions to settle before a pilot](/insights/before-you-start-an-ai-pilot) belong in the same week.

## How to go faster without fooling yourself

**Read first, write later.** Let the system fill in a draft and have a person post it. You avoid most of the ERP approval and find out sooner whether the reading is good enough. The saving is smaller until the second step.

**Narrow the scope.** Ten suppliers with a consistent layout make a real pilot. All suppliers in four languages make a research project.

**Use a connector that already exists**, if your ERP vendor supports one, and accept its limits.

Two things shouldn't be cut. Testing on unseen documents is how you learn whether it works, and a month-end is when unusual cases turn up. Dropping either moves the delay to after launch, where it costs more.

If you'd like a second opinion on a proposed schedule, our [AI and automation team](/services/ai-automation) can go through it with you.

## Common questions

### How long should an AI pilot run?

Long enough to collect the cases you need, plus one full business cycle. Divide the number of cases by weekly volume: 300 checked results at 80 a week takes about four weeks. If the process has a month-end peak, include it. Our guide to [human review](/insights/human-review-document-processing) explains what 300 clean cases do and don't prove.

### Why do AI pilots stall?

Often because nobody agreed what success would trigger. The pilot works well enough, then waits for a security review, a budget or an owner that should have been arranged earlier. Set the pass mark, the meeting date and the budget for the next stage before the pilot begins.

### Can AI automation really be done in six weeks?

A narrow version can, if it only drafts work for a person to approve, uses documents you can share freely and doesn't change records in another system. Treat that as a trial with a date to decide, not as the finished project.

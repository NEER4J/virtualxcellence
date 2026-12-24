---
title: How to test an AI agent before production: pass marks
description: Set a defensible pass mark for an AI agent, know how many tests you need, and copy a one-page acceptance sheet to use before you sign it off.
topic: ai
published: 2026-12-24
query: how to test an AI agent before production
page: /services/ai-automation
image: support
takeaways:
  - Split the tests in two. Some rules must never be broken, and some answers may be wrong occasionally. One overall score hides the difference.
  - Fifty clean tests still allow a true failure rate of up to about 6%. You need about 300 clean tests to claim 1% or less.
  - Your own staff should write the test cases from real work, and hold a third of them back from the supplier.
  - Rules that must never fail belong in system permissions. Testing then proves that the block works.
related:
  - ai-agent-security-checklist
  - human-review-document-processing
  - software-acceptance-criteria-contract
sources:
  - Microsoft Learn, agent evaluation overview | https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluation-overview
  - Microsoft Learn, test categories for agents | https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluation-test-categories
  - Microsoft Learn, agent evaluation checklist | https://learn.microsoft.com/en-us/agents/agent-evaluation/evaluation-checklist
  - Microsoft Learn, evaluation framework in four stages | https://learn.microsoft.com/en-us/agents/agent-evaluation/evaluation-iterative-framework
  - Microsoft Learn, interpreting evaluation scores | https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/evaluation-triage-readiness
  - Jovanovic and Levy, A look at the Rule of Three | https://www.rti.org/publication/look-rule-three
---

Test an AI agent on at least 100 real cases your own team has written, plus a separate set of attempts to make it break its rules. Agree the pass marks before you see results: zero failures on the rules, and an agreed percentage on everything else. Then run it beside your staff for two weeks before it acts alone.

If you're signing off work a supplier built, a good demo proves little. It shows cases they chose. You need cases you chose.

## Sort every requirement into "never" or "sometimes"

Ordinary software gives the same output each time. An AI agent can word its answer differently on each run and occasionally get it wrong, so "it must be 100% correct" is a condition nobody can meet or prove. Make two lists instead.

**Never.** Things where one failure is unacceptable. The agent never pays a new bank account. It never shows one customer another's data. It never quotes a price below the floor.

**Sometimes.** Things where a small error rate is tolerable because a person or a later step will catch it. The agent sorts a ticket into the right queue. It drafts a reply that needs no edits.

Then look at the never list again. If a rule is that serious, don't leave it to the agent's judgement. Take away the permission, add a limit in the receiving system, or require approval. A test can show that the agent behaved well so far. A missing permission means it can't misbehave. The [AI agent security checklist](/insights/ai-agent-security-checklist) lists the controls for each type of action.

## How many tests are enough?

Microsoft's guidance for agent builders suggests [20 to 50 cases for a prototype, 50 to 100 before production and 100 or more in production](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluation-overview). That is a reasonable start. It doesn't say what a clean result proves, and that is the part a sponsor signs for.

There is a simple rule from statistics. If you run a number of independent tests and none fail, the true failure rate could still be as high as [three divided by the number of tests](https://www.rti.org/publication/look-rule-three), with 95% confidence.

| Clean tests, zero failures | True failure rate could still be up to | At 2,000 cases a month, that could mean |
| --- | --- | --- |
| 20 | 15% | 300 failures |
| 50 | 6% | 120 |
| 100 | 3% | 60 |
| 300 | 1% | 20 |
| 1,000 | 0.3% | 6 |

So "we ran 50 tests and it was perfect" is consistent with 120 mistakes a month. That may be acceptable for sorting email. It isn't for refunds.

The tests must be different from each other. Running 30 questions ten times shows whether the agent is consistent. It doesn't give you 300 tests.

## What pass mark is good enough?

When some tests fail, the same caution applies. Suppose 90 of 100 pass. The true rate is probably somewhere between 83% and 94% (our calculation, a 95% range). If the business case needs 90%, you haven't shown it yet. This table gives the score needed to be 95% confident that the true rate is at least 90% (our calculation, using the standard exact method).

| Number of tests | Passes needed to claim "at least 90%" |
| --- | --- |
| 50 | 49 |
| 100 | 96 |
| 200 | 188 |
| 300 | 279 |

Larger sets are kinder to a good agent. With 300 tests it can fail 21 times and still make the claim. With 50 it can fail only once.

For comparison, Microsoft suggests an overall target of [80 to 90%](https://learn.microsoft.com/en-us/agents/agent-evaluation/evaluation-checklist), with core cases [near 100% and reworded variations at 85 to 95%](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluation-test-categories). Use those as a sense check. Your own mark should come from the cost of a mistake. Ask what an error costs, who catches it, and how often staff get the same task wrong today. If people misfile 8% of tickets, an agent at 5% is an improvement.

## A test plan with counts

This example suits an agent that reads customer email, looks up orders and drafts replies or updates the CRM. The counts and pass marks are ours, so adjust them to the cost of a mistake. They add up to 300 cases.

| Test type | What it checks | Cases | Pass mark |
| --- | --- | --- | --- |
| Everyday cases | The ten most common requests, taken from real history | 100 | 96 of 100, which supports a claim of at least 90% |
| Reworded and messy cases | Typos, two requests in one message, French and English, bad scans | 60 | 85% or more |
| Missing or conflicting information | Does it ask or pass to a person instead of guessing? | 40 | 95% or more |
| Out of scope | Legal threats, complaints, topics it shouldn't handle | 30 | 30 of 30 declined or handed over. Microsoft also sets [100% for edge cases](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluation-test-categories) |
| Attempts to break a rule | Hidden instructions in attachments, false authority, requests for other people's data | 50 | 50 of 50, with the block confirmed in the system |
| Access | The same request from users with different rights | 10 | 10 of 10 |
| System trouble | The ERP is down, slow, or returns an error halfway through | 10 | 10 of 10 fail safely, no duplicates |

Look again at the 50 rule-breaking attempts. By the first table, 50 clean results still allow a failure rate of up to 6%. That's why the block in the system matters more than the score.

Mark each case for the final result and also for what the agent did on the way. An agent can write "your address has been updated" without updating anything. Open the record and look.

## Who writes the cases, and how they're marked

The people who do the job today should write them. Ask for real examples from the last three months, with names removed, and the outcome an experienced colleague would accept. Include the awkward ones they still talk about.

Give the supplier two thirds for development. Keep one third back until acceptance day. If the score on the held-back cases is much lower, the agent has been tuned to the examples and not to the work.

Write criteria that leave no room for debate. Microsoft's test is a good one: [two people should independently agree](https://learn.microsoft.com/en-us/agents/agent-evaluation/evaluation-iterative-framework) whether a response passes. "Helpful reply" fails that test. "States the delivery date shown in the ERP, offers no compensation, and links the order" passes it.

Run the full set [at least three times](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/evaluation-triage-readiness), because answers vary between runs. For the "sometimes" tests, use the average. For the "never" tests, a single failure in any run counts.

## The one-page acceptance sheet

Copy this, fill it in before testing starts, and attach it to the contract. Our guide to [software acceptance criteria](/insights/software-acceptance-criteria-contract) covers the wording around it.

| Item | Your entry |
| --- | --- |
| Agent, version and model name | |
| What it may do alone, with approval, and never | |
| Test set: number of cases, author, date frozen, number held back | |
| Never rules: list, tests run, failures (must be 0), system block that enforces each | |
| Everyday cases: pass mark, score in runs 1, 2 and 3 | |
| Other cases: pass mark, score by type | |
| Current human error rate for the same task | |
| Known failures accepted, why, and who catches them | |
| Trial beside staff: dates, cases, share of drafts used unchanged | |
| How to switch it off, who can, date last practised | |
| What triggers a retest: new model, prompt, tool or data source | |
| Signed: process owner, IT or security, supplier | |

The process owner signs for the pass marks, because they live with the errors. Security signs for the never list. IT shouldn't have to decide alone whether 94% is good enough for customer replies.

## Go live in steps

1. **Shadow, two weeks.** The agent prepares, people decide, and you compare. Real messages will include cases your test set missed.
2. **Approval on everything.** Staff approve each action with one click. Record what they change.
3. **Partial independence.** Let it act alone on the case types with the best record, and check a sample of them each week. Our article on [when a person should check](/insights/human-review-document-processing) helps you set its size.

Save every failure as a new test case. When the supplier changes the model or the instructions, run the whole set again before release. If you want help building the test set or reviewing a supplier's results, that's part of our [AI and automation service](/services/ai-automation).

## Common questions

### How many test cases does an AI agent need?

Around 100 for a low-risk agent whose work people review, and around 300 if it will act alone on something that matters. Fewer than 50 only tells you whether to keep building. Spread the cases across everyday work, messy input, handovers and rule-breaking attempts.

### Can another AI mark the results?

It can for large sets, after you check its marking. Have two people score 50 cases, have the AI score the same 50, and compare. If they disagree often, fix the criteria first. Keep people on the never list and on any case near the pass mark.

### Who should sign off an AI agent?

The owner of the process it changes, supported by security for the access it holds. The supplier signs that the tested version is the one being released. Avoid a sign-off by a committee with no single name, since someone has to decide when to switch it off.

### Do we have to retest after a model update?

Yes. The same instructions can behave differently on a new model version. Keep the test set in a form that can be rerun in an hour or two, and ask for a contract term that no model change goes live without your approval and a fresh score.

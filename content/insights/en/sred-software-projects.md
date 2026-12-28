---
title: "SR&ED for software projects: what counts, what doesn't"
description: Sort your own software project into claimable and routine work, see the contractor sum worked out, and start the weekly records a claim depends on.
topic: rules
only: en
published: 2026-12-24
query: SR&ED software development
page: /services/fractional-cfo
image: developer
advice: tax
takeaways:
  - Claimable work tries to solve a technical problem that existing knowledge can't answer. New to your company isn't enough.
  - A routine business project can have one or two hard parts inside. Claim the hard parts and the work that directly supports them.
  - A $300,000 contract with an arm's-length Canadian firm, all of it eligible, can earn an $84,000 credit for a qualifying small company. Contractor work done abroad earns nothing.
  - Records made during the work carry a claim. Start a short weekly log on day one, and file within 18 months of your year end.
related:
  - offshore-software-development-cost-canada
  - custom-software-cost-canada
  - who-owns-outsourced-source-code-canada
  - fractional-cfo-vs-controller
sources:
  - Canada Revenue Agency, Guidelines on the eligibility of work | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-policies-guidelines/guidelines-eligibility-work-sred-tax-incentives.html
  - Canada Revenue Agency, What work is eligible | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-eligibility.html
  - Canada Revenue Agency, SR&ED news and updates | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/whats-new-program.html
  - Department of Finance, Budget 2026 tax measures | https://budget.canada.ca/2026/report-rapport/tm-mf-en.html
  - Canada Revenue Agency, SR&ED investment tax credit policy | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/investment-tax-credit-policy.html
  - Canada Revenue Agency, Assistance and contract payments policy | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/assistance-contract-payments-policy.html
  - Canada Revenue Agency, Contract expenditures policy | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/contract-expenditures-performed-on-behalf-a-claimant-policy.html
  - Canada Revenue Agency, Salary or wages policy | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/salary-wages-policy.html
  - Canada Revenue Agency, SR&ED filing requirements policy | https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/filing-requirements-policy.html
  - Canada Revenue Agency, Guide to Form T661 | https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4088/guide-form-t661-scientific-research-experimental-development-expenditures-claim-guide-form-t661.html
---

Software work counts for SR&ED, Canada's research tax credit, when your team had to find out by experiment whether something was technically possible, because existing knowledge couldn't tell them. Building a normal application with known tools doesn't count, however large, late or difficult it was. Often only a small share of a project qualifies, so the job is to find that share and prove it.

## The test, in words a developer can use

The Canada Revenue Agency (CRA) asks [why the work was done and how](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-eligibility.html). It must aim at a technological advancement, and it must be a systematic investigation by experiment or analysis. Three questions get you most of the way:

1. **Could a competent developer have known the answer?** Technological uncertainty means it's unknown whether a result can be achieved, [because the available knowledge is insufficient](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-policies-guidelines/guidelines-eligibility-work-sred-tax-incentives.html). Doubt about budget, deadline or sales is business uncertainty and doesn't count.
2. **Did you form an idea and test it?** The CRA looks for a defined problem, a hypothesis, a planned test and a conclusion. Trying things until one works [isn't enough](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-policies-guidelines/guidelines-eligibility-work-sred-tax-incentives.html), and nor is being well organized.
3. **What did you learn that wasn't known before?** A failed experiment can qualify, and a successful launch may not.

## One project, ten tasks

Take an invented example. A parts distributor builds a customer portal. Customers type descriptions such as "that rubber thing for the 2009 pump", and the portal must find the right item among two million, from suppliers who share no common codes. The team tests the available search and matching products on real requests, and none comes close.

| Task | Likely? | Why |
| --- | --- | --- |
| Logins, account pages, order history | Unlikely | Standard practice with a predictable result |
| Connecting to the finance system through its documented interface | Unlikely | Known method, even if it takes months |
| Interviews and screen testing with customers | Unlikely | Finding out what users want is market research, which the definition [leaves out](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-eligibility.html) |
| Testing existing matching tools on real requests | Depends | In if it establishes what's unknown and feeds the experiments. Out if you were choosing a product |
| Designing and testing a new matching method | Likely | Nobody could say whether usable accuracy was reachable |
| Programming the experimental versions | Likely | Programming is recognized [support work](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4088/guide-form-t661-scientific-research-experimental-development-expenditures-claim-guide-form-t661.html) when it serves the investigation |
| Labelling 5,000 sample requests for the tests | Depends | In to the extent the experiment needs it. Building a general product database is out |
| Getting answers in under a second | Depends | Adding servers or known caching is out. A new approach, tried because known ones failed, may be in |
| Fixing faults after launch | Unlikely | [Routine troubleshooting isn't SR&ED](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-policies-guidelines/guidelines-eligibility-work-sred-tax-incentives.html), even when it's systematic |
| The same matching experiments, run by a contractor's team overseas | No | The contract work has to be carried on in Canada |

Look at the first two rows. They might be half the budget, and someone will be tempted to include them because "it's all one project". Resist that. A claim padded with ordinary pages invites doubts about the part that deserves the credit.

## The contractor sum

Suppose the portal costs $620,000, all of it outsourced to a firm you have no ownership or family ties with ("arm's length"). The invoices can be split like this:

| Part of the invoice | Amount | Eligible |
| --- | --- | --- |
| Matching research done in Canada | $300,000 | [80% of it](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/assistance-contract-payments-policy.html): $240,000 |
| Ordinary portal work in Canada | $220,000 | $0 |
| Matching experiments done abroad | $100,000 | $0 |
| **Total** | **$620,000** | **$240,000** |

At the enhanced 35% rate, the federal credit is $240,000 × 35% = **$84,000**, about 13.5% of the whole bill. At the basic 15% rate it's $36,000. Had the overseas experiments been done in Canada at the same price, they'd have added $28,000. In practice they'd cost more here, so compare the full figures with our guide to [offshore development costs](/insights/offshore-software-development-cost-canada).

These rates are the rules as of December 2026. The November 2026 budget [proposes to widen SR&ED](https://budget.canada.ca/2026/report-rapport/tm-mf-en.html) to some costs of reaching the market, such as tests needed for a first regulatory approval and registering patents or copyrighted software. It would apply to tax years that begin on or after budget day. We couldn't confirm that it has become law, and it wouldn't turn ordinary development into research. Provincial credits may come on top. The credit also affects your other deductions, so ask your accountant for the after-tax number before you put $84,000 in a budget.

### Who gets 35%?

The [enhanced, refundable rate](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/investment-tax-credit-policy.html) is for Canadian-controlled private corporations, on up to [$6 million of spending a year](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/whats-new-program.html). That limit applies to tax years starting after 15 December 2024. It shrinks as taxable capital in the previous year goes from $15 million to $75 million, though these companies can now [elect a revenue test instead](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/investment-tax-credit-policy.html). Associated companies share one limit. Eligible Canadian public corporations can now get the enhanced rate too. Most other companies earn 15%, usually as a reduction in tax and not a cheque.

### What about staff abroad?

If a contract is entirely for work outside Canada, [none of it is allowed](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/contract-expenditures-performed-on-behalf-a-claimant-policy.html). If only part of it is, the part done in Canada can still count. There's a narrow exception for your own employees who live in Canada and do supporting work elsewhere, capped at [10% of your SR&ED salaries in Canada](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/salary-wages-policy.html). It doesn't cover contractors.

## Put three things in the development contract

- **Where each part is done.** Ask for hours by task and by location on every invoice. Without that split you can't separate the $300,000 from the $100,000.
- **Who will claim.** State that the research is performed on your behalf, and that the supplier won't claim the same work.
- **Access to evidence.** Test results, design notes and the names of the people involved should reach you monthly. Settle [who owns the code](/insights/who-owns-outsourced-source-code-canada) in the same document.

## Records to keep each week

Give one person 15 minutes every Friday. This log is a template you can copy:

| Entry | Example |
| --- | --- |
| Problem we can't solve with known methods | Best available tool finds the right part in 41% of test requests. We need 85% |
| Idea being tested | Combining part measurements with the text will separate near-identical items |
| Test and result | 5,000 requests, 58% correct. Fails on parts under 10 mm |
| What we concluded | Measurements help only when the supplier's data is complete. Next: estimate missing sizes |
| Who and how long | Two developers, 46 hours, Toronto |
| Where the proof is | Test run 14, code branch "match-v3", meeting notes of the day |

Write down failures with the same care, since they show that the result wasn't obvious. Keep timesheets by task, not by project. "Portal, 40 hours" can't be split later.

## Put the filing date in the calendar

Corporations must report the costs [within 12 months of the day their tax return is due](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/filing-requirements-policy.html), which is 18 months after the tax year ends. For a year ending 31 December 2025, the return is due on 30 June 2026 and the last day for the claim is 30 June 2027. After that you can't file or change it.

Aim much earlier. The CRA says a claim sent [at least 90 days before the deadline](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/sred-claim/submit.html) should leave time for a first review, which means time to fix a mistake.

## When it isn't worth claiming

Preparing a claim takes time from the people who did the work, and the CRA may review it. If an honest sort of your tasks leaves $20,000 of eligible contract work, the credit is $20,000 × 80% × 35% = $5,600, before advice fees. Be careful with anyone who offers to find eligible work in a project your own technical lead calls routine.

If you haven't started yet, consider the CRA's [pre-claim approval](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/whats-new-program.html). Since 1 April 2026, businesses with [gross business income under $25 million](https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program/apply-pre-claim-approval.html) can ask whether a project qualifies before spending anything. It's optional, and you still have to file the claim.

Budget the project so that it works without the credit. A [finance lead who joins part-time](/services/fractional-cfo) can set up the cost split and the weekly log before the first invoice arrives, and work with your tax adviser on the claim.

## Common questions

### Can you claim SR&ED for contractors?

Yes, if the contractor performs eligible work in Canada on your behalf. For an arm's-length contractor, 80% of the eligible amount goes into the calculation. Routine work on the same invoice doesn't count, so ask for a split by task. Payments to related companies follow different rules.

### Does building a custom app count as SR&ED?

Rarely as a whole. Screens, databases, connections and reports usually rely on known methods. A part may qualify if existing knowledge couldn't tell your developers whether it would work and they tested their way to an answer. Being custom, complex or expensive doesn't change that.

### Does a failed project qualify?

It can. The test looks at the uncertainty and the way you investigated it, not at commercial success. A dropped feature with good test records may be easier to support than a successful one with none. The part of the project that was routine still doesn't count.

### What is Form T661?

It's the form on which you describe each project and list the costs, filed with your tax return. The CRA's guide explains the project description and the evidence you should have. For a corporation, it has to reach the CRA within 18 months of the end of the tax year. Costs left out by then can't be added.

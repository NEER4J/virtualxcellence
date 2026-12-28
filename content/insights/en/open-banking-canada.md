---
title: "Open banking in Canada in 2027: what to prepare now"
description: What is law, what is still proposed and what has no date yet, plus six jobs a lender, credit union or fintech can start before the rules are final.
topic: industries
only: en
published: 2026-12-24
query: open banking Canada 2027
page: /industries/finance
image: finance
takeaways:
  - The Act passed in March 2026, but on 24 December 2026 we could find only proposed regulations. Accreditation comes first, and data sharing follows in phases.
  - Only large banks will have to take part at the start. Credit unions and other lenders can choose to join.
  - No date has been set for the ban on screen scraping. Find where you rely on it now, because replacing it is likely to be your longest job.
  - Consent will last no more than 12 months, so plan for renewal in any product that reads bank data.
related:
  - data-breach-notification-canada
  - soc-2-vs-iso-27001-first
  - reduce-false-positives-fraud-detection
  - penetration-testing-cost-canada
sources:
  - Canada Gazette Part I, proposed Consumer-Driven Banking Regulations, 27 June 2026 | https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html
  - Justice Laws, Consumer-Driven Banking Act | https://laws-lois.justice.gc.ca/eng/acts/C-36.78/FullText.html
  - Department of Finance, next steps for the framework, November 2026 | https://www.canada.ca/en/department-finance/news/2026/11/canada-takes-next-steps-in-implementing-the-consumer-driven-banking-framework.html
  - Department of Finance, Budget 2025 framework | https://www.canada.ca/en/department-finance/programs/financial-sector-policy/open-banking-implementation/budget-2025-canadas-framework-for-consumer-driven-banking.html
  - Bank of Canada, draft application requirements for participating entities | https://www.bankofcanada.ca/wp-content/uploads/2026/10/Participating-entity-accreditation-application-requirements-under-the-Consumer-Driven-Banking-Act.pdf
  - Bank of Canada, FAPI 2.0 security profile, December 2026 | https://www.bankofcanada.ca/2026/12/the-bank-of-canada-has-chosen-fapi-2-0-as-the-security-profile-for-the-consumer-driven-banking-framework/
  - Bank of Canada, advisory committee notes, 21 July 2026 | https://www.bankofcanada.ca/wp-content/uploads/2026/08/CDB-AD-COM-2026-summary-July-21-2026.pdf
---

Start with the work that will be useful whatever the final rules say: find where you use screen scraping, list the bank data you need, tidy up consent records and question your suppliers. Canada's open banking law has passed, but we found only proposed regulations as of 24 December 2026, and accreditation is due to open before any data has to be shared. Hold off on building the full connection.

## What is settled and what isn't

Officially it's called consumer-driven banking: a customer tells their bank to share their data with another provider through a secure connection. The word "consumer" is broader than it sounds, because the Act's purpose clause [includes businesses](https://laws-lois.justice.gc.ca/eng/acts/C-36.78/page-1.html).

| Item | Status on 24 December 2026 |
| --- | --- |
| Consumer-Driven Banking Act | Passed in March 2026. [Many sections aren't in force](https://laws-lois.justice.gc.ca/eng/acts/C-36.78/FullText.html) |
| Regulations | [Proposed in June 2026](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html). The comment period ended on 26 August. We found no final version. Final text was [targeted for late 2026 or early 2027](https://www.bankofcanada.ca/wp-content/uploads/2026/08/CDB-AD-COM-2026-summary-July-21-2026.pdf) |
| Technical standard | [FDX is the designated standards body](https://www.canada.ca/en/department-finance/news/2026/11/canada-takes-next-steps-in-implementing-the-consumer-driven-banking-framework.html) as of November 2026 |
| Security profile | [FAPI 2.0 was chosen](https://www.bankofcanada.ca/2026/12/the-bank-of-canada-has-chosen-fapi-2-0-as-the-security-profile-for-the-consumer-driven-banking-framework/) in December 2026. Guidance is still to come |
| Complaints | OBSI is the [designated external body](https://www.canada.ca/en/department-finance/news/2026/11/canada-takes-next-steps-in-implementing-the-consumer-driven-banking-framework.html) |
| Accreditation | Draft application requirements published. We found no opening date |
| Ban on screen scraping | In the Act, not in force, [no date set](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) |
| Payments and account switching | The government [aims to legislate this by mid-2027](https://www.canada.ca/en/department-finance/programs/financial-sector-policy/open-banking-implementation/budget-2025-canadas-framework-for-consumer-driven-banking.html). The first phase only reads data |

The government intends to bring the full set of regulations into force [within one year of final publication](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html), starting with accreditation. Data would then arrive in order: deposit and payment accounts, lending, registered accounts, and last, non-registered investments. A product that needs mortgage or RRSP data will wait longer than one that needs chequing transactions.

These targets have slipped before. Finance had earlier [aimed for an early 2026 launch](https://www.canada.ca/en/department-finance/programs/financial-sector-policy/open-banking-implementation/2024-fall-economic-statement-canadas-complete-framework-consumer-driven-banking.html).

## Which group are you in?

| You are | What the framework means for you | Decide now |
| --- | --- | --- |
| A large bank | You'll [be required to take part](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) if you pass a retail-volume threshold. We couldn't confirm the figure | Your program is presumably under way |
| A smaller bank or federally regulated lender | [You can opt in](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) | Whether customers would leave if they couldn't connect their accounts |
| A credit union | You can opt in, and may use a [streamlined application](https://www.bankofcanada.ca/wp-content/uploads/2026/10/Participating-entity-accreditation-application-requirements-under-the-Consumer-Driven-Banking-Act.pdf) | Whether your banking-system supplier will build the connection, and at whose cost |
| A fintech or lender that wants bank data directly | You need accreditation. Unless you're a registered payment provider or a regulated institution, expect the standard route | Whether you can meet the security and insurance tests |
| A business that gets bank data through another company | The Act describes third-party providers that [work under contract for a participating entity](https://laws-lois.justice.gc.ca/eng/acts/C-36.78/page-1.html). They have [their own draft accreditation requirements](https://www.bankofcanada.ca/wp-content/uploads/2026/10/Third-party-service-provider-accreditation-application-requirements-under-the-Consumer-Driven-Banking-Act.pdf) | Which of you would be the participating entity |

The last row catches people out. Don't assume your data provider's accreditation will cover you. Ask it, in writing, which role each of you would hold.

### What accreditation is likely to ask for

The Bank of Canada will accredit and supervise. Its [draft requirements](https://www.bankofcanada.ca/wp-content/uploads/2026/10/Participating-entity-accreditation-application-requirements-under-the-Consumer-Driven-Banking-Act.pdf) ask for proof that a skilled independent party has confirmed your security safeguards within the 12 months before you apply. ISO 27001 certificates, SOC reports and assessments based on the NIST framework are among the accepted evidence. On the standard route, expect to show insurance or a comparable guarantee and a place of business in Canada too. The [proposed accreditation fee is $2,500](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) for every applicant, adjusted for inflation. Budget separately for the security review and the insurance.

If you have none of those reports, that's your long lead item. Compare [SOC 2 with ISO 27001](/insights/soc-2-vs-iso-27001-first) before booking an auditor, and mind the 12-month window: evidence gathered too early will expire.

## Six jobs worth starting this quarter

**1. Find every use of screen scraping.** Scraping means a customer hands over their online banking password and software logs in as them. Around [nine million Canadians](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) share data this way. Look beyond the product team: income checks in lending, bank feeds in accounting, and collections tools often use it without anyone calling it that.

**2. Map the fields you need.** For each use, write down the exact data, not "bank statements". The planned scope covers account information, balances, transactions and product data. Anything outside it needs another source.

**3. Fix consent records.** Under the Act, consent can last [no more than 12 months](https://laws-lois.justice.gc.ca/eng/acts/C-36.78/FullText.html). Store who agreed, to what, for which purpose, when, when it ends and when it was withdrawn. Then check that a withdrawal actually stops the data.

**4. Check how your APIs are protected.** FAPI 2.0 is a stricter way of using the login and permission standards many APIs already follow. Ask your team or supplier whether they've implemented it anywhere, and test what you already expose. A [scoped penetration test](/insights/penetration-testing-cost-canada) will find basic gaps first.

**5. Name incident contacts.** The proposal would have you [tell affected consumers](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html) about a breach that creates a risk of significant harm, and send investigation reports to the Bank of Canada. That sits beside [existing breach duties](/insights/data-breach-notification-canada). Use one process, with one more address on the list.

**6. Question your suppliers.** The questions are below.

### A sample inventory

This is an invented example for a mid-sized lender. One page like it is enough to brief an executive.

| Where | Method today | Fields needed | First phase that covers it | If it stopped tomorrow |
| --- | --- | --- | --- | --- |
| Income check, personal loans | Scraping, through a provider | 90 days of deposits, account holder name | Deposit accounts | 400 applications a week go to manual review |
| Debt check, personal loans | Scraping | Balances and limits on other loans | Lending accounts | Credit report covers most of it |
| Bank feed, finance team | Scraping, inside the accounting tool | Own transactions | Deposit accounts | Download files weekly |
| Asset check, mortgages | PDF upload | Investment balances | Registered, then non-registered accounts | No change |

Rank by the last column. Here the income check comes first, because 400 applications a week would need people. The mortgage row can wait: the data arrives last, and the current method doesn't depend on scraping.

### Questions to send your data provider

- Which of our connections use scraping, and which use a bank's own interface?
- Will you apply for accreditation? As what, and for which services?
- What would we have to be accredited for ourselves?
- Which version of the FDX standard do you support, and when will you support FAPI 2.0?
- How will you handle consent renewal, and who contacts our customer?
- What happens to our price and service if a bank blocks scraping before the new connection is ready?

## What to leave until later

Don't build to a data specification yet, sign a multi-year contract that assumes a launch date, or promise customers payments through the framework. Don't rush an application either. Draft guidance has [only started to appear](https://www.bankofcanada.ca/regulatory-oversight/consumer-driven-banking/consultation-on-draft-supervisory-guidelines-for-consumer-driven-banking-supervision/), and more consultations are planned.

Waiting has a cost too. Once you take part, penalties can reach [$10 million for an organization](https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html), so leave enough time to prepare properly. Set a date in February to re-read the status table, and again when the final regulations appear in Part II of the Canada Gazette.

If you want help with the inventory, the API review or supplier questions, that's part of our [work with financial services](/industries/finance).

## Common questions

### When does open banking start in Canada?

There's no single start date. Final regulations were expected in late 2026 or early 2027, accreditation opens first, and the whole set is meant to be in force within a year of final publication. If those targets hold, 2027 is the year of applications and possibly first connections, with some account types arriving later.

### Is screen scraping banned in Canada?

Not as of December 2026. The Act contains a prohibition that isn't in force. The government says it will consult further on timing and on what the ban covers. A bank's own terms may still forbid customers from sharing their password, so read those as a separate matter.

### Do credit unions have to take part?

No. The proposed rules require large banks to join and let credit unions opt in, with a streamlined application for provincially regulated institutions. The practical question is whether your members will expect to connect their accounts to other apps, and whether your core banking supplier can support it.

### Which data standard will Canada use?

FDX, the Financial Data Exchange standard. The government designated its standards body in November 2026 and says Canada can keep using and amending the standard on its own terms. The Bank of Canada has chosen FAPI 2.0 for security and will work with FDX to build it into the standard.

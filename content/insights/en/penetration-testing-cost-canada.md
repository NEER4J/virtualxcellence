---
title: "Penetration testing cost in Canada and how to scope it"
description: Published Canadian price ranges, a scoping sheet that makes quotes comparable, three sample scopes in days, and signs of a scan sold as a test.
topic: security
only: en
published: 2026-12-24
query: penetration testing cost canada
page: /services/cybersecurity
image: server
takeaways:
  - Published Canadian prices for one web application or a small set of internet-facing systems mostly fall between C$5,000 and C$30,000, and they come from firms that sell or list testing.
  - Ask every firm how many tester days are in the price. Published day rates run from about C$1,500 to C$3,000.
  - Send every bidder the same one-page scope, with user roles, input pages, API calls, addresses and retest terms filled in.
  - A scan is enough when nobody requires a test by name and you run no custom software that handles logins, money or personal data.
related:
  - soc-2-vs-iso-27001-first
  - cyber-insurance-requirements-canada
  - software-acceptance-criteria-contract
sources:
  - NIST, Technical Guide to Information Security Testing (SP 800-115) | https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-115.pdf
  - PCI Security Standards Council, Penetration Testing Guidance 1.1 | https://listings.pcisecuritystandards.org/documents/Penetration-Testing-Guidance-v1_1.pdf
  - PCI Security Standards Council, PCI DSS 4.0 self-assessment questionnaire D | https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf
  - Packetlabs, Penetration testing pricing | https://www.packetlabs.net/posts/penetration-testing-pricing/
  - GetPentest, Penetration testing cost in Canada | https://getpentest.ca/penetration-testing-cost-canada
  - Stingrai, Average penetration test cost in Canada 2026 | https://www.stingrai.io/blog/average-cost-of-pentest-canada-2026
---

Most published Canadian prices for testing one web application, or a small set of internet-facing systems, sit between C$5,000 and C$30,000. Products with many user roles, an API and an internal network cost more. The spread is wide because a "penetration test" can mean three days of work or 20. Send every firm the same scope, ask for tester days, and compare those.

## What Canadian firms publish

No regulator or trade body publishes a Canadian rate card that we could find. These figures come from companies that sell or list testing, checked in December 2026. Use them to spot an outlier, not to set a budget.

| Source | Web application | Internet-facing network | Day rate |
| --- | --- | --- | --- |
| [Testing firm's pricing guide](https://www.packetlabs.net/posts/penetration-testing-pricing/), which calls its figures illustrative | C$8,000 to C$25,000 | C$5,000 to C$15,000 | Not given |
| [Canadian testing directory](https://getpentest.ca/penetration-testing-cost-canada) that sells listings | C$5,000 to C$12,000 without a login; C$10,000 to C$30,000 with two or three roles | C$6,000 to C$15,000 for up to about 50 live systems | C$1,500 to C$2,800 |
| [Second firm's 2026 guide](https://www.stingrai.io/blog/average-cost-of-pentest-canada-2026) | C$5,000 to C$12,000 for a small one with a single role; C$12,000 to C$25,000 with several roles; C$25,000 to C$40,000 or more for a large one | C$8,000 to C$15,000 for a small set of systems; C$15,000 to C$35,000 as standard | [C$1,800 to C$3,000](https://www.stingrai.io/blog/penetration-testing-cost-per-hour-2026), quoting another firm |

The biggest cost may not be on any quote. The directory above puts the engineering time to fix what's found at C$8,000 to C$40,000. Reserve people as well as money.

## Decide whether you need a test or a scan

A scan is software that looks for known weaknesses. In a test, [a person exploits a weakness to confirm it's real](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-115.pdf) and sees how far it leads. Card industry guidance says a scan takes [seconds to minutes per system, and a test takes days or weeks](https://listings.pcisecuritystandards.org/documents/Penetration-Testing-Guidance-v1_1.pdf).

**A scan is enough when both are true:**

- No customer, insurer, auditor or contract asks for a penetration test by name.
- The systems are standard products, with no custom software that handles logins, money or personal information.

**Scan first, then test,** if you haven't scanned and patched in the past three months. Testers who arrive to a backlog of missing updates will spend your days writing those up.

**Buy a test when** the clause says "penetration test", when you run custom software that holds something valuable, or when a major change goes live. Before you order, ask whoever wants it four things: which systems, how recent, by whom, and whether they need the report or just a letter.

## Fill in this sheet before asking for quotes

Copy it, complete the middle column, and send the same version to everyone.

| Item | Your answer | Why it changes the price |
| --- | --- | --- |
| Goal | "Customer X needs a report by May" | Sets the deadline and the report type |
| User roles | Number, and what each can do | Every role is tested against the others |
| Pages or forms that accept input | Rough count | Each is a place to attack |
| API calls | Count, plus documentation | Usually tested by hand |
| Customers sharing one system | Yes or no | Adds checks that one can't see another's data |
| Internet addresses in use | Live ones, not the whole block | Drives network testing time |
| Internal network | Sites, servers, Windows domains | A separate piece of work |
| Environment | Test copy or live system | Live means slower, more careful work |
| Starting knowledge | None, logins, or logins plus code and diagrams | More knowledge finds more per day |
| Off limits | Systems, hours, techniques | Protects operations |
| Outside hosting | Provider names | Their rules may restrict testing |
| Retest | Rounds included, and by when | A common extra charge |
| Deliverables | Full report, customer letter, call with developers | Adds writing time |

Give testers working logins. Paying them to get past a login page buys less coverage of what's behind it. NIST's testing guide says to agree the [rules of engagement](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-115.pdf) before work starts, including permitted addresses and excluded systems, and its Appendix B has a template. Never let anyone begin without that signed permission.

## Three sample scopes, in days

The day ranges are our planning assumptions, so replace them with the bidders' numbers. The cost columns multiply them by the directory's day rates of C$1,500 and C$2,800.

| Scope | Testing | Reporting | Total days | At C$1,500 | At C$2,800 |
| --- | --- | --- | --- | --- | --- |
| **A. Internet-facing systems:** 40 live addresses, no custom software | 3 to 5 | 1 | 4 to 6 | C$6,000 to C$9,000 | C$11,200 to C$16,800 |
| **B. Customer portal:** 2 roles, 25 input pages, 30 API calls, test copy | 5 to 8 | 1 to 2 | 6 to 10 | C$9,000 to C$15,000 | C$16,800 to C$28,000 |
| **C. Online product:** 4 roles, shared by many customers, 120 API calls, cloud settings | 12 to 18 | 2 to 3 | 14 to 21 | C$21,000 to C$31,500 | C$39,200 to C$58,800 |

If the budget covers half of scope C, don't ask for all of it in half the time. Test logins, permissions between customers and payments this year, and put the rest in writing for next year.

## Compare quotes by tester day

**Example: three quotes for scope B (invented)**

| | Quote 1 | Quote 2 | Quote 3 |
| --- | --- | --- | --- |
| Price | C$9,500 | C$14,400 | C$16,800 |
| Tester days stated | None | 6 | 8 |
| Retest | Not mentioned | C$2,000 extra | Included |
| Price with one retest | Unknown | C$16,400 | C$16,800 |
| Per tester day, with retest | Unknown | C$2,733 | C$2,100 |

Quote 3 costs C$400 more than quote 2 and buys two more days. Quote 1 isn't cheap until someone explains what it contains.

### Signs of a scan sold as a test

- The price depends only on the number of addresses.
- Nobody asks about roles, logins or what the business does.
- The firm won't state days or say who will do the work.
- The sample report lists severity scores with no steps to reproduce a finding.
- Results are promised a day after the work starts.

Ask for a redacted sample report before signing. That one request answers most of these.

## What the report should contain

[Card industry guidance](https://listings.pcisecuritystandards.org/documents/Penetration-Testing-Guidance-v1_1.pdf) suggests a report outline that works in other industries too. This shorter list is adapted from it, with the fixes and dates we'd add. Put it in the contract:

1. A one-page summary for executives.
2. Scope, dates, and who tested.
3. Method, and any limits such as restricted hours.
4. Each finding, with proof, steps to repeat it, business effect and a fix.
5. Weaknesses the testers couldn't exploit but that still affect your security.
6. Retest results, with dates.

If an outside developer built the software, agree who pays to fix serious findings before the test. The place to settle that is [the acceptance terms in your development contract](/insights/software-acceptance-criteria-contract).

To have someone check your scope sheet before it goes out, talk to our [cybersecurity team](/services/cybersecurity).

## Common questions

### How often should you do a penetration test?

Follow the contract or standard that applies to you. For organizations under the card payment rules that require it, that's [at least once every 12 months and after any significant change](https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf). Without a rule, yearly for important custom software is reasonable, plus a test after a new login system, payment flow or hosting move.

### How long does it take from order to report?

Plan for more elapsed time than tester days. A six-day test may take several weeks once you add scheduling, access, writing and review. Ask for the start date, draft date and final date in the quote. If a customer deadline is close, ask whether a letter can come before the full report.

### Is a retest included?

It varies, so ask. The directory cited above puts one at [up to C$6,000](https://getpentest.ca/penetration-testing-cost-canada), or free if you fix things within the firm's time limit. Check how many rounds you get and how long you have to fix things, because 30 days is tight if a finding needs a redesign.

### Will one report satisfy a customer, an insurer and an auditor?

Often, if it's recent and covers the right systems. Check the scope each one expects first. An auditor for [SOC 2 or ISO 27001](/insights/soc-2-vs-iso-27001-first) cares about the systems in your audit, while [an insurer's form](/insights/cyber-insurance-requirements-canada) may be asking about everything facing the internet.

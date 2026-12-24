---
title: "Software acceptance criteria: what to put in the contract"
description: Sample acceptance wording, a defect severity table with numbers, a rule for the testing window and what to agree if you run late with testing.
topic: software
published: 2026-12-24
query: software acceptance criteria contract
page: /services/development
image: briefing
takeaways:
  - Write each test so that two people who dislike each other would still record the same result.
  - Start from no open critical or high defects, a fixed cap on medium ones with repair dates, and a list of the rest.
  - Set the testing window from the number of tests, and start the clock only when the release is ready to test.
  - Refuse automatic acceptance on silence. Accept a written reminder and a short grace period instead.
related:
  - fixed-price-vs-time-and-materials
  - who-owns-outsourced-source-code-canada
  - how-to-test-an-ai-agent
sources:
  - UK Government, Call-Off Schedule 13, Implementation Plan and Testing | https://assets.publishing.service.gov.uk/media/68357d44e9440506ee953ad7/Call-Off_Schedule_13_-_Implementation_Plan_and_Testing_v1.0_PA.pdf
  - Public Services and Procurement Canada, Supplemental general conditions 4002 (archived) | https://canadabuys.canada.ca/en/standard-acquisition-clauses-and-conditions-manual-4?saccid=4002
  - 18F, Sample Quality Assurance Surveillance Plan | https://guides.18f.gov/derisking-government-tech/resources/quality-indicators/
  - Government of Ontario, Sale of Goods Act, sections 33 and 34 | https://www.ontario.ca/laws/statute/90s01
  - TechFAR Hub, VA mobile applications case study | https://techfarhub.cio.gov/learning-center/case-studies/VA-mobile-apps-cloud-migration
advice: legal
---

Your contract should fix five things: the tests the software must pass, how serious a fault must be to block sign-off, how many days you have to test, who signs, and what happens if you're late. A workable opening position is no open critical or high faults, no more than five medium ones with repair dates, and payment due only against a signed certificate.

## Write tests two people would judge the same way

"The system must be user-friendly and fast" can't be passed or failed. Each criterion needs a starting point, an action, a result you can see and a number where one applies.

| Vague | Can be judged |
| --- | --- |
| Fast search | With 50,000 customer records loaded, a search by surname shows results within 2 seconds in 19 of 20 tries |
| Secure access | A user with the clerk role can't open or export a payroll record, even with its direct web address |
| Works with our accounting system | 100 test invoices arrive in the accounting system with matching totals, and a rejected one appears on the error list with a reason |
| Easy to use | Four of five staff who haven't seen the screen before can enter an order without help in under five minutes |

Here is a full test case for one rule, laid out so you can copy it:

| Field | Example |
| --- | --- |
| Test number | AT-014 |
| Rule being tested | Invoices over $10,000 need two approvals |
| Starting point | Test users A and B are both approvers. Invoice 501 is for $10,000.01 |
| Steps | A approves invoice 501. A tries to approve it again. B approves it |
| Expected result | After A, the status is "Waiting for second approval" and the invoice can't be paid. A's second try is refused. After B, the status is "Approved" |
| Also check | Invoice 502, for exactly $10,000.00, is approved after A alone |
| Evidence | Screenshot of each status, and an audit log entry with both names and times |

The last two rows do the most work. The boundary case settles whether "over $10,000" includes $10,000, and naming the evidence stops a debate about what somebody saw.

### Add the checks nobody asks for until it's too late

Some qualities never appear in a feature list. A US government guide has [a sample set of quality measures](https://guides.18f.gov/derisking-government-tech/resources/quality-indicators/) you can adapt: automated tests covering 90% of the code, no accessibility errors against the WCAG 2.2 AA standard, a build and deployment that runs from a single command, no medium or high security weaknesses, and documented code. Write the measures yourself rather than leaving them to the supplier.

## Put numbers on fault severity

"No major bugs" fails on the word "major". Define each level by its effect on work, then cap it.

| Level | Meaning | Example | Allowed at sign-off |
| --- | --- | --- | --- |
| Critical | Data lost, exposed or corrupted, or the system is down | Customer A can see customer B's orders | None |
| High | A main task can't be done and there's no practical way around it | Month-end invoices can't be sent | None |
| Medium | A task is affected, but there's a reasonable way around it | Export fails above 5,000 rows, two exports work | 5, each with a repair date within 30 days |
| Low | Looks wrong or is awkward, work isn't affected | Label misaligned on one screen | 20, listed |

The caps are examples, so set yours by the size of the release. The structure follows the [testing schedule in UK government contracts](https://assets.publishing.service.gov.uk/media/68357d44e9440506ee953ad7/Call-Off_Schedule_13_-_Implementation_Plan_and_Testing_v1.0_PA.pdf). There, any fault in the top two levels means the certificate must be refused, and lower levels are capped at a number set in the test plan. If only the cap is exceeded, the buyer may issue a conditional certificate tied to a repair plan.

Say who decides the level. In that schedule it's the buyer, acting reasonably. Give each level an example, and send disagreements to two named people for a decision within three working days.

## Work out the testing window instead of guessing it

If the draft contract offers five or ten days, check it with your own arithmetic:

**Window = (days to run every test × 2) + days to fix**

The doubling allows for running everything again after repairs, because a fix can break something that worked. Suppose you have 120 tests at 20 minutes each. That's 40 hours. Two testers who can spare four hours a day need five days. Five times two, plus five for fixing, gives **15 business days**.

For comparison, [an archived Canadian federal clause for software work](https://canadabuys.canada.ca/en/standard-acquisition-clauses-and-conditions-manual-4?saccid=4002) allowed 40 days when the contract set no other period, then ten days for the buyer to describe the faults and ten for the supplier to fix them.

Start the clock only when all of these are true:

- The release is running in the test environment you agreed.
- Test data and test logins are in place.
- The supplier has handed over its own test results, with known faults listed.
- Release notes say what's included and what isn't.

## Agree what happens when you're the late one

Testers go on holiday, and a supplier can't wait forever for its money. So contracts often say that silence or live use counts as acceptance. This is called deemed acceptance, and it can leave you paying for software that nobody tested.

Sales law has a similar idea. Ontario's [Sale of Goods Act](https://www.ontario.ca/laws/statute/90s01) treats a buyer as having accepted goods after keeping them for a reasonable time without rejecting them, although it also gives the buyer a reasonable chance to examine them. Whether custom software counts as "goods" is a question for your lawyer, so don't leave the point silent.

A fairer version has three parts:

1. The supplier sends a written reminder when the window closes.
2. You get five more business days.
3. If you still don't respond, the milestone payment falls due, but your right to have faults fixed under warranty continues.

In return, accept that your delay moves the supplier's dates by the same number of days. And if you have to put a release into use early, say in writing that it isn't acceptance.

## Sample wording to take to your lawyer

This is a starting point and needs legal review before you use it.

> **1. Criteria.** A Release is accepted when it passes the Acceptance Tests in Schedule C with no open Critical or High Defects and no more than five Medium Defects, each with an agreed repair date.
>
> **2. Period.** The Customer will complete testing within 15 Business Days after the Release is Ready for Test, as defined in Schedule C. The period pauses while a Critical Defect prevents testing.
>
> **3. Result.** The Customer will give either a signed Acceptance Certificate or a written list of Defects. The Supplier will correct them at its own cost, and the Customer may repeat any or all tests.
>
> **4. Repeated failure.** If a Release fails three times, the Customer may extend the period, accept it at a reduced price, or end the agreement for that Release and recover the amounts paid for it.
>
> **5. Silence.** If the Customer gives neither document, the Supplier may send a reminder. If there is no response within five Business Days, the milestone payment becomes due. This does not limit the Customer's warranty rights.
>
> **6. Use.** Live use of a Release is not acceptance unless the Customer says so in writing.

Under a time and materials agreement you're buying hours, so clause 4 will need a different remedy. The choice between the two is covered in [fixed price or time and materials](/insights/fixed-price-vs-time-and-materials).

## Link the money to the certificate

Split the price so that each payment follows a signature. For an example contract of $200,000:

| Payment | Share | Amount |
| --- | --- | --- |
| Signing | 10% | $20,000 |
| First release accepted | 25% | $50,000 |
| Second release accepted | 25% | $50,000 |
| Final release accepted | 30% | $60,000 |
| End of 90-day warranty | 10% | $20,000 |

Holding part of each payment is an alternative. In [one US government project](https://techfarhub.cio.gov/learning-center/case-studies/VA-mobile-apps-cloud-migration) the supplier earned 75% of each accepted two-week stage, and the other 25% was kept until the first usable version was accepted.

Don't push too much to the end. A supplier that carries most of the cost will add the risk to its price or stop when cash runs short.

### A one-page sign-off form

The certificate needs only these lines: release name and version, date testing started and ended, tests run and passed, open faults by level with repair dates, decision (accepted, accepted with conditions, rejected), payment released, name, role, signature and date. If you ever need to [change vendors](/insights/software-handover-checklist), it's the record of what was delivered.

If part of the system uses AI, fixed expected results won't be enough, because the same question can get two different answers. Use a scored sample instead, as described in [how to test an AI agent](/insights/how-to-test-an-ai-agent). When you ask for quotes on [custom software](/services/development), send the severity table and testing window with the brief so every bidder prices the same standard.

## Common questions

### What is deemed acceptance?

It's a clause that treats software as accepted without anyone signing, usually because the testing period ended in silence or you started using it. It protects the supplier from an unresponsive customer. Ask for a written reminder and a grace period, and make sure silence only triggers payment, not the loss of your warranty.

### How long should the acceptance period be?

Long enough to run every test twice and allow for repairs in between. For a modest business application that's often 10 to 20 business days per release. A period that starts on delivery, not when the release is ready to test, is shorter than it looks.

### Who should sign off software?

One named person from the business who will live with the result, plus a deputy. They rely on evidence from testers and a security check by IT, but a committee signature blurs responsibility. The project manager shouldn't sign alone, since hitting the date is their main measure.

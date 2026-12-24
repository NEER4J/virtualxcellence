---
title: "How to set RTO and RPO for each system, with a worksheet"
description: Fill in a worksheet with each system's owner, hourly cost of downtime and tolerable outage, then choose the recovery option that is worth paying for.
topic: cloud
published: 2026-12-24
query: how to set rto and rpo
page: /services/cloud-infrastructure
image: clouds-poster
takeaways:
  - RTO is how long a system may be down. RPO is how much recent data you can afford to lose. They are separate decisions.
  - The business sets the tolerable outage, IT prices the options, and finance approves the difference.
  - Subtract catch-up work before writing down an RTO. Twelve tolerable hours with three hours of backlog leaves nine.
  - Move up to a dearer recovery option only when its extra yearly cost is below the loss it prevents.
related:
  - ransomware-recovery-time
  - cloud-migration-rollback-plan
  - canadian-data-residency-ai-models
sources:
  - NIST, SP 800-34 Rev. 1 Contingency Planning Guide | https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf
  - AWS, Define recovery objectives for downtime and data loss | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html
  - AWS, Business impact analysis and risk assessment | https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-of-on-premises-applications-to-aws/business-impact-analysis-and-risk-assessment.html
  - AWS, Disaster recovery options in the cloud | https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - Microsoft, Azure region pairs and nonpaired regions | https://learn.microsoft.com/en-us/azure/reliability/regions-paired
  - Microsoft, List of Azure regions | https://learn.microsoft.com/en-us/azure/reliability/regions-list
  - AWS, The Canada West (Calgary) Region is now available | https://aws.amazon.com/blogs/aws/the-aws-canada-west-calgary-region-is-now-available/
  - AWS, Regions | https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html
---

Set each system's recovery time objective (RTO) by asking its business owner how long an outage they could survive, then subtracting the time needed to clear the backlog. Set its recovery point objective (RPO) by asking how much recent work staff could retype. Turn both into money, and buy the cheapest recovery option that meets the hard limits and saves more than it costs.

## Two questions that sound alike

**RTO** answers "how long can this be down?" An RTO of four hours means the system is working again within four hours of failing.

**RPO** answers "how much recent data can we lose?" An RPO of one hour means that, after recovery, at most the last hour of entries is missing.

They don't move together. A public price list may need to return in minutes, yet lose nothing if yesterday's copy is used. A payroll system can be down for two days in the middle of the month, but losing a week of approved changes would be serious.

A third figure sits behind both: the longest outage the business can bear, which the US standards body NIST calls maximum tolerable downtime. NIST notes that RTO should [normally be shorter than that limit](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf), because time is needed afterwards to process what piled up.

## Let the business set the limit and IT price it

Ask IT to choose recovery targets and you'll get what current backups can do. Ask each department and everything becomes urgent. Split the job.

- **The business owner** states the longest tolerable outage and explains what breaks at that point.
- **IT** states what each recovery option costs and what it has achieved in a test.
- **Finance** decides whether the improvement is worth the money.

Amazon's guidance describes the same split: business people [supply the impact and technical people supply the limits](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html). It adds a check that is easy to miss. A system can't recover faster than the things it depends on. If the ordering system needs the login service, the login service must meet the shorter of the two targets.

## Work out what an hour of downtime costs

Use lost margin, not lost revenue, and count only sales that won't come back later.

**Cost per hour = (idle staff x hourly cost x share of work stopped) + (sales per hour x margin x share lost for good) + penalties and overtime**

Here is an invented example for an ordering system that takes orders around the clock:

- 50 staff x C$45 x 70 percent stopped = C$1,575
- C$10,000 sales x 30 percent margin x 60 percent lost = C$1,800
- Penalties and overtime = C$625

That comes to **C$4,000 an hour**. If your business closes at night, count working hours only. Do the sum again for your busiest week, and if the figures differ widely, note when the RTO applies.

## Fill in the worksheet

One row per system, completed in a meeting with the owner. The rows below are examples.

| System | Business owner | Cost per hour down | Longest tolerable outage | Catch-up time | RTO | Lost data can be retyped? | RPO | Tier |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ordering | Sales operations | C$4,000 | 12 h | 3 h | 9 h | Partly, from emails | 1 h | 2 |
| Login service | IT | Same as what depends on it | 6 h, set by scanning | 0 h | 4 h | No | 1 h | 1 |
| Warehouse scanning | Distribution | C$2,500 | 8 h | 2 h | 6 h | Yes, by recount | 4 h | 2 |
| Payroll | Finance | C$200, more on pay day | 48 h | 8 h | 40 h | Yes, from forms | 24 h | 3 |
| Document archive | Legal | Under C$50 | 5 days | 0 h | 5 days | No | 24 h | 4 |

RTO is the tolerable outage minus catch-up time. The login service is set two hours tighter than that, because scanning needs time to start once sign-in works. Tier numbers are the company's own.

The technical team doesn't get the whole RTO either. Take off the time to notice the fault and decide to recover. If that takes 90 minutes, a nine-hour RTO leaves seven and a half hours to restore and check.

## Group the systems into a few tiers

Separate targets for 80 systems are hard to run and harder to test. Sort them into a few tiers, such as critical, high, medium and low, and give each tier one target.

There's no official table to copy. One AWS paper gives a set of [typical values](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-of-on-premises-applications-to-aws/business-impact-analysis-and-risk-assessment.html). It is several years old, so use it as a sanity check and not as a standard.

| Tier in the AWS paper | RTO | RPO |
| --- | --- | --- |
| Tier 1 | 15 minutes | Near zero |
| Tier 2 | 4 hours | 2 hours |
| Tier 3 | 8 to 24 hours | 4 hours |

If most of your systems land in the top tier, the interviews went wrong. Ask each owner which one they'd restore first if only one could be restored today.

## Choose the option that pays for itself

AWS describes [four recovery approaches](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html), and each costs more than the one before.

- **Backup and restore.** Rebuild from copies after the failure.
- **Pilot light.** Data is copied continuously to a second site, where the application servers stay off. It can't serve anyone until they're started.
- **Warm standby.** A smaller working copy runs all the time and can take some load immediately.
- **Active in two places.** Both sites serve users at once.

Two rules pick between them. First, drop any option that breaks a hard limit, such as a legal duty, a safety need or a contract you'd lose. Second, among those left, step up only while the extra yearly cost is less than the loss it prevents.

**Expected yearly loss = chance of a major outage per year x (hours down x cost per hour + hours of lost data x cost to recreate each hour)**

Take the ordering system at C$4,000 an hour, with C$1,500 to recreate each hour of data. Its owner asked for nine hours, but restoring from backup takes 24. If the owner's limit were a contract term, the first rule would settle it. Here it's a preference, so price the gap. Suppose a major outage happens once in five years, a chance of 0.2. All option costs are invented.

| Option | Extra cost per year | Hours down / data lost | Expected yearly loss | Total |
| --- | --- | --- | --- | --- |
| Backup and restore | C$6,000 | 24 h / 12 h | C$22,800 | C$28,800 |
| Pilot light | C$24,000 | 4 h / 15 min | C$3,275 | **C$27,275** |
| Warm standby | C$70,000 | 1 h / 15 min | C$875 | C$70,875 |

Pilot light wins, but only just. Warm standby costs C$46,000 more a year and prevents C$2,400 of loss, so it isn't justified on money.

Nobody really knows the chance of a major outage, so turn the question round. Pilot light costs C$18,000 more than backups and saves C$97,625 in each event. It pays for itself if a major outage happens more often than about once in 5.4 years. That is a question directors can answer from experience.

One warning: averages hide disasters. If 24 hours down would finish the company, the first rule already removed that option, whatever the sum says.

## Choosing recovery regions in Canada

If your data should stay in Canada, Azure and AWS each offer two regions here, with a difference that matters.

- **Azure** pairs Canada Central with Canada East. Pairing [doesn't give you automatic failover](https://learn.microsoft.com/en-us/azure/reliability/regions-paired), and Microsoft says not to make a failover run by Microsoft your main recovery plan. Canada Central has three separate zones and [Canada East has none](https://learn.microsoft.com/en-us/azure/reliability/regions-list).
- **AWS** has a Montreal-area region and one in [Calgary](https://aws.amazon.com/blogs/aws/the-aws-canada-west-calgary-region-is-now-available/), each with three zones. Calgary [must be switched on in your account](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), so do it before you need it.

Check that every service you use exists in the second region. The questions in [Canadian data residency for AI models](/insights/canadian-data-residency-ai-models) apply to backups as well.

## Test, then correct the number

An untested RTO is a hope. Restore one system each quarter, time it from the first alert to the owner's sign-off, and write the measured time beside the target. If the test takes 14 hours against a target of nine, either spend money or change the target.

Plan for ransomware separately. It can hit backups too, and you may have to investigate before you restore, so your normal RTO won't apply. See [how long ransomware recovery takes](/insights/ransomware-recovery-time).

Backup, recovery and testing are part of our [cloud infrastructure service](/services/cloud-infrastructure).

## Common questions

### Can RTO and RPO both be zero?

Rarely. AWS describes zero downtime and zero data loss as [often unachievable and always expensive](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html). Even two live sites can copy a mistake or a corrupted record to each other within seconds. You still need backups from earlier points in time, and restoring those takes a while.

### How often should the targets be reviewed?

Once a year, and whenever something changes the cost of an outage: a new contract with penalties, a new product, an acquisition or a system replacement. Review them after every real incident too. The cost per hour you guessed can then be replaced with one you measured.

### Does our software supplier's uptime promise cover this?

Usually not. An uptime promise says how often the service should be available and what credit you get if it isn't. It rarely says how fast your data comes back or how much could be missing. Ask for the supplier's own RTO and RPO in writing, plus the date of the last recovery test.

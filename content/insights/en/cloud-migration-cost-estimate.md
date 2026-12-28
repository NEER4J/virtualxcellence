---
title: "Cloud migration cost: a worked budget for 50 servers"
description: Budget a 50-server cloud migration line by line, with hours per server, parallel running, licences and contingency you can swap for your own figures.
topic: cloud
published: 2026-12-24
query: cloud migration cost estimate
page: /services/cloud-infrastructure
image: dawn
takeaways:
  - In this worked example, moving 50 servers costs about C$690,000, with a range from C$397,000 to C$1.37 million before discovery narrows it.
  - Before contingency, labour is over half the budget and paying for two environments at once is about a third.
  - Copying data into the cloud is normally free, so it's rarely the cost to worry about.
  - Hosting savings alone seldom justify a move of this size. Count avoided hardware, lease exit and lower outage risk too.
related:
  - how-to-reduce-cloud-costs
  - cloud-migration-rollback-plan
  - windows-server-2016-end-of-support
sources:
  - AWS, Creating a directional business case | https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html
  - AWS, Wave planning | https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/wave-planning.html
  - AWS, Migration consideration (contingency) | https://docs.aws.amazon.com/prescriptive-guidance/latest/estimates-for-open-shift-to-aws-eks/migration-consideration.html
  - McKinsey, Cloud-migration opportunity | https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/cloud-migration-opportunity-business-value-grows-but-missteps-abound
  - Microsoft, Bandwidth pricing | https://azure.microsoft.com/en-us/pricing/details/bandwidth/
  - Microsoft, Azure Hybrid Benefit for Windows Server | https://learn.microsoft.com/en-us/windows-server/get-started/azure-hybrid-benefit
  - AWS, Free data transfer out when moving out of AWS | https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/
  - AWS, Amazon EC2 FAQs | https://aws.amazon.com/ec2/faqs/
  - AWS, Amazon S3 FAQs | https://aws.amazon.com/s3/faqs/
---

A plain move of 50 mixed servers comes to roughly C$690,000 in one-time cost in the worked budget below, or about C$14,000 a server. The same method gives C$397,000 if everything goes well and C$1.37 million if it doesn't. These are illustrations, not quotes. The hours per server come from published AWS guidance, and every other input is an assumption you can replace.

## The assumptions behind the example

The company has 50 servers: 30 simple, 15 medium and 5 complex. It pays C$40,000 a month for its current environment and expects to pay C$38,000 a month in the cloud. Servers move largely as they are.

For the hours, AWS publishes [effort ranges per server](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html). They cover copying the workload, basic testing, failover testing and hardware removal.

| Server type | Move | Failover and recovery test | Typical example |
| --- | --- | --- | --- |
| Simple | 10 to 14 h | 3 to 5 h | Web server, small internal tool |
| Medium | 16 to 24 h | 4 to 6 h | Application with its own database |
| Complex | 26 to 38 h | 8 to 12 h | Clustered database, many connections |

Three warnings come with that table. The guide is several years old. Its hours are per application per server, and the example assumes one application on each. The guide also assumes a trained, experienced team working on a medium to large estate, which a company moving 50 servers for the first time doesn't have. For that reason the high case multiplies the upper figures by one and a half.

## The budget, line by line

All amounts are in Canadian dollars. Labour is priced at C$130, C$150 and C$175 an hour in the three cases.

| Line | Low | Middle | High |
| --- | --- | --- | --- |
| Discovery and dependency mapping (120 / 200 / 320 h) | 15,600 | 30,000 | 56,000 |
| Secure foundation: accounts, network, sign-in, logging, backup (200 / 320 / 500 h) | 26,000 | 48,000 | 87,500 |
| Moving servers (860 / 1,065 / 1,905 h) | 111,800 | 159,750 | 333,375 |
| Business testing and cutover weekends (200 / 300 / 500 h) | 26,000 | 45,000 | 87,500 |
| Project management (200 / 300 / 480 h) | 26,000 | 45,000 | 84,000 |
| Parallel running | 116,000 | 194,000 | 331,000 |
| Temporary network links and copy storage | 3,000 | 6,000 | 15,000 |
| Licences and tools | 10,000 | 25,000 | 60,000 |
| Training | 6,000 | 12,000 | 24,000 |
| Decommissioning and secure disposal | 5,000 | 10,000 | 20,000 |
| **Subtotal** | **345,400** | **574,750** | **1,098,375** |
| Contingency (15 / 20 / 25 percent) | 51,810 | 114,950 | 274,594 |
| **Total, one-time** | **397,210** | **689,700** | **1,372,969** |
| Per server | 7,944 | 13,794 | 27,459 |

Moving the servers is under a quarter of the middle total. A quote that covers only that line leaves out most of what you'll spend.

## Parallel running deserves its own formula

You'll pay for both environments while the work is under way. Multiplying one month's bill by the project length overstates it, since cloud spending grows as servers move. This version is closer:

**Parallel running = (monthly cloud cost x migration months ÷ 2) + (monthly cost of the old site x months it stays after the last move)**

In the middle case that is C$38,000 x 6 ÷ 2 = C$114,000, plus C$40,000 x 2 = C$80,000. The total is C$194,000. The low case allows four months of moves and one month after them. The high case allows nine and four.

The second half is the part to manage. Each month the old site lingers costs C$40,000. A month added to the migration adds C$19,000 to this line, about half as much. Look up the notice period on your data centre contract before setting the start date.

Windows licences can set a limit as well. Under Azure Hybrid Benefit, a Windows Server Standard licence may be used in both places [once, for up to 180 days](https://learn.microsoft.com/en-us/windows-server/get-started/azure-hybrid-benefit), while the same work is being moved. Datacenter edition has looser terms. Check yours if the overlap could run past six months.

## Data transfer is usually a small number

Bringing data into the cloud over the internet is generally free. Microsoft's [bandwidth page](https://azure.microsoft.com/en-us/pricing/details/bandwidth/) charges for data going out: as of December 2026, the first 100 GB a month is free and the next 10 TB from North America is US$0.087 per GB over Microsoft's own network. Sending out 2 TB in a month would cost about US$165.

The charge matters more if you leave, so check the exit terms before you enter. Both AWS and Microsoft offer credits to departing customers. AWS [requires approval first](https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/) and wants the request [at least two months before the switch](https://aws.amazon.com/ec2/faqs/). Its pages give different time limits for finishing, [60 days](https://aws.amazon.com/s3/faqs/) in one and 180 days for customers outside the EU in another, so get yours confirmed in writing.

## How long 50 servers take

AWS suggests keeping each group of moves [between 6 and 10 weeks](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/wave-planning.html). For 50 servers, a sensible shape is a pilot of three to five simple servers and then three groups that overlap a little. The middle case allows two months for discovery and foundation work, then six months of moves. Overlapping more shortens the calendar but needs more people on the same weekends. Each group should have its own [rollback plan](/insights/cloud-migration-rollback-plan).

Allow for slippage. In a McKinsey survey of nearly 450 technology leaders, published in 2021, the average company spent [14 percent more on migration than planned](https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/cloud-migration-opportunity-business-value-grows-but-missteps-abound) each year, and 38 percent saw delays of more than a quarter. AWS suggests a [reserve of 15 to 25 percent](https://docs.aws.amazon.com/prescriptive-guidance/latest/estimates-for-open-shift-to-aws-eks/migration-consideration.html) of effort in its guide to one kind of migration. The example borrows that range and applies it to the whole budget.

## Hosting savings alone won't pay for it

Look again at the example. The cloud saves C$2,000 a month, or C$24,000 a year. Against C$690,000, that would take almost 29 years to pay back.

This isn't unusual at 50 servers. AWS's own guide says portfolios normally show a positive case on infrastructure savings alone at [more than 400 servers over three years, or 250 over five](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html). Below about 50 servers, it suggests valuing other benefits as well, such as resilience. Put a value on these before you decide:

- Hardware you would otherwise replace in the next two years
- A lease, data centre contract or support deal you can end
- Outages avoided, using your own history and [cost per hour of downtime](/insights/how-to-set-rto-and-rpo)
- Paid extended support for old operating systems, such as [Windows Server 2016](/insights/windows-server-2016-end-of-support)
- Servers you can retire instead of moving

The last one is worth the most effort. Every server retired in discovery removes work from almost every line below it. Do that before you negotiate rates.

If the total still doesn't justify the move, don't make it all. Shift the systems with a real reason, and leave the rest until their hardware is due.

## Narrow the range before asking for the full budget

The high case is more than three times the low one because nobody has looked yet. Ask for the discovery money first, C$30,000 in the middle case, and come back with firm figures. By then you should have:

1. A list of every server with an owner and a decision: move, retire, replace or leave
2. A map of which systems talk to each other
3. A pilot server moved, with its hours recorded
4. Usage data that covers at least one month-end, so cloud sizes match need and not the old hardware
5. End dates for leases, licences and support

Replace the example's hours with those from your pilot. For the running bill after the move, see [how to cut a cloud bill in 30 days](/insights/how-to-reduce-cloud-costs).

Discovery and migration planning are part of our [cloud infrastructure service](/services/cloud-infrastructure).

## Common questions

### What does it cost to migrate one server?

In this example, between C$8,000 and C$27,000 with every shared cost included. The hands-on work alone is far less: a simple server takes 13 to 19 hours by AWS's figures, which is about C$2,000 to C$2,900 at C$150 an hour. When comparing quotes, ask which of the two figures you're looking at.

### Which costs are one-time and which continue?

Discovery, foundation, moving, testing, parallel running and disposal are one-time. Hosting, backup, monitoring, security tools, support contracts and staff time continue. Training is partly both. Keep the two groups on separate pages of the business case, since the first is a project budget and the second changes the yearly operating budget.

### Is it cheaper to rebuild applications during the move?

Rarely for the move itself. Rebuilding adds design, development and testing to the same deadline. It can pay off later where a system is costly to run or change. Move stable systems as they are, and give the few that need rebuilding their own case and budget.

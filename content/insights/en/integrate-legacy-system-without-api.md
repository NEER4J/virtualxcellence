---
title: How to connect a legacy system that has no API
description: Five ways to integrate a legacy system without an API, in the order to try them, with effort, weak points and a rule for when to replace it.
topic: integration
published: 2026-12-24
query: integrate legacy system without API
page: /services/integration-and-professional-services
image: code-poster
takeaways:
  - Try the vendor's export first, then a read-only database copy, a scheduled file, a wrapper service, and screen automation last.
  - Reading data out is the easy half. Writing back is where records get damaged, so never write straight into the database.
  - Give every record a permanent ID, so a file that arrives twice does no harm.
  - Bridge the first connection, wrap the second and price a replacement at the third.
related:
  - rewrite-vs-modernize-legacy-application
  - ipaas-vs-custom-integration-cost
  - connect-legacy-machines-data-collection
  - replace-microsoft-access-database
sources:
  - Microsoft, legacy data integration reference architecture | https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/app-legacy-data-integration
  - Microsoft, Power Automate pricing | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing
  - Microsoft, offload work to a secondary replica | https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/active-secondaries-readable-secondary-replicas-always-on-availability-groups?view=sql-server-ver17
  - Microsoft, about change tracking in SQL Server | https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-tracking-sql-server?view=sql-server-ver17
  - Microsoft, Idempotent Consumer pattern | https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
  - Microsoft, Strangler Fig pattern | https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig
  - SAP, guidelines for modifying SAP Business One data | https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/guidelines-for-modifying-sap-business-one-data/ba-p/13205731
  - SAP, Software Use Rights, January 2025 | https://assets.cdn.sap.com/agreements/product-use-and-support-terms/sur/sap-software-use-rights-english-v1-2025.pdf
  - Apache Camel, FTP component | https://camel.apache.org/ftp.html
---

Work through five options in this order: the vendor's own export, a read-only copy of the database, a scheduled file, a small wrapper service, and screen automation last. Each one is worth trying only when the one before it falls short. As a rule of thumb, if you need a third connection to the same old system, price its replacement first.

## Three questions that cut the list down

1. **Which direction?** Reading data out is far safer than writing data in. Many projects need only the first.
2. **How fresh?** If yesterday's data will do, a nightly copy or file is enough, and it's the cheapest thing to run.
3. **How much?** Fifty records a day can go through almost anything. Fifty thousand can't go through a screen.

## The five options compared

Effort figures are planning estimates for one connection by an experienced team, not quotes.

| Option | Effort | Fragility | What usually breaks it | Stop when |
| --- | --- | --- | --- | --- |
| 1. Vendor export or add-on | 1 to 2 weeks | Low | A vendor upgrade | The fields you need aren't in it |
| 2. Read-only database copy | 2 to 4 weeks | Medium | An upgrade that changes the tables | Your contract forbids it, or nobody can explain the tables |
| 3. Scheduled file | 1 to 3 weeks | Medium | A changed column, a full disk, a person editing the file | You need answers within minutes |
| 4. Wrapper service | 6 to 12 weeks | Low to medium | Losing the person who understands it | There's no safe way to write underneath |
| 5. Screen automation | 2 to 6 weeks, then regular repairs | High | Any new screen, pop-up or expired password | It fails more than twice a month |

## 1. Ask the vendor properly

"Do you have an API?" gets a no. Send this instead:

> We need to exchange [customers, orders, stock] with another system. Please tell us:
> 1. Which import, export, scheduled report or command-line tools exist in our version, including paid modules?
> 2. Do our support terms allow another program to read the database directly?
> 3. Is our database licence limited to your application?
> 4. Can you send a description of the tables?
> 5. What will change in your next two releases?

Question 3 surprises people. Business software is often sold with a restricted database licence. SAP's January 2025 terms, for example, say that reaching the information in a bundled database [may require a full licence for that database](https://assets.cdn.sap.com/agreements/product-use-and-support-terms/sur/sap-software-use-rights-english-v1-2025.pdf).

## 2. Read a copy of the database, not the original

A heavy query on the live system can slow down the people using it. There are two safer ways:

- **Restore last night's backup on another server and read that.** It's simple, it works for most databases, and it proves every day that your backup restores.
- **Read from a live secondary copy.** Check first that your edition and licence allow a readable one. On SQL Server, the lag is [often only a few seconds](https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/active-secondaries-readable-secondary-replicas-always-on-availability-groups?view=sql-server-ver17).

Use an account that can only read. Put views on top, so "CUSTMAST.CM_FLG3" becomes "credit hold" in one place. To pick up only what changed, look for a reliable modified date, or use a built-in feature such as SQL Server's [change tracking](https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-tracking-sql-server?view=sql-server-ver17), which records which rows changed. Turning that on alters the live database, so clear it with the vendor first.

## 3. Exchange files with four rules

A file dropped in a folder every hour is an old method and a good one. Most failures come from skipping these rules:

- **Write under a temporary name and rename when finished**, so the other side [never picks up half a file](https://camel.apache.org/ftp.html).
- **Put the row count in the last line.** If the count is wrong, reject the whole file.
- **Give each file a number.** A gap means one went missing.
- **Send deletions.** A record that vanishes from the file looks the same as a record that didn't change.

## 4. Put a wrapper in front

A wrapper is a small service that speaks a modern API to the outside and whatever the old system understands on the inside: an import folder, a stored procedure, a command-line tool. Architects call it an anti-corruption layer. New systems never learn how the old one works, so you can later [replace it a piece at a time](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) without touching them. The price is a little delay and one more service to look after. Keep business rules out of it.

An example cost, at C$130 an hour:

| Work | Hours |
| --- | --- |
| Security, logging, alerts and hosting setup | 80 |
| Four read operations at 16 hours each | 64 |
| One write operation (create order) | 60 |
| Testing with real data | 40 |
| Documentation and handover | 16 |
| **Total: 260 hours** | **C$33,800** |

One write costs about as much as four reads, so question every write on the list.

## 5. Automate the screen as a last resort

Here a software robot signs in and clicks as a person would. Microsoft's own reference design has a bot that [logs in, moves through menus and extracts reports](https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/app-legacy-data-integration). Licences are modest: as of December 2026, Power Automate lists [US$150 a month for an unattended bot](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing), or US$215 with a hosted machine.

The real cost is repair. When an application is upgraded, the bot [may no longer find the buttons](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/ui-automation-action-fails-errors) and someone has to teach it again. It makes sense for systems that no longer change, for low volumes, or to cover six months until a better link is ready. Give the robot its own limited account, count records at both ends every day, and don't let it approve anything. If you're weighing it against newer tools, see [AI agent, RPA or workflow](/insights/ai-agent-vs-rpa-vs-workflow).

## Three risks people miss

**Writing directly to the database.** It looks like a shortcut. But the old program does more than save a row. It assigns numbers, checks limits, updates totals and records who did it. Skip that and the damage may surface at month end. Some vendors forbid it outright: SAP's guidance for Business One says direct updates to system tables are [not allowed](https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/guidelines-for-modifying-sap-business-one-data/ba-p/13205731).

**Losing support.** Get the vendor's answer to question 2 in writing before you build.

**The same file arriving twice.** Say a file of 120 orders stops after 70 because the network drops, and the sender tries again. Without protection you now have 190 orders, 70 of them duplicates.

| Order in the file | First attempt | Second attempt, no key | Second attempt, with key |
| --- | --- | --- | --- |
| LEG-10441 | Created | Created again | Already there, skipped |
| LEG-10442 | Not reached | Created | Created |

The fix is a permanent key made from the source system and its record number, plus [a uniqueness rule in the receiving database](https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer). Developers call this idempotent: doing it twice has the same effect as doing it once. Test it by sending yesterday's file again on purpose.

## When replacing the system is cheaper

Compare three years of each path. This example uses invented figures in Canadian dollars.

| Three-year cost | Keep and connect | Replace |
| --- | --- | --- |
| Connection | 33,800 | 8,000 (standard connector) |
| Upkeep of the connection | 23,400 | In the subscription |
| Old system's support | 54,000 | 18,000 (one year of overlap) |
| New product subscription | 0 | 72,000 |
| Setup and data migration | 0 | 70,000 |
| **Total** | **111,200** | **168,000** |

The upkeep line is 60 hours a year at C$130. Keeping the old system wins, for now. Add a second connection that costs C$25,000 more than it would on the new product, plus a forced server upgrade at C$30,000, and the gap almost disappears: C$166,200 against C$168,000. That's the reasoning behind our rule of thumb: **bridge the first connection, wrap the second, and price a replacement at the third.** Go straight to replacement if the vendor has closed or the system no longer gets security fixes. Our guide on whether to [rewrite or modernize](/insights/rewrite-vs-modernize-legacy-application) covers that decision.

If you'd like help choosing, our [integration service](/services/integration-and-professional-services) starts with the vendor questions above.

## Common questions

### Can we read data straight from a legacy database?

Technically, almost always. Check three things first: whether your support terms allow it, whether the database licence covers other programs, and whether you can read a copy instead of the live system. Then use a read-only account, and expect to check your queries after each vendor upgrade.

### Is RPA a good way to integrate a legacy system?

It's good as a stopgap and for screens that never change. It's a poor base for anything that runs all day or posts money. Budget for repairs from the first month, and set a date to review whether a file or wrapper could replace it.

### What if the vendor has gone out of business?

You can usually still read the data, so start by copying it somewhere safe and documenting the tables. Avoid building anything that writes back. Without a vendor, nobody can fix the system if a connection damages it, which makes replacement the better use of the money.

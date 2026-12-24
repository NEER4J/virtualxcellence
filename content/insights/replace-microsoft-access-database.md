---
title: "Replace a Microsoft Access database: options and cost"
description: Compare four ways to replace a Microsoft Access database, audit yours in an hour, estimate the cost of a web application and switch over safely.
topic: software
published: 2026-12-24
query: replace microsoft access database with web application
page: /services/development
image: developer
takeaways:
  - Access itself isn't being retired. What pushes most companies to move is remote staff, file corruption or one person who holds all the knowledge.
  - Moving only the data to SQL Server is quick and cheap, but your forms, reports and code stay in Access.
  - Count tables, forms, reports and lines of code before you ask for a quote. The counts give you a usable estimate.
  - Cut unused forms and reports before you price anything.
related:
  - rewrite-vs-modernize-legacy-application
  - custom-software-cost-canada
  - integrate-legacy-system-without-api
  - software-maintenance-cost
sources:
  - Microsoft, Access specifications | https://support.microsoft.com/en-us/access/access-specifications
  - Microsoft, Migrate an Access database to SQL Server | https://support.microsoft.com/en-us/access/migrate-an-access-database-to-sql-server
  - Microsoft, Deploy an Access application | https://support.microsoft.com/en-us/access/deploy-an-access-application
  - Microsoft, Link Access applications to SQL Server | https://learn.microsoft.com/en-us/sql/ssma/access/linking-access-applications-to-sql-server-azure-sql-db-accesstosql?view=sql-server-ver17
  - Microsoft, What's new in SQL Server 2025 | https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025?view=sql-server-ver17
  - Microsoft, products ending support in 2026 | https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026
  - Microsoft, Access 2024 lifecycle | https://learn.microsoft.com/en-us/lifecycle/products/access-2024
  - Microsoft, Power Apps pricing | https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing
  - Microsoft, data types for Access migration to Dataverse | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/migrate-access-datatypes
---

You have four ways to replace a Microsoft Access database: move only the data to SQL Server, rebuild in a low-code tool, buy a packaged product, or build a web application. Office-only teams can often stop at the first. Remote users and heavy business rules point to the others. By the estimate below, a 20-form database takes roughly 770 hours to rebuild as a web application.

## Is Access finished? No, but your copy might be

Microsoft still sells and supports Access. The 2024 version is [supported until October 2029](https://learn.microsoft.com/en-us/lifecycle/products/access-2024), and Access is part of many Microsoft 365 plans. Older copies are the problem. Support for Access 2021 [ended on 13 October 2026](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026), and the 2016 and 2019 versions [stopped a year earlier](https://techcommunity.microsoft.com/blog/microsoft_365blog/office-20162019-have-reached-end-of-support-%E2%80%93-heres-what-to-do-now/4461268). They still open, but get no security fixes.

So the version alone is a reason to upgrade Office, not to rebuild. Better reasons to replace the database are:

- People work from home or another site. Microsoft warns that an Access file shared over a wide area network can be [slow and can become corrupted](https://support.microsoft.com/en-us/access/deploy-an-access-application).
- The file is heading for the [2 GB limit](https://support.microsoft.com/en-us/access/access-specifications).
- One person understands it, and that person is leaving.
- You need to know who changed what, and when.

## Audit it in one hour

Do this before you talk to any supplier. The Database Documenter, on the Database Tools tab, [lists every object](https://support.microsoft.com/en-us/access/document-and-print-your-database-design) for you.

| Minutes | Record | Warning sign |
| --- | --- | --- |
| 0 to 10 | File size, version, where it's stored, date of the last tested restore | Over 1 GB, or no restore ever tested |
| 10 to 25 | Number of tables, queries, forms, reports, macros and code modules | Names ending in "_old", "_new2" or "_test" |
| 25 to 35 | Linked spreadsheets, text files and other databases | Links to someone's own drive |
| 35 to 45 | Who opens it, how often and from where | Everyone shares one copy of the file |
| 45 to 55 | Lines of code, passwords inside the code, jobs that run on a timer | Code nobody has opened in years |
| 55 to 60 | What stops if it's down for a day | Invoicing, payroll or safety records |

Then go through the forms and reports with the people who use them, and mark each one keep, merge or drop. Expect to drop some. Every one you drop saves money below.

## Four paths side by side

| | 1. Data to SQL Server, keep Access forms | 2. Low-code rebuild | 3. Packaged product | 4. Custom web application |
| --- | --- | --- | --- | --- |
| Best for | An office team that likes the current screens | Small and mid-sized teams, simple screens | A common process such as stock, bookings or job tracking | Rules that make your business different |
| Remote access | Poor without remote desktop | Browser and phone | Browser, usually phone | Browser and phone |
| Rules hidden in code | Stay as they are | Rewritten | Replaced by the product's rules | Rewritten and tested |
| Reports | Stay in Access | Rebuilt, simple ones best | Standard set, plus export | Rebuilt as you want them |
| Licence cost | SQL Server Express is free, up to [50 GB per database](https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025?view=sql-server-ver17) in the 2025 edition | Per user. Power Apps Premium lists at [US$20 a user a month](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing) as of December 2026, paid yearly | Per user, varies widely | None per user. You pay for hosting and upkeep |
| Main drawback | You still depend on Access and its one expert | Hard limits when screens get complex | You change your process to fit | Highest first cost |

Consider them in this order: **3, 1, 2, 4**. As a rule of thumb, if a product covers 80% of what you do and the rest can change, buy it. If the only trouble is size or stability in one office, move the data. Build when the rules in the code are the reason customers choose you.

### What moving the data does and doesn't do

Microsoft's free migration assistant copies tables and simple select queries to SQL Server. Forms, reports, macros and code [aren't converted](https://support.microsoft.com/en-us/access/migrate-an-access-database-to-sql-server). They stay in Access and reach the data through [linked tables](https://learn.microsoft.com/en-us/sql/ssma/access/linking-access-applications-to-sql-server-azure-sql-db-accesstosql?view=sql-server-ver17). Plan separate work for columns that hold attachments, and test any query that mixes local and linked tables, because those can become slow.

It's also a sensible first step towards path 2 or 4. The data is safe on a proper server, and screens can be replaced one at a time. If you choose Microsoft's low-code route instead, check the [field types its import can't move](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/migrate-access-datatypes), including OLE objects and calculated fields.

## Estimate the rebuild from your counts

This formula is our rough planning guide for a custom web application, not an industry standard or a quote. Allow at least 30% either way and ask your supplier for their own hours per item.

**Hours = (60 + 2 × tables + 8 × simple forms + 24 × complex forms + 8 × reports + 4 × every 100 lines of code + 20 × links to other systems) × 1.35**

The 60 covers sign-in, permissions, hosting and backups. The 1.35 covers testing, data migration and running both systems together. A form is complex if it edits more than one table or has rules behind its buttons.

Take an example database with 15 users:

| Item | Count | Hours |
| --- | --- | --- |
| Base | | 60 |
| Tables | 24 | 48 |
| Simple forms | 14 | 112 |
| Complex forms | 6 | 144 |
| Reports | 12 | 96 |
| Code | 1,800 lines | 72 |
| Links | 2 | 40 |
| Subtotal | | 572 |
| **With the 1.35 factor** | | **772** |

At C$130 an hour, that's about **C$100,000**. Dropping six simple forms and five reports takes 119 hours off, or about C$15,400.

As a similar rough guide, path 1 for the same database might take 100 to 200 hours, mostly fixing slow queries, and path 2 a quarter to a third fewer hours than path 4. Add licences to path 2: 15 users at US$20 is US$3,600 a year. For wider price ranges, see [custom software cost by scope](/insights/custom-software-cost-canada), and set aside a yearly sum for [maintenance](/insights/software-maintenance-cost) on path 4.

## Switch over with a parallel run

Running old and new together catches rules nobody wrote down. It's also double work, so keep it short and include one month end.

| Week | What happens | Move on when |
| --- | --- | --- |
| Before | Import the data twice as a rehearsal. Compare row counts and money totals | Both rehearsals match Access exactly |
| 1 | Two or three users copy their day's work into the new system. Access is still the official record | No blocking faults |
| 2 and 3 | Everyone enters work in both. Run the five most used reports from each and compare | Every difference is explained in writing |
| 4 | After a final import, the new system becomes the official record. Access is read-only | A full week without going back |
| 3 months later | Archive the Access file and its code | Finance agrees |

One rule prevents most trouble: at any moment, exactly one system is the official record, and everybody knows which.

Keep the old file for as long as you must keep the records in it. If other programs read from the Access file, list them in the audit, because they'll need [another way to get the data](/insights/integrate-legacy-system-without-api).

## When to leave it alone

A small database used by three people in one office, on a supported version, with a tested backup, doesn't need replacing. Split it into a data file and a copy of the forms for each user, write down how it works and look again next year.

If the audit points to a rebuild, our [development team](/services/development) can check your counts and price it with you.

## Common questions

### How many users can Access handle?

Microsoft's stated maximum is [255 at the same time](https://support.microsoft.com/en-us/access/access-specifications). In practice the comfortable number is far lower and depends on how many people edit at once. If users see locking messages or the file needs regular repairs, you've passed it, whatever the count.

### Should we keep the Access front end or rebuild it?

Keep it if everyone works in one office, likes the screens and someone can still maintain the code. Rebuild if people need a browser or phone, if you need proper permissions and a change history, or if the only person who understands the code is leaving.

### How long does it take to replace an Access database?

Moving the data alone usually takes a few weeks. For the 772-hour example, two people giving 30 hours a week each need about 13 weeks, plus the four-week parallel run, so plan for four months. A small packaged product can be quicker, if you accept its way of working.

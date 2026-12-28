---
title: "Connecting Zoho CRM to SAP: options, limits and costs"
description: Choose between a connector, a platform and a custom build for Zoho CRM and SAP, with an API credit calculation and four questions for vendors.
topic: integration
published: 2026-12-24
query: Zoho CRM SAP integration
page: /services/integration-and-professional-services
image: bridge-wide
takeaways:
  - Your SAP product decides the route. Business One, ECC, S/4HANA and Business ByDesign connect in different ways.
  - Zoho's API allowance is generous if records travel in batches, and runs out quickly if they travel one at a time.
  - Ask a connector vendor to move one of your own custom fields during the trial. That test settles more than a feature list.
  - Check SAP licensing before you let another system create orders.
related:
  - erp-or-crm-customer-data
  - ipaas-vs-custom-integration-cost
  - integrate-legacy-system-without-api
sources:
  - Zoho, CRM API limits, version 8 | https://www.zoho.com/crm/developer/docs/api/v8/api-limits.html
  - SAP, Working with SAP Business One Service Layer | https://help.sap.com/doc/fc2f5477516c404c8bf9ad1315a17238/10.0/en-US/Working_with_SAP_Business_One_Service_Layer.pdf
  - SAP, Business One Service Layer webhooks | https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/0a53110984224534a8e64f2df8d77f91.html
  - SAP, business partner master data replication in S/4HANA | https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/d761beaeedd949c18213f449f4617250/9fca825858239244e10000000a4450e5.html
  - SAP, API Policy | https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf
  - SAP, ERP pricing for the digital age | https://news.sap.com/wp-content/blogs.dir/1/files/Pricing_for_Digital_Age_Overview-3.pdf
  - SAP, maintenance timelines for SAP ERP 6.0 | https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/maintenance-timelines-for-sap-erp-6-0-quot-ecc-quot/ba-p/13524564
  - Zoho Marketplace, SAP B1 SYNC listing | https://marketplace.zoho.com/app/crm/commercientsapb1-for-zoho-crm
---

There are four ways to connect Zoho CRM to SAP: a ready-made connector, Zoho Flow, a general integration platform or a custom service. Which one fits depends first on which SAP you run, then on how many of your fields are non-standard. A connector suits Business One with standard fields. Heavily customized systems usually need a platform or a custom build.

## Start with which SAP you have

Ask your SAP administrator for the exact product name and version. "We run SAP" could mean any of five systems, and each lets outsiders in by a different route.

| Your SAP | How another system connects | What to check first |
| --- | --- | --- |
| Business One | [Service Layer](https://help.sap.com/doc/fc2f5477516c404c8bf9ad1315a17238/10.0/en-US/Working_with_SAP_Business_One_Service_Layer.pdf), a web interface that can read and write customers and orders | Version. [Webhooks](https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/0a53110984224534a8e64f2df8d77f91.html), which announce a change as it happens, start at 10.0 FP 2602 |
| ECC 6.0 | Older SAP methods (IDoc, BAPI), usually through middleware | Lifespan. Mainstream maintenance for enhancement packages 6 to 8 [ends on 31 December 2027](https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/maintenance-timelines-for-sap-erp-6-0-quot-ecc-quot/ba-p/13524564) |
| S/4HANA, on-premise or private cloud | [OData, IDoc or SOAP](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/d761beaeedd949c18213f449f4617250/9fca825858239244e10000000a4450e5.html) for business partner data | Network access from outside, and any custom fields |
| S/4HANA Cloud, public edition | Published APIs, switched on through [communication arrangements](https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/data-exchange-in-s-4hana-cloud-using-communication-scenarios/ba-p/13323892) | Whether a published API covers each record you need |
| Business ByDesign | [OData services you set up](https://help.sap.com/docs/SAP_BUSINESS_BYDESIGN/7c182c462ec043cba338a30b952068c7/2bccd772722d1014b742a3a0c4b116d0.html), or SOAP web services | Who will set up and own those services |

If you're on ECC, keep the mapping in a layer between the two systems instead of inside SAP. Then a later move to S/4HANA changes one side only.

## Compare the four routes

| Route | What you pay | Main limit | Who maintains it |
| --- | --- | --- | --- |
| Ready-made connector | Subscription plus setup | Fields and steps the vendor didn't foresee | Vendor, within its scope |
| Zoho Flow | Plan with a monthly task allowance | Long or complex logic. Custom functions [stop at 30 seconds](https://www.zoho.com/flow/help/faq.html) | Your team |
| General integration platform | Subscription, often by volume, plus build | Needs someone trained on the platform | Your team or a partner |
| Custom service | Build, hosting and upkeep | Every change needs a developer | Whoever holds the code |

Public prices are scarce. As of December 2026, one Business One connector advertises [US$99 a month, billed annually](https://www.appseconnect.com/sap-business-one-zoho-crm-integration), as a starting price that depends on records, volume and setup. Another is [free to download but needs a paid subscription](https://marketplace.zoho.com/app/crm/commercientsapb1-for-zoho-crm) behind it, quoted by sales. Both are the vendors' own listings and can change. Assume a low headline price covers standard fields only, and get setup, extra records and support in writing.

Zoho Flow lists [Business One triggers and actions](https://www.zohoflow.com/apps/sap-business-one/integrations/), including new sales orders and business partners. That's enough for "create the customer in SAP when a deal is won". It's a poor fit for syncing a price list.

For the money side of routes three and four, use our [three-year comparison of platforms and custom builds](/insights/ipaas-vs-custom-integration-cost).

## Work out your Zoho API credits

Zoho meters API use in credits over a [rolling 24 hours](https://www.zoho.com/crm/developer/docs/api/v8/api-limits.html). The version 8 documentation gives Enterprise and Zoho One 50,000 credits plus 1,000 for each user licence. Most calls cost one credit. Inserting or updating costs one credit for every 10 records, up to 100 records a call. Older Zoho pages show smaller allowances, so check the version you're reading.

Take an example company with 25 Enterprise users. Its allowance is 50,000 + (25 × 1,000) = **75,000 credits**.

| Daily job (example volumes) | Careless design | Batched design |
| --- | --- | --- |
| 1,500 order changes | Three calls each: 4,500 | Grouped every five minutes: 288 |
| 8,000 customers | All resent nightly, one by one: 8,000 | Only the 200 that changed: 20 |
| 72,000 price rows (12,000 items × 6 lists) | All resent, one by one: 72,000 | Only the 500 that changed: 50 |
| Checking four modules for changes | Every minute: 5,760 | Every five minutes: 1,152 |
| **Total** | **90,260, over the limit** | **1,510, about 2%** |

The 288 is one call every five minutes, each carrying fewer than ten changes and so costing one credit. It's the same data on the same day. Ask any vendor or developer two things: do you send only what changed, and how many records go in each call? Other apps connected to your Zoho account need room too, so plan to use no more than half the allowance.

## Decide who owns each record

Write this table before anyone maps a field. One owner per row, and the other system shows a copy.

| Record | Owner | Direction |
| --- | --- | --- |
| Leads and deals | Zoho | Stay in Zoho |
| Contact people | Zoho | To SAP if invoices need them |
| Billing name, tax number, payment terms | SAP | To Zoho, read-only |
| Price lists and stock | SAP | To Zoho |
| Quotes | Zoho | Won quotes go to SAP |
| Sales orders | SAP, once accepted | Status back to Zoho |
| Invoices and overdue balance | SAP | Summary to Zoho |

Customer records need finer detail than this. Our guide to [which system should own customer data](/insights/erp-or-crm-customer-data) has a completed table for 15 fields and a rule for matching duplicates.

## Four questions that expose a thin connector

1. **Can we see one of our custom fields move in both directions during the trial?** In Business One these are the fields whose names start with "U_". If the answer is "in phase two", the connector covers standard fields only.
2. **What happens to an order with two delivery addresses and a discount on one line?** Bring a real, awkward order.
3. **When a record fails, who is told, and can we resend just that one?** A log file that nobody reads isn't an answer.
4. **When SAP is upgraded or Zoho retires an API version, who does the work and who pays?** Get it in the contract.

## Two SAP rules to check before you sign

**Licensing.** SAP can charge for documents that [non-SAP software creates](https://learning.sap.com/courses/exploring-sap-cloud-erp/understanding-subscription-licensing_b664e32d-b9fb-487f-8f64-5f19894d3d9f), a model it calls digital access. SAP's training course counts each document item created, such as an order line, and not later reads or updates. SAP's 2018 pricing overview adds that only the [first creation of a document](https://news.sap.com/wp-content/blogs.dir/1/files/Pricing_for_Digital_Age_Overview-3.pdf) counts, not what follows from it. The rules vary by product and have changed over time, so ask your SAP account manager in writing how orders arriving from Zoho count under your contract.

**API policy.** In 2026 SAP published a policy that supports [integration through its published APIs](https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf). It rules out calls from outside applications to internal, unpublished interfaces, and SAP says any such use is [at the customer's own risk](https://assets.dm.ux.sap.com/sap-user-groups/pdfs/260530_sap_api_policy_overview.pdf). Ask the vendor to list every SAP interface it calls.

## When not to connect them

As a rule of thumb, if finance enters fewer than ten orders a day from Zoho and prices rarely change, a daily export and import may be enough for now. An integration also won't repair a customer list full of duplicates. It will copy them faster.

If you'd like a second opinion on the route, our [integration team](/services/integration-and-professional-services) can map your fields and price the options.

## Common questions

### How long does a Zoho CRM and SAP integration take?

As a planning guide, allow two to six weeks for a connector with standard fields, and two to four months for a custom or platform build covering customers, prices and orders. Deciding who owns each field and testing with real orders usually take longer than the technical connection.

### Should the sync be real-time?

Only where an old value would lead to a wrong promise, such as stock or a credit hold. Prices and customer details can usually move every few minutes or overnight. Slower syncs are cheaper, easier to retry and use fewer API credits.

### Does Zoho make its own SAP connector?

Partly. Zoho Flow, Zoho's own automation tool, lists [SAP Business One](https://www.zohoflow.com/apps/sap-business-one/integrations/) and [SAP S/4HANA](https://www.zohoflow.com/apps/zoho-creator/integrations/sap-s-4hana/) among its apps, so simple steps can be built without code. On any other SAP product, look for its exact name in Flow's app list first. For large volumes, two-way updates or custom SAP fields, compare Flow with a specialist connector or a custom service.

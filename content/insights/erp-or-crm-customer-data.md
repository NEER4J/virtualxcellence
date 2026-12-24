---
title: "ERP or CRM: which system should own customer data?"
description: Decide field by field whether the ERP or CRM is the system of record for customer data, with a filled-in table and a rule for matching duplicates.
topic: integration
published: 2026-12-24
query: ERP or CRM system of record for customer data
page: /services/integration-and-professional-services
image: callcentre-r
takeaways:
  - Neither system should own the whole customer. The ERP owns what appears on an invoice, and the CRM owns what salespeople use.
  - Give each field one owner. The other system shows a copy that people can't edit.
  - Match on the tax number first. Names alone create false matches and miss real ones.
  - Use real-time sync only where an old value would lead someone to make a wrong promise to a customer.
related:
  - zoho-crm-sap-integration
  - ipaas-vs-custom-integration-cost
  - zatca-phase-2-erp-integration
sources:
  - Salesforce, Integration Patterns | https://architect.salesforce.com/docs/architect/fundamentals/guide/integration-patterns.html
  - Salesforce, Data Integration decision guide | https://architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html
  - Salesforce, Standard Account Matching Rule | https://help.salesforce.com/s/articleView?language=en_US&id=sales.matching_rules_standard_account_rule.htm&type=5
  - Zoho, Upsert Records API, version 8 | https://www.zoho.com/crm/developer/docs/api/v8/upsert-records.html
  - Oracle, duplicate identification and resolution | https://docs.oracle.com/en/cloud/saas/customer-data-management/fadir/how-do-i-get-started-with-duplicate-identification-and-resolution.pdf
  - Canada Revenue Agency, program accounts and the business number | https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/need-program-accounts.html
  - CRTC, anti-spam law questions and answers | https://crtc.gc.ca/eng/com500/faq500.htm
---

Split it by field. The ERP should be the system of record for anything that affects an invoice: legal name, tax number, billing address, terms and credit. The CRM should own what salespeople work with: contacts, segments and marketing consent. Each field has one owner, and the other system holds a read-only copy. The table below settles fifteen common fields.

## The completed ownership table

This works for Salesforce, Zoho, Dynamics, SAP and most others, because it follows who is accountable for the value and not which product you bought. Change a row if a different team really answers for it.

| Field | Owner | Direction | Timing | If both sides changed |
| --- | --- | --- | --- | --- |
| Customer number | ERP | To CRM | On creation | Can't happen. Locked in CRM |
| Legal name | ERP | To CRM | Overnight | ERP wins, sales told |
| Trading name | CRM | To ERP | Overnight | CRM wins |
| Tax or business number | ERP | To CRM | Overnight | ERP wins, finance checks |
| Billing address | ERP | To CRM | Overnight | ERP wins, sales can request a change |
| Delivery addresses | ERP | To CRM | Within minutes | ERP wins, order held for a check |
| Payment terms | ERP | To CRM | Overnight | ERP wins |
| Credit limit | ERP | To CRM | Overnight | ERP wins |
| Credit hold | ERP | To CRM | Real-time | ERP wins |
| Price list | ERP | To CRM | On change | ERP wins |
| Invoice email | ERP | To CRM | Overnight | ERP wins, finance checks |
| Contact people | CRM | To ERP | Within the hour | CRM wins |
| Account manager | CRM | To ERP | Overnight | CRM wins |
| Industry and segment | CRM | To ERP for reports | Weekly | CRM wins |
| Marketing consent | CRM | To any system that sends mail | Within the hour | A withdrawal always wins |

Two rows deserve a comment.

**Billing address.** Salespeople will object, because they hear about moves first. Give them a "request a change" button that sends the new address to finance. Don't give them the field.

**Marketing consent.** Never let an overnight copy bring back a "yes" that someone withdrew. In Canada, an unsubscribe request must be honoured [without delay, and within 10 business days at the latest](https://crtc.gc.ca/eng/com500/faq500.htm), and the sender has to be able to prove consent.

### When does a prospect enter the ERP?

At the first order or credit application, and not before. Until then the record lives only in the CRM. This one rule keeps hundreds of dead leads out of your accounts.

## Match customers before you connect anything

If you sync two lists that don't agree, you get one bigger list that doesn't agree. Clean each system on its own first, then match across them.

### Tidy the values

Compare cleaned copies, not raw text. Use lower case, remove punctuation, drop endings such as Inc, Ltd and Corp, and take spaces out of postal codes. For Canadian business numbers, compare the first nine digits only. They [stay the same across all of a company's tax accounts](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/need-program-accounts.html), while the letters and digits after them change.

### Score the pair

| What matches | Points |
| --- | --- |
| Tax or business number | 60 |
| Cleaned name | 30 |
| Web or email domain | 25 |
| Postal code | 20 |
| Phone | 15 |

- **80 or more:** link them automatically.
- **50 to 79:** a person decides.
- **Under 50:** leave them separate.
- **Two different tax numbers:** never link automatically, whatever the score.

These points are our suggested starting set, not a published standard. Test them on 200 pairs you've checked by hand, then adjust.

### A worked duplicate

| | CRM record | ERP record 1 | ERP record 2 |
| --- | --- | --- | --- |
| Name | Northgate Packaging | NORTHGATE PACKAGING LTD. | Northgate Packaging (Quebec) Inc. |
| Business number | Blank | 123456789 RT0001 | 987654321 RT0001 |
| Postal code | K1B 4S3 | K1B4S3 | H1A 0A1 |
| Domain | northgate.example | northgate.example | northgate.example |
| Phone | 613-555-0142 | (613) 555-0142 | 514-555-0190 |

Against ERP record 1, the CRM record scores 30 + 25 + 20 + 15 = **90**, so they're linked. Against record 2 only the domain matches: **25**. The Quebec company is a separate legal entity and stays separate, even though a person skimming the list would probably merge it.

After linking, decide which value survives in each field. Oracle's guidance separates [two kinds of rule](https://docs.oracle.com/en/cloud/saas/customer-data-management/fadir/how-do-i-get-started-with-duplicate-identification-and-resolution.pdf): one picks the master record, and another picks the best value field by field. Your ownership table is that second rule. Keep the retired customer number in a cross-reference list, because old invoices still point to it.

### Built-in matching has limits

- Salesforce's standard account rule finds candidates mainly by [name plus a city or postal code](https://help.salesforce.com/s/articleView?language=en_US&id=sales.matching_rules_standard_account_rule.htm&type=5). Without one of those, [exact duplicates can get through](https://help.salesforce.com/s/articleView?id=000386375&language=en_US&type=1).
- Its fuzzy matching [handles Latin characters only](https://help.salesforce.com/s/articleView?id=sf.matching_rules_matching_methods.htm&language=en_US&type=5). For Arabic names, match on the tax number.
- Zoho's create-or-update call checks accounts [by account name unless you name another field](https://www.zoho.com/crm/developer/docs/api/v8/upsert-records.html). Store the ERP customer number as a unique field and match on that.

## Real-time or batch: one question decides

Ask this for each field: **if this value is out of date until tomorrow, could someone promise a customer the wrong thing?**

| Value | Answer | Timing |
| --- | --- | --- |
| Credit hold | Yes. Sales accepts an order that finance will block | Real-time |
| Available stock | Yes. A delivery date is promised | Real-time, looked up when needed |
| Price list | Only on the day it changes | Push on change |
| Billing address | No. Invoices come from the ERP anyway | Overnight |
| Segment | No | Weekly |

Real-time costs more to build and fails in front of users, so use it for a short list. Salesforce's own architecture guides draw the same line, with [batch synchronization](https://architect.salesforce.com/docs/architect/fundamentals/guide/integration-patterns.html) for data that can wait. They also advise [not copying data you only need to look at](https://architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html). An overdue balance is a good example: show it in the CRM, and don't store it there.

## Switch it on in this order

1. Sales, finance and IT sign the ownership table.
2. Remove duplicates inside each system.
3. Match across the two, and store the ERP customer number in the CRM.
4. Lock each copied field in the system that doesn't own it.
5. Run ERP to CRM only, for two weeks. Compare 50 records by hand.
6. Turn on CRM to ERP.

Set one more rule for the mapping: a blank never overwrites a value. Many clean-ups are undone by an empty field that syncs overnight.

With two systems, this table usually does the job of a master data product. Consider buying one when four or more systems create customers. If your CRM is Zoho and your ERP is SAP, the [connection options and limits](/insights/zoho-crm-sap-integration) come next. Saudi entities should fix addresses and VAT numbers first, since [ZATCA's invoice rules](/insights/zatca-phase-2-erp-integration) depend on them. We can run the matching and build the sync as part of our [integration service](/services/integration-and-professional-services).

## Common questions

### Should the CRM or the ERP create new customers?

The CRM creates the prospect. The ERP creates the customer, with its number, once there's an order or a credit application. Sales can trigger that step from the CRM, but finance should approve the tax number, address and terms before the record becomes active.

### What is a golden record?

It's the single agreed version of a customer, built by linking duplicates and choosing the best value for each field. It doesn't need its own system. With one ERP and one CRM, the linked pair plus your ownership table does the same job.

### Can both systems be allowed to edit the same field?

Avoid it. With two editors you need a rule for who wins, and "the latest change" is a poor one: an automatic update can overwrite a careful correction a minute later. If two teams insist, split the field in two, such as a legal name and a trading name.

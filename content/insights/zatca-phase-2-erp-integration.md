---
title: "ZATCA Phase 2: an ERP integration checklist"
description: Plan your ZATCA Phase 2 ERP integration by stage, from customer data and certificates to rejected invoices, with owners and a week-by-week plan.
topic: integration
published: 2026-12-24
query: ZATCA Phase 2 ERP integration
page: /services/integration-and-professional-services
image: riyadh-night
takeaways:
  - Businesses in Wave 25 must be connected to Fatoora by 1 February 2027 (as of December 2026).
  - Business invoices wait for clearance before the buyer gets them. Consumer invoices are reported within 24 hours.
  - Start with customer addresses and VAT numbers. That cleaning takes people, not software, and it can't be rushed at the end.
  - Test rejections and credit notes, not only invoices that pass.
related:
  - saudi-data-questions-for-suppliers
  - erp-or-crm-customer-data
  - integrate-legacy-system-without-api
  - saudi-procurement-law-bidders
sources:
  - ZATCA, criteria for Wave 25 of the integration phase | https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx
  - ZATCA, E-invoicing Detailed Technical Guidelines, version 2 | https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf
  - ZATCA, Detailed Guidelines for E-invoicing, version 2 | https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf
  - ZATCA, Fatoora Portal User Manual, version 3 | https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/Fatoora_Portal_User_Manual_English.pdf
  - ZATCA, Developer Portal Manual, version 3 | https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/DEVELOPER-PORTAL-MANUAL.pdf
  - ZATCA, Guideline for Tax Invoicing and Records | https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf
  - EY, alert on the 25th wave | https://globaltaxnews.ey.com/news/2026-1705-saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration
  - Saudi Press Agency, fines initiative extended to 31 December 2026 | https://www.spa.gov.sa/en/N2624426
  - ZATCA, simplified guideline on the fines initiative (earlier round) | https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Exemption_of_Fines_Initiative_Simplified_EN.pdf
  - Fatoora Developer Community, replies on the 409 duplicate response | https://zatca1.discourse.group/t/409-status-code-duplicate-invoice-error/3932
advice: legal
---

ZATCA Phase 2 requires a business in scope to connect its invoicing system to the authority's Fatoora platform and send tax invoices, credit notes and debit notes as structured XML. Business invoices must be cleared before the buyer receives them, and consumer invoices reported within 24 hours. The work falls into seven stages. Customer data and rejected invoices need finance as much as IT.

## The date that applies now

| Item | Position on 24 December 2026 |
| --- | --- |
| Latest wave announced | Wave 25 |
| Who is in it | Taxpayers whose [VAT-subject revenue passed SAR 187,500](https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx) in 2022, 2023, 2024 or 2025 |
| Integrate by | 1 February 2027 |
| How you're told | ZATCA notifies each taxpayer, at least six months ahead |
| Wave 26 | We found no announcement. Check ZATCA's news page before you rely on this |

This is the [first wave to count 2025 revenue](https://globaltaxnews.ey.com/news/2026-1705-saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration), so a business that was below the line before can now be in scope. The rules cover [resident taxable persons and anyone issuing invoices for them](https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-invoicing-Regulations.pdf), not non-residents. A foreign group should ask its tax adviser which of its Saudi registrations count as resident.

## Clearance and reporting are two different builds

| | Standard invoice (usually to a business) | Simplified invoice (usually to a consumer) |
| --- | --- | --- |
| Flow | Clearance, before the buyer gets it | Reporting, [within 24 hours](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf) of issue |
| Who adds the stamp and QR code | Fatoora | Your system |
| Buyer receives | The cleared version | A copy at the time of sale |
| Credit and debit notes | Cleared | Reported |

Clearance changes how an ERP behaves. If yours emails a PDF as soon as an invoice is posted, that has to stop: posting and sending become two steps, with Fatoora's answer between them.

## The checklist, stage by stage

### 1. Customer and item data

A business buyer needs a name, an address and a VAT number. If the buyer isn't VAT registered, [another ID is required](https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf), such as a commercial registration number. Many ERPs keep the address as one block of text. The XML wants its parts in separate fields.

Size the job early. As an example, 1,800 active business customers with 22% incomplete is 396 records. At ten minutes each, that's 66 hours of calls and edits.

### 2. The connection

Check what you already own before you buy anything:

- **SAP:** Document and Reporting Compliance handles the [certificate steps and submission](https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/sap-erp-solution-unit-onboarding-guide-for-e-invoicing-in-ksa/ba-p/13547814), usually with SAP's cloud integration service. Ask about licences and support for your release.
- **Dynamics 365 Finance:** Microsoft documents [Saudi onboarding](https://learn.microsoft.com/en-us/dynamics365/finance/localizations/mea/gs-e-invoicing-sa-onboarding) through its electronic invoicing service.
- **Zoho Books:** the Fatoora connection is [built into the settings](https://www.zoho.com/sa/books/help/e-invoicing/phase-2.html).
- **Anything else:** use a specialist e-invoicing provider, or a custom service between the ERP and Fatoora.

### 3. Certificates and onboarding

Each system that signs or sends invoices needs its own certificate, called a CSID. A central ERP may need one, while [point-of-sale tills that sign their own invoices](https://zatca.gov.sa/ar/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing%20Detailed%20Technical%20Guidelines.pdf) need one each. The order is fixed: get a one-time password from the portal ([valid for one hour](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/Fatoora_Portal_User_Manual_English.pdf)), request a compliance certificate, pass the sample-invoice checks, then receive the production one.

Record who holds the portal login, where the private keys are stored and when each certificate expires.

### 4. Sending, and reading the answer

| Fatoora's answer | What your system should do |
| --- | --- |
| Accepted | Standard: store the returned XML and release the invoice. Simplified: store the confirmation |
| [Accepted with warnings (202)](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/DEVELOPER-PORTAL-MANUAL.pdf) | Don't resend. Fix the cause for the next one |
| Rejected (400) | Correct it and submit it as a new document |
| [Clearance is switched off (303)](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf) | Send the same document through reporting |
| Server error or too busy (500, 429) | Send the same document again, with a pause between tries |
| [Already received (208 or 409)](https://zatca1.discourse.group/t/409-status-code-duplicate-invoice-error/3932) | Treat it as delivered. Don't send it again or credit it |

Preventing duplicates is still your system's job. Version 2 of ZATCA's technical guideline says Fatoora [won't refuse a document because it was sent before](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf). Replies from ZATCA staff on the Fatoora developer forum describe a newer check that answers a repeat with 208 or 409, and it has been switched off in production at least once. Build for both, and send the same invoice twice in simulation to see what comes back.

### 5. Rejections, corrections and credit notes

A rejected standard invoice doesn't count as a valid tax invoice, so there's nothing to credit. Fix it and send it with [its own new counter value and hash](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf), and leave the rejected record untouched. Three points aren't clear enough in ZATCA's guidance to build on without advice. One is the date. As we read it, a corrected standard invoice takes a new date and a simplified one keeps the original transaction date. The second is whether the visible invoice number can be used again. The third is a rejected simplified invoice: one passage of the guideline says to fix and resend it, another says to cancel it with a credit note first. Get your tax adviser's answer to all three in writing, including what happens when a correction crosses a VAT period.

An invoice that was accepted [can't be changed or cancelled](https://zatca.gov.sa/en/E-Invoicing/Introduction/FAQ/Pages/FAQ_032.aspx). Correct it with a credit or debit note that names the original invoice and gives a reason. Make both fields compulsory in the ERP.

### 6. Archive

Keep the XML, not only the PDF. The general period is [six years from the end of the tax period](https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf), and longer for capital assets. Records held on a server abroad must be [accessible from inside the Kingdom](https://zatca.gov.sa/en/RulesRegulations/Taxes/Documents/Implmenting%20Regulations%20of%20the%20VAT%20Law_EN.pdf), so settle that when you [question your suppliers about Saudi data](/insights/saudi-data-questions-for-suppliers).

### 7. Monitoring

Run one check every day:

**Documents posted = cleared + reported + rejected + waiting**

If the two sides differ, an invoice has been lost or sent twice. Set an alert for any simplified invoice still waiting after 12 hours, which leaves half the reporting window to act.

## Who does what

| Task | Tax | Finance | IT or integrator |
| --- | --- | --- | --- |
| Confirm wave, entities and invoice types | Leads | Helps | |
| Clean customer data | | Leads | Supplies the error list |
| Decide VAT treatment and reason codes | Leads | Approves | Builds |
| Hold portal access and passwords | Leads | Backup | Uses the code |
| Certificates, keys and renewals | | | Leads |
| Fix rejected invoices | Advises | Leads | Handles technical errors |
| Daily count | | Leads | Supplies the report |

## A back-plan for 1 February

Starting now leaves five full working weeks. That's workable for one entity on an ERP with a supported connection. It's tight for several entities, shop tills or a custom ERP.

| Week starting | Done by the end of the week |
| --- | --- |
| 27 December | Scope and route agreed. Customer error list sent to finance |
| 3 January | Fields mapped. Test certificates working in ZATCA's simulation portal |
| 10 January | Every document type passes: standard, simplified, credit and debit notes |
| 17 January | One real day's invoices run in simulation. Staff practise fixing a rejection |
| 24 January | Production certificates in place. Archive and daily count checked |
| 31 January | Live by Monday 1 February, with finance and IT on call |

If the 10 January row slips by more than a few days, switch to a fallback: issue invoices from a ready-made e-invoicing product and post them to the ERP afterwards. You'll re-key for a while. For a company that issues only a few dozen invoices a month, that may be the right permanent answer, because a custom connection could cost more than it saves.

Our [integration service](/services/integration-and-professional-services) can build and monitor the ERP side. If your ERP can't exchange data at all, see [how to connect a system that has no API](/insights/integrate-legacy-system-without-api).

## Common questions

### What happens if we miss the date?

You risk a fine, but we found no published amount for late integration itself. ZATCA's 2021 announcement started fines for not issuing e-invoices [at SAR 5,000](https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx). Ask your tax adviser for the schedule in force now. Don't count on relief: the current fines initiative [ends on 31 December 2026 and leaves out Article 45 penalties](https://www.spa.gov.sa/en/N2624426), the part of the VAT Law ZATCA has [used for e-invoicing violations](https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Exemption_of_Fines_Initiative_Simplified_EN.pdf).

### Do we have to stop invoicing if Fatoora is down?

No. You can [keep generating invoices](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf) while clearance is pending. Have the system retry at intervals and [keep evidence of each attempt](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf). Standard invoices should normally be cleared before they're shared, so ask your tax adviser in advance what to do if an outage lasts past a billing deadline.

### Can we test before going live?

Yes. ZATCA's simulation portal issues its own one-time passwords and accepts test invoices and notes. Passing there doesn't guarantee acceptance in production, so use copies of real invoices, including awkward ones: discounts, advance payments, zero-rated lines and foreign currency.

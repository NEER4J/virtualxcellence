---
title: "Saudi data rules: what to ask a technology supplier"
description: Put 14 Saudi PDPL, cybersecurity and data location questions to a vendor, know what evidence to ask for, and see one supplier's reply marked up.
topic: rules
published: 2026-12-24
query: Saudi PDPL questions for vendors
page: /saudi-arabia-gcc
image: riyadh-night
takeaways:
  - Ask who can open your data from abroad, not only where it's hosted. The Saudi data authority's guidance counts remote access as a kind of transfer.
  - The supplier contract must name subcontractors and commit the supplier to tell you about breaches without undue delay.
  - You have 72 hours to report a breach that could cause harm. Agree a number of hours for the supplier too, and a phone that's answered at weekends.
  - Law firms report that a draft from October 2026 would require personal data to be stored in the Kingdom. We found no adopted version, so plan for both outcomes.
related:
  - saudi-personal-data-transfer-assessment
  - saudi-procurement-law-bidders
  - ai-vendor-evaluation-checklist
  - zatca-phase-2-erp-integration
sources:
  - SDAIA, Personal Data Protection Law (English) | https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
  - SDAIA, Implementing Regulation of the Personal Data Protection Law | https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf
  - SDAIA, guide to the law for controllers and processors | https://dgp.sdaia.gov.sa/wps/wcm/connect/f579bc32-fda8-47bd-bc6f-66b8cb77985c/ENG-Guide+to+the+saudi+PDP+law+for+controllersprocessors.pdf?MOD=AJPERES
  - SDAIA, risk assessment guideline for transfers outside the Kingdom | https://dgp.sdaia.gov.sa/wps/wcm/connect/16aec46f-ea3d-47f6-8e0d-e49ffa2349d5/Risk+Assessment+Guideline+for+Transferring+Personal+Data+Outside+the+Kingdom.pdf?MOD=AJPERES&CONVERT_TO=url&CACHEID=ROOTWORKSPACE-16aec46f-ea3d-47f6-8e0d-e49ffa2349d5-q1h56hw
  - SDAIA, personal data breach guide | https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf
  - NCA, Essential Cybersecurity Controls ECC-2:2024 | https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf
  - NCA, Critical Systems Cybersecurity Controls | https://cdn.nca.gov.sa/api/public/cms/files/f15af01c-dc59-4281-95e2-03a770655937_Critical-Systems-Cybersecurity-Controls.pdf
  - NCA, Essential Cybersecurity Controls, 2018 edition | https://nca.gov.sa/ecc-en.pdf
  - NCA, Telework Cybersecurity Controls | https://nca.gov.sa/telework_cybersecurity_controls-en.pdf
  - Saudi Central Bank rulebook, no-objection requirements for outsourcing | https://rulebook.sama.gov.sa/en/e-related-regulations-and-no-objections-requirements
  - Saudi Central Bank rulebook, outsourcing to providers overseas | https://rulebook.sama.gov.sa/en/v-outsourcing-third-party-service-providers-located-overseas
  - Saudi Central Bank rulebook, cloud computing | https://rulebook.sama.gov.sa/en/343-cloud-computing-0
  - Al Tamimi & Company, notice of the October 2026 consultation | https://www.tamimi.com/news/sdaia-opens-public-consultation-on-proposed-amendments-to-the-pdpl-implementing-regulation/
  - Akin Gump, ten key changes in the October 2026 draft | https://www.akingump.com/en/insights/alerts/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes
  - Reed Smith, reading of the same draft | https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/
  - Pinsent Masons, reading of the same draft | https://www.pinsentmasons.com/out-law/analysis/saudi-consultation-proposes-data-protection-reform
advice: legal
---

Ask where your data will sit, who can open it from abroad, which other companies will handle it, how fast you'll hear about a breach, and how you get everything back. Under Saudi Arabia's Personal Data Protection Law (PDPL), some of those answers must be written into the supplier's contract. A confident yes in a meeting doesn't meet that test.

## Find your row before you send anything

The Saudi Data and AI Authority (SDAIA) oversees the PDPL. The National Cybersecurity Authority (NCA) publishes security controls that are mandatory for some organizations.

| If you are | Rules to raise | What it adds |
| --- | --- | --- |
| Any organization holding personal data about people in the Kingdom | PDPL | Every question below except 9 and 11 |
| A government body, a company affiliated with one, or a private company that owns, operates or hosts critical national infrastructure | PDPL and [the NCA's Essential Cybersecurity Controls](https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf) | Contract terms on confidentiality, data removal and incidents. IT outsourcing needs a security risk assessment before signing |
| A bank | PDPL and the central bank's rulebook. Ask whether you also count as critical infrastructure | Its written no objection for [material outsourcing](https://rulebook.sama.gov.sa/en/e-related-regulations-and-no-objections-requirements) and for [a provider overseas](https://rulebook.sama.gov.sa/en/v-outsourcing-third-party-service-providers-located-overseas). Public cloud [stays in the Kingdom unless it approves otherwise](https://rulebook.sama.gov.sa/en/343-cloud-computing-0) |
| Any other private company | PDPL. The NCA encourages you to use its controls voluntarily | A ready-made security benchmark |

The **controller** decides why and how the data is used, which is usually you. The **processor** handles it for you, which is usually the supplier. Have your legal and security teams confirm your row first. The bank outsourcing rules date from 2019 and were listed as in force in December 2026, so check for changes.

## Location and access: questions 1 to 4

| Ask | Why | Ask to see |
| --- | --- | --- |
| **1.** Where will our data be stored, processed and backed up? | The live system and its logs can sit in different countries | A table with provider and city for live data, test copies, logs and backups |
| **2.** Who can open it from outside the Kingdom, including support staff? | SDAIA's guideline lists [remote access as a kind of transfer](https://dgp.sdaia.gov.sa/wps/wcm/connect/16aec46f-ea3d-47f6-8e0d-e49ffa2349d5/Risk+Assessment+Guideline+for+Transferring+Personal+Data+Outside+the+Kingdom.pdf?MOD=AJPERES&CONVERT_TO=url&CACHEID=ROOTWORKSPACE-16aec46f-ea3d-47f6-8e0d-e49ffa2349d5-q1h56hw). It's guidance, not law | Job roles, countries, and how access is approved and recorded |
| **3.** Which subcontractors or cloud services will handle it? | The contract [must identify them](https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf) | A dated list, and how you can object to a new one |
| **4.** Are you subject to another country's laws that could affect our data? | One of SDAIA's English copies of that regulation lists this for the contract too. Another leaves it out | A written answer from the supplier's lawyer |

If any answer involves another country, you'll probably need a written assessment. We've filled one in as an example in [sending Saudi personal data abroad](/insights/saudi-personal-data-transfer-assessment).

## Personal data: questions 5 to 8

| Ask | Why | Ask to see |
| --- | --- | --- |
| **5.** What personal data does the system need, and what can we leave out? | Data you never send can't leak or cross a border | A field list with a reason beside each |
| **6.** How will you help when someone asks to see, correct or delete their data? | You have [30 days, extendable by up to 30 more](https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf) in limited cases | The steps, and a deadline of about 10 days for their part |
| **7.** How quickly will you tell us about a breach, and through whom? | You must tell SDAIA [within 72 hours of becoming aware](https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf) of a breach that could cause harm, and affected people without undue delay | A number of hours, a named role and a phone line |
| **8.** Will our data, prompts or corrections be used to train any AI model? | Training goes beyond the service you're buying, and it's hard to undo | "No" in the contract, covering their AI provider too |

Do the arithmetic on question 7. Say a supplier emails your shared mailbox at 6 p.m. on Thursday, and someone reads it at 8 a.m. on Sunday, after the Saudi weekend. That's 62 hours. If the clock started when the email arrived, you have 10 left. A duty phone avoids an argument about when you "became aware". Telling SDAIA also [doesn't replace a report you owe the NCA](https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf).

## Security: questions 9 to 11

| Ask | Why | Ask to see |
| --- | --- | --- |
| **9.** Which NCA controls that apply to us will you meet, and which stay with us? | A supplier can't take on your whole obligation | A list with one owner per control |
| **10.** What evidence can we inspect before signing, and every year after? | The controller must [check its processors periodically](https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf) | Current reports with scope and date, or an agreed audit |
| **11.** How do you screen the people assigned to our work? | The NCA's [controls for critical systems](https://cdn.nca.gov.sa/api/public/cms/files/f15af01c-dc59-4281-95e2-03a770655937_Critical-Systems-Cybersecurity-Controls.pdf) call for vetting of outsourcing companies and their staff on those systems | The checks done, by whom, and when they're repeated |

The same controls call for [outsourced work on critical systems to go to Saudi companies](https://cdn.nca.gov.sa/api/public/cms/files/f15af01c-dc59-4281-95e2-03a770655937_Critical-Systems-Cybersecurity-Controls.pdf), and they prohibit remote access to those systems from outside the Kingdom. If they bind you, settle both points before you invite a foreign bidder.

If the supplier will watch your systems for attacks, ask where that team sits. The 2024 edition of the Essential Controls says monitoring centres that work by remote access [must be entirely inside the Kingdom](https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf).

## Leaving: questions 12 to 14

| Ask | Why | Ask to see |
| --- | --- | --- |
| **12.** In what format do we get our data back, and how soon? | An export nobody can open isn't an export | A sample file, opened by your own team |
| **13.** Who owns the code, the prompts and any trained models? | Silence usually favours whoever holds them | A clause for each of the three |
| **14.** How do you confirm our data has been deleted? | Backups outlive the live system | A certificate that covers backups, with a date |

## One supplier's reply, marked up

An invented Jeddah retailer wants an Arabic customer service assistant for 240,000 loyalty members. Here is part of the reply.

| Question | What the supplier wrote | Mark | What the retailer did |
| --- | --- | --- | --- |
| 1. Location | "Cloud region in Riyadh. Monitoring logs go to a tool in Frankfurt." | Fix | Found phone numbers in the logs and had them masked before they leave |
| 2. Access | "Two engineers in Amman cover nights." | Fix | Treated it as a transfer. Named accounts, view only, sessions recorded |
| 3. Subcontractors | "Leading cloud providers." | Stop | Refused to continue without names. The list, when it came, included an AI company nobody had mentioned |
| 7. Breach | "As soon as reasonably practicable." | Fix | 24 hours, to a duty phone and by email |
| 14. Deletion | "Live data within 30 days, backups by day 90, with a certificate." | Accept | Copied it into the contract |

"Is our data hosted in Saudi Arabia?" would have earned a truthful yes and hidden the first three problems.

**Use three marks. Accept means it goes into the contract as written. Fix means it needs a change and an owner. Stop means no signature until it's answered.** No answer at all to question 2, 3 or 7 is always a stop, because you can't meet your own duties without it.

## Leave room for the rule that may change

SDAIA [opened a consultation](https://www.tamimi.com/news/sdaia-opens-public-consultation-on-proposed-amendments-to-the-pdpl-implementing-regulation/) on changing the PDPL's Implementing Regulation on October 6, 2026. It [closed on November 5](https://www.spa.gov.sa/en/N2696364), and we found no adopted text by December 24. We couldn't find SDAIA's own draft, so this rests on law firms' summaries. Two proposals affect suppliers:

- **Storage.** Controllers would have to [store personal data inside the Kingdom](https://www.akingump.com/en/insights/alerts/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes), with lawful transfers still allowed. Reed Smith thinks this [may not change today's position](https://www.reedsmith.com/our-insights/blogs/viewpoints/102o5at/sdaia-consults-on-extensive-amendments-to-the-saudi-pdpl-implementing-regulation/). Pinsent Masons asks [whether a local copy would be enough](https://www.pinsentmasons.com/out-law/analysis/saudi-consultation-proposes-data-protection-reform).
- **Breaches.** SDAIA would have to be told about [every personal data breach within 72 hours](https://www.akingump.com/en/insights/alerts/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes), not only harmful ones.

The changes would take effect [60 days after official publication](https://www.akingump.com/en/insights/alerts/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes). That's short for moving a live system.

So ask for the price and timetable of moving into the Kingdom while you still have a choice of supplier. Wording for your lawyer to adapt:

> *If a change in Saudi law or regulation requires the customer's personal data to be stored in the Kingdom, the supplier will complete the move before the change takes effect, at the price in Schedule [X]. If it can't, the customer may end the agreement without penalty and receive its data under the exit clause.*

Watch for old documents too. The NCA's [2018 controls](https://nca.gov.sa/ecc-en.pdf) required hosting inside the Kingdom, and its [telework controls](https://nca.gov.sa/telework_cybersecurity_controls-en.pdf) still do in the English copy. The [2024 edition](https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf) lists the general hosting control among its deletions and refers readers to SDAIA's National Data Management Office. That isn't permission to host anywhere. We couldn't confirm what that office requires today, so ask it.

## Before you send the list

Send it while suppliers are still competing. For an AI product, add our [15 questions for AI vendors](/insights/ai-vendor-evaluation-checklist), which cover accuracy, running cost and retired models.

Skip the full list for a supplier that never touches personal data or your network. Questions 3, 12 and 13 are enough.

You can put the same 14 to us. Our [Saudi Arabia and GCC page](/saudi-arabia-gcc) shows what we agree in writing before work starts.

## Common questions

### Does the PDPL apply to a supplier outside Saudi Arabia?

Yes, if it processes personal data about people living in the Kingdom. SDAIA's guide says [a company abroad must comply too](https://dgp.sdaia.gov.sa/wps/wcm/connect/f579bc32-fda8-47bd-bc6f-66b8cb77985c/ENG-Guide+to+the+saudi+PDP+law+for+controllersprocessors.pdf?MOD=AJPERES), even with no base in the Kingdom. Write the duties into the contract as well, so you have your own claim against the supplier if it breaks them.

### Does personal data have to stay in Saudi Arabia?

The PDPL sets conditions for transfers and doesn't ban them outright. Other rules can be stricter, depending on your sector and how your data is classified. The October 2026 proposal could change the position again. Get a written answer from Saudi counsel for your own data before you choose a hosting region.

### What are the penalties under the PDPL?

Disclosing sensitive data to harm someone or for personal gain can bring [up to two years in prison, a fine of up to SAR 3 million, or both](https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf). Other violations bring a warning or a fine of up to SAR 5 million. Either fine can be doubled for a repeat. A processor that breaks your instructions or the processing agreement [is treated as a controller](https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf) and answers directly.

### Which version of these documents should we rely on?

The Arabic text, for anything you'll sign. The English versions are translations, and the copies on SDAIA's own sites differ in numbering and some wording. Write the date you checked each one beside it in your file.

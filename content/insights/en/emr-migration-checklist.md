---
title: "EMR migration checklist: switch without losing records"
description: "See what moves cleanly between clinic record systems and what stays behind, how many charts to check, and how to run the cut-over weekend."
topic: industries
published: 2026-12-24
query: EMR migration checklist
page: /industries/healthcare
image: healthcare
advice: legal
takeaways:
  - Expect three outcomes. Some data moves as usable fields, some arrives only as a document, and some stays in the old system.
  - Checking ten charts and finding no errors proves little. Check 150 at random, plus your 30 most complicated.
  - Plan three to six months, and set the go or no-go rule before the weekend starts.
  - Read-only access to the old system lasts months. Your duty to keep records can last decades, so you need an archive as well.
related:
  - cloud-migration-rollback-plan
  - software-handover-checklist
  - software-acceptance-criteria-contract
  - student-data-privacy-vendor-checklist
sources:
  - OntarioMD, EMR Data Migration Guide v2.1 (2018) | https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf
  - OntarioMD, Migration FAQ (July 2016) | https://www.ontariomd.ca/documents/news/nightingale%20faq%2014jul2016%20for%20website%20final3.pdf
  - Doctors of BC, EMR Data Conversion Checklist | https://www.doctorsofbc.ca/sites/default/files/dto_emr_data_conversion_checklist.pdf.pdf
  - Doctors of BC, Physicians' guide to EMR FAQ | https://www.doctorsofbc.ca/sites/default/files/dto_physicians_guide_to_emr_frequently_asked_questions_faqs.pdf
  - Doctors of BC, Physician's guide to electronic medical records | https://www.doctorsofbc.ca/sites/default/files/dto-guide-physicians_guide_to_electronic_medical_records_emr.pdf
  - Alberta Medical Association, Data Migration and Management | https://www.albertadoctors.org/practice/emrs/data-migration-and-management/
  - Alberta Medical Association, Data Management Handbook (2013) | https://www.albertadoctors.org/media/q50gzbdc/data-management-handbook.pdf
  - Alberta Netcare, Data management contracting terms | https://www.albertanetcare.ca/learningcentre/documents/EMR-Data-Mgmt-Contracting-Terms.pdf
  - Canadian Medical Protective Association, Electronic Records Handbook | https://www.cmpa-acpm.ca/en/advice-publications/handbooks/electronic-records-handbook/requirements-for-erecord-systems-and-physician-obligations
  - College of Physicians and Surgeons of Ontario, Medical Records Management | https://www.cpso.on.ca/physicians/policies-guidance/policies/medical-records-management
  - College of Physicians and Surgeons of BC, Medical Records Management (version 5.1, 3 December 2026) | https://www.cpsbc.ca/files/pdf/CPSBC-PS-Medical-Records-Management.pdf
  - Parliament of Canada, Bill S-5 | https://www.parl.ca/legisinfo/en/bill/45-1/s-5
---

To change your electronic medical record (EMR) system without losing records, decide what must arrive as usable data, test it on a sample extract, compare old and new charts side by side, and keep a full archive of everything that won't move. Plan three to six months. The checklist below follows that order and notes what a group with several sites should do differently.

## What moves, what arrives as a scan, what stays behind

OntarioMD's migration guide warns that it often becomes clear, once testing is done, that [not every element can be migrated](https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf). It recommends getting a written report from the new vendor on what can and can't move. Use this table as the outline for it.

| Usually moves as data | Often arrives as a document | Often stays behind |
| --- | --- | --- |
| Name, health number, contact details | Consult letters and scanned reports | Audit logs, showing who opened or changed a chart |
| Problem list, allergies, medications | Older visit notes, sometimes as one PDF chart | Billing history |
| Immunizations, if they were entered in the right field | Lab results that came in as scans | Templates, saved searches and reminders |
| Lab results received electronically | Completed custom forms | Internal messages and tasks |
| Appointments, depending on the vendor | Drawings and photos | Links between a referral and its reply |

Treat this as our starting list, since each pair of systems behaves differently. Something in the last column may still move for a fee: OntarioMD says reminders and saved queries [may cost extra](https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf). Two entries need early attention:

- **Billing.** The Alberta Medical Association says billing data in the old system [can't be migrated](https://www.albertadoctors.org/practice/emrs/data-migration-and-management/) to a new EMR. Alberta's contracting guide suggests asking the old vendor for a licence of [up to six months](https://www.albertanetcare.ca/learningcentre/documents/EMR-Data-Mgmt-Contracting-Terms.pdf) to finish billing.
- **Audit logs.** The Canadian Medical Protective Association advises that the [metadata and audit trail](https://www.cmpa-acpm.ca/en/advice-publications/handbooks/electronic-records-handbook/requirements-for-erecord-systems-and-physician-obligations) mustn't be altered by a switch. If they won't move, they belong in your archive.

A medication that arrives inside a PDF can be read, but the new system can't warn you about an interaction with it. For allergies and active medications, accept usable data only, or schedule time to retype them.

## Questions for both vendors before you sign

| Ask the old vendor | Ask the new vendor |
| --- | --- |
| In what formats can you export, and is it the full record or recent years only? | Which of those fields will you load as data? List the ones you won't. |
| What does the export cost, and how many test extracts are included? | How many test loads are included before the final one? |
| How long can we keep read-only access, and at what price? | Who corrects mapping errors found in the first 30 days? |
| Will the export include audit logs and attachments? | Can we attach one archive PDF to each patient? |
| When do you delete our data, and will you certify it? | How do we export everything if we leave you? |

That last question is the one you'll thank yourself for. Put the answer in the contract as [a test the vendor must pass](/insights/software-acceptance-criteria-contract).

## Clean up before the first extract

Merge duplicate patients, close open tasks and mark inactive charts. Fix data typed in the wrong place: an immunization recorded in a visit note won't land in the immunization table.

**For several sites:** decide on one patient identifier and one list of providers first. If patients have charts in two separate systems, decide whether the new one combines them during the load or a person does it afterwards, and name who approves each match.

## How many charts to check

Advice varies. OntarioMD's 2018 guide suggests [5 to 30 complex patients](https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf), and a 2013 Alberta handbook suggests [ten per physician](https://www.albertadoctors.org/media/q50gzbdc/data-management-handbook.pdf). Both are good at finding obvious faults. Neither tells you how many errors could remain. This table does, for charts picked at random with **no errors found**:

| Charts checked, no errors | True error rate could still be as high as |
| --- | --- |
| 10 | 26% |
| 30 | 9.5% |
| 60 | 4.9% |
| 150 | 2.0% |
| 300 | 1.0% |

The formula is **1 − 0.05^(1 ÷ charts checked)**, at 95% confidence. A clean check of ten charts in a 6,000-patient clinic is still consistent with more than 1,500 faulty ones.

So do three checks on the last test load, before the cut-over weekend:

1. **Count everything.** Compare totals in both systems for patients, active medications, allergies, documents and future appointments. Explain every difference.
2. **Read 30 hard charts.** Choose long histories, many medications, merged records, name changes and children.
3. **Read 150 random charts.** At six minutes each, that's 15 hours of a clinician's or senior staff member's time. Budget for it.

One wrong allergy or medication means stop, find the pattern and reload. **For several sites**, take a separate sample from each old database, because errors tend to follow the database they came from.

## The cut-over weekend, hour by hour

OntarioMD says the final load can take [a few hours to several days](https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf). Time your rehearsal and use that figure. This example assumes a ten-hour load:

| When | What happens | Who |
| --- | --- | --- |
| Two weeks before | Book fewer visits for the first week. Print contact lists. | Clinic manager |
| Friday, noon | Print or export the next three days of appointments, with medication lists | Reception |
| Friday, 5 p.m. | Last entry in the old system, which becomes read-only | Old vendor |
| Friday, 7 p.m. | Final extract starts, and record counts are saved | Old vendor |
| Saturday | Load, then compare counts | New vendor |
| Sunday, 9 a.m. | Read the 30 hard charts again, print a prescription, receive a lab result | Two clinicians |
| **Sunday, 2 p.m.** | **Go or no-go** | **One named physician** |
| Monday | Open with half the usual bookings, and vendor staff on site | Everyone |

Write the no-go rule in advance. For example: any wrong allergy or medication in the 30 charts, a patient count that differs without an explanation, or labs not arriving. If it's a no, you reopen the old system on Monday, so get the old vendor's agreement to that beforehand. Our guide to [setting the point of no return](/insights/cloud-migration-rollback-plan) shows how to plan that.

**For several sites:** move the smallest one first, wait three weeks, then move the rest in pairs.

## Read-only access isn't a records plan

OntarioMD advises keeping [a readable copy of the old system](https://www.ontariomd.ca/documents/emr%20data%20migration%20guide%20v2.1%20updated%202018.pdf) until you're satisfied that everything has moved. That covers months. Retention rules cover far longer, and they differ by province:

- **Ontario:** [10 years from the last entry](https://www.cpso.on.ca/physicians/policies-guidance/policies/medical-records-management) for adults. For children, 10 years after they turn 18.
- **British Columbia:** at least [16 years](https://www.cpsbc.ca/files/pdf/CPSBC-PS-Medical-Records-Management.pdf) from the last entry or the age of majority, whichever is later.

Take a baby born and seen once in 2026. In Ontario, that chart must last until 2054. In BC, where the age of majority is 19, it's 2061. No vendor contract runs that long. Export one PDF for each patient with attachments and the audit log, store two encrypted copies you control, and open a few every year to confirm they still work. Check your own college's rule before deleting anything.

## Will the federal bill make switching easier?

Perhaps, but don't wait for it. [Bill S-5](https://www.parl.ca/legisinfo/en/bill/45-1/s-5), the Connected Care for Canadians Act, would require health software to work with other systems and would prohibit vendors from blocking data. The Senate passed it on 26 May 2026. Parliament's page lists it as sent to the House of Commons health committee on 9 December 2026, so it isn't law yet. It would apply only in provinces and territories without a similar law of their own. Ask for the same rights in your contract today.

If you'd like help with testing, archiving or a multi-site plan, see how we work with [healthcare organizations](/industries/healthcare).

## Common questions

### How long does an EMR migration take?

One Doctors of BC document says [three to six months](https://www.doctorsofbc.ca/sites/default/files/dto_physicians_guide_to_emr_frequently_asked_questions_faqs.pdf) and another says [one to six](https://www.doctorsofbc.ca/sites/default/files/dto-guide-physicians_guide_to_electronic_medical_records_emr.pdf), depending on the practice and its data. OntarioMD reported an average of [160 days](https://www.ontariomd.ca/documents/news/nightingale%20faq%2014jul2016%20for%20website%20final3.pdf) in 2016, so plan for the longer end. Give most of that time to clean-up and test extracts, not the final load. A group with several sites should add a few weeks for each stage.

### Should we move everything, or only recent years?

Move all active patients, and at least the current problems, allergies, medications and immunizations for each. Older notes can arrive as one PDF. A [partial move](https://www.doctorsofbc.ca/sites/default/files/dto_emr_data_conversion_checklist.pdf.pdf), such as the past two years, can be simpler but leaves staff checking two systems.

### Who is responsible if records are lost?

Usually the physician or organization with custody of the records, not the vendor. Alberta's medical association says the physician is [solely responsible](https://www.albertadoctors.org/practice/emrs/data-migration-and-management/) for extraction, conversion and retention decisions. Keep your counts, samples and sign-offs. A [handover checklist](/insights/software-handover-checklist) helps you collect the rest.

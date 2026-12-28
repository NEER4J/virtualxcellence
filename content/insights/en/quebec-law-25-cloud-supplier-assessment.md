---
title: "Quebec Law 25: assessing a cloud supplier step by step"
description: Copy a completed privacy impact assessment for US-hosted support software, with the four factors in section 17, contract terms and reasons to say no.
topic: rules
only: en
published: 2026-12-24
query: Law 25 privacy impact assessment outside Quebec
page: /about/credentials
image: server-room-poster
advice: legal
takeaways:
  - Any place outside Quebec triggers the assessment, Ontario included. The law doesn't ban sending data out.
  - Four factors have to be weighed, namely how sensitive the information is, what it's for, how it's protected and the law where it's going.
  - If the assessment doesn't show adequate protection, the information can't go. A signed contract alone doesn't fix that.
  - Most of the risk in an ordinary support tool comes from what customers type or attach, so limit that first.
related:
  - canadian-data-residency-ai-models
  - data-breach-notification-canada
  - ai-vendor-evaluation-checklist
  - vendor-scoring-matrix
sources:
  - Légis Québec, Act respecting the protection of personal information in the private sector | https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1
  - Commission d'accès à l'information, guide to privacy impact assessments (French) | https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_EFVP.pdf
  - Légis Québec, full text of the act (PDF), including section 3.3 | https://www.legisquebec.gouv.qc.ca/en/pdf/cs/P-39.1.pdf
  - Google Cloud, Quebec Law 25 | https://cloud.google.com/security/compliance/quebeclaw25
  - US Department of Justice, CLOUD Act white paper | https://www.justice.gov/d9/press-releases/attachments/2019/04/10/department_of_justice_cloud_act_white_paper_2019_04_10_final_0.pdf
---

Before personal information leaves Quebec, your company has to complete a privacy impact assessment, decide whether the information would be adequately protected, and sign a written agreement that reflects the result. That applies to a cloud supplier in Texas and to one in Toronto. The effort should fit the risk, so an ordinary business tool needs only a short assessment. A finished example is below.

## What section 17 asks you to weigh

[Section 17 of Quebec's private-sector privacy act](https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1) names four factors to take into account in particular. It also applies when you hire someone outside Quebec to collect, use or keep the information for you, which describes nearly all hosted software. People call these rules "Law 25", after the 2021 law that rewrote the act. This requirement has been [in force since 22 September 2023](https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_EFVP.pdf).

| Factor in the act | Question to answer | Evidence that settles it |
| --- | --- | --- |
| How sensitive the information is | What would happen to a person if it leaked? | A list of fields, plus a sample of real records |
| What it will be used for | Does the supplier need all of it? Does it use any for its own purposes? | Contract terms on use, product settings, any AI training clause |
| The protection measures, including contract terms | Who can read it, and what stops everyone else? | Independent audit report, access settings, list of subcontractors |
| The law where it's going | Who could demand it there, and what rights would people have? | A short note from counsel, by country, and by state or province where it matters |

"Adequately protected" is judged [against generally recognized principles](https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1) for protecting personal information. We found no official score or list of approved places, so your reasons matter.

The French-language name for the assessment is *évaluation des facteurs relatifs à la vie privée*, or EFVP. The regulator, the Commission d'accès à l'information, publishes a [detailed guide](https://www.cai.gouv.qc.ca/uploads/pdfs/CAI_GU_EFVP.pdf). We only found it in French.

## When you need to do one

| Event | Assess? |
| --- | --- |
| New supplier that will hold personal information outside Quebec | Yes, before any data moves, including a trial with real data |
| Existing supplier moves hosting or support to another country | Yes. The fourth factor has changed |
| Same supplier, new purpose, such as an AI feature that reads tickets | Yes. Update the original and look again at purpose and sensitivity |
| Contract signed before September 2023, still sending data | Don't assume it's exempt. Do the assessment now and get advice on the past |
| Supplier hosts in Montreal but its support team in another province can open records | Treat it as yes |
| New or rebuilt system that handles personal information, hosted inside Quebec | Yes, under [section 3.3](https://www.legisquebec.gouv.qc.ca/en/pdf/cs/P-39.1.pdf), a separate rule for system projects. The outside-Quebec questions drop out |
| Trial with invented data only | No personal information, so no. Record that you checked |

Section 3.3 covers buying a system as well as building one, so new hosted software will often fall under both sections. We'd use one document for both. Section 3.3 adds two duties: [consult your person in charge of personal information](https://www.legisquebec.gouv.qc.ca/en/pdf/cs/P-39.1.pdf) from the start of the project, and make sure the system can give people their own data in a structured, common format. It also says the depth of the assessment should fit the sensitivity, purpose, quantity and spread of the information.

You also have to tell people, when you collect their information, that it [could be communicated outside Quebec](https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1). Check that your privacy notice says so before the assessment is signed.

## A completed example

The company and supplier here are invented. "Boréal Chauffage" services heating systems in Quebec, with 90 staff and 14,000 customers. It wants help desk software hosted in the United States.

**1. What and why.** Replace a shared mailbox with a ticket system. Owner: head of customer service. Alternative considered: a product hosted in Quebec, which has no phone integration.

**2. Information involved.** Name, address, phone, email, equipment and message history. Customers sometimes attach photos of their home, and a few mention illness when asking for an urgent visit.

**3. Where it goes.** Stored in Virginia, with a backup in Ohio. Support staff in Ireland can open an account when a ticket requires it. Three subcontractors: hosting, email delivery and error logging.

**4. The four factors**

| Factor | Finding | Before | Measure | After |
| --- | --- | --- | --- | --- |
| Sensitivity | Mostly contact details. Health remarks and home photos are the exception | Medium | Form tells customers not to send health details. Agents delete them on sight. Attachments removed after 90 days | Low |
| Purpose | Answering requests. The supplier's standard terms let it use tickets to improve its AI features | High | AI training switched off and excluded in the contract | Low |
| Protection | Encrypted in storage and transit. Current audit report. Access from Ireland isn't logged for customers | Medium | Two-step login for all agents. Supplier access only with our approval, and logged | Low |
| Law at destination | US authorities can require a provider under US jurisdiction to [produce data it controls, wherever stored](https://www.justice.gov/d9/press-releases/attachments/2019/04/10/department_of_justice_cloud_act_white_paper_2019_04_10_final_0.pdf). Privacy rights vary by state. Access from Ireland comes under EU privacy law | Medium | Supplier must tell us about a demand unless the law forbids it. We keep little worth demanding | Medium, accepted |

**5. Decision.** Approved with conditions. Protection is adequate because the information is mostly low in sensitivity, the supplier can't use it for itself, and access is restricted. A foreign demand remains possible. It's accepted because so little sensitive information is stored.

**6. Conditions before launch.** AI setting confirmed by screenshot, contract annex signed, customer notice updated, 90-day deletion tested, export of one customer's record tested.

**7. Sign-off.** Person in charge of personal information (consulted since the project began), head of customer service, date. Next review in 12 months, or sooner if hosting, subcontractors or purpose change.

Notice what lowered the risk: mostly settings, deletion rules and a sentence on a form. Only the last factor rests mainly on the contract, and it stayed at Medium.

### How to rate each factor

Use the same rule each time, so assessments can be compared:

- **High:** a leak or misuse could cause serious harm, and nothing specific prevents it.
- **Medium:** serious harm is unlikely, or it's possible but a measure limits it.
- **Low:** little harm is likely, and you have evidence that the measure works.

Any factor still at High after your measures means no. Two or more at Medium should go to someone more senior than the project owner.

## What to put in the agreement

The act wants the agreement to take account of the assessment and the measures you agreed to reduce its risks. A supplier's standard data terms, signed unread, won't show that. Attach an annex with:

- the purpose, the types of information and the places where it will be stored or opened
- a ban on any other use, with AI training named
- the security measures you relied on in the assessment
- a list of subcontractors, and notice before one is added or moved
- prompt notice of an incident, with a number of hours, so you can meet [your own duty to report](/insights/data-breach-notification-canada)
- your right to check, usually through an annual audit report
- return and deletion at the end, with written confirmation

Large suppliers may refuse to change their terms for you. Look for settings and contract options they already offer, and note in the assessment which ones you rely on. Google, for example, publishes [a page on Law 25](https://cloud.google.com/security/compliance/quebeclaw25) that says transfers aren't banned but need the assessment first. Pages like that help with evidence, but you still do the assessment.

## When to say no

- The supplier won't tell you which countries its support staff work from.
- It keeps the right to use your customers' information for its own products, and you can't switch that off.
- The information is highly sensitive, such as health files or biometric data, and the supplier can read it without your knowledge.
- Nobody can explain the law at the destination, and the data matters enough to need an answer.
- The tool only needs an order number, but the import takes the whole customer record. Fix the import first.

If you're assessing us or any technology supplier, ask for the same evidence. Our [credentials page](/about/credentials) lists what to request from us. For tools that send text to an AI model, start with [where Canadian data goes](/insights/canadian-data-residency-ai-models).

## Common questions

### Does Law 25 stop us from using US cloud software?

No. The act sets conditions, not a ban. You need the assessment, a conclusion that the information will be adequately protected, and a written agreement. If the assessment fails, you can change the setup, by removing fields or limiting access for example, and assess it again.

### Is hosting in Ontario outside Quebec?

Yes. The act speaks of communication outside Quebec, not outside Canada. An assessment for a Canadian destination can be shorter, because the legal setting is familiar and the federal privacy law may apply. You still have to do it and record it.

### Does Law 25 apply to companies outside Quebec?

It can, but the boundary isn't simple, and we haven't found one rule that settles every case. If you collect information from people in Quebec while doing business there, plan on it applying and ask a Quebec lawyer. Your Quebec clients may require it by contract in any case.

### Do we have to send the assessment to the regulator?

We found no general duty for a private company to file one. Keep it with the contract, dated and signed, so you can show how you reached your decision if the regulator or a client asks. Public bodies in Quebec work under a different act with rules of their own.

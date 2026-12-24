---
title: "Cyber insurance requirements in Canada: evidence checklist"
description: What Canadian cyber insurers ask, the proof to keep for each answer, a 90-day renewal countdown, and wording for controls that are half finished.
topic: security
published: 2026-12-24
query: cyber insurance requirements canada
page: /solutions/cybersecurity-resilience
image: paperwork
advice: legal
takeaways:
  - No national standard exists. Each insurer writes its own form, but the same five controls come up again and again.
  - Say yes only if it's true for every system the question names, on the day you sign, and you can show it.
  - A half-finished control needs a written note with what's covered, what isn't, and the date you'll finish.
  - Start 90 days out, so there's time for a real restore test and for the last few administrator accounts.
related:
  - mfa-for-employees-without-phones
  - ransomware-tabletop-exercise
  - data-breach-notification-canada
  - penetration-testing-cost-canada
sources:
  - Insurance Bureau of Canada, The Canadian Cyber Insurance Market (2026) | https://assets.ibc.ca/f/339220/x/18b488bdaf/the-canadian-cyber-insurance-market-2026.pdf
  - Beazley, Canadian information security application form | https://www.beazley.com/globalassets/product-documents/application/beazley-cyber-infosec-app-ca.pdf
  - Markel, Canadian cyber proposal form | https://content.markel.com/api/public/content/Markel-cyber-360-canada-proposal-form
  - Coalition, Information needed to quote a policy (US and Canada) | https://help.coalitioninc.com/hc/en-us/articles/7665931229851-Our-Application-What-information-do-I-need-to-quote-a-policy-with-Coalition
  - Civil Code of Québec, articles 2408 to 2411 and 2466 | https://www.legisquebec.gouv.qc.ca/en/pdf/cs/CCQ-1991.pdf
  - Canadian Centre for Cyber Security, Baseline controls for small and medium organizations | https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations
  - State of Indiana, Cyber insurance underwriting questions | https://www.in.gov/cybersecurity/education/cyber-law-and-insurance/cyber-insurance-toolkit/underwriting-security-controls-questions-resources/
---

Canada has no single list of cyber insurance requirements. Each insurer sets its own questions and can change them every year. The Insurance Bureau of Canada's 2026 report says insurers [typically expect](https://assets.ibc.ca/f/339220/x/18b488bdaf/the-canadian-cyber-insurance-market-2026.pdf) five things: multi-factor authentication (MFA), endpoint detection, secure backups, prompt patching and an incident response plan. Your job is to have them, and to be able to prove each one on the day you sign.

## What each question is really asking

The left column paraphrases questions that appear on real forms, including Canadian applications from [one insurer](https://www.beazley.com/globalassets/product-documents/application/beazley-cyber-infosec-app-ca.pdf) and [another](https://content.markel.com/api/public/content/Markel-cyber-360-canada-proposal-form), [a third's list for US and Canadian applicants](https://help.coalitioninc.com/hc/en-us/articles/7665931229851-Our-Application-What-information-do-I-need-to-quote-a-policy-with-Coalition) and [a US state's collection of underwriting questions](https://www.in.gov/cybersecurity/education/cyber-law-and-insurance/cyber-insurance-toolkit/underwriting-security-controls-questions-resources/). Yours will be worded differently, so match by meaning.

| The question | What it's really asking | Proof to keep, with a date on it | Who holds it |
| --- | --- | --- | --- |
| Is MFA required for email? | Can anyone reach a mailbox with only a password, from any device? | Policy export, plus a sign-in report filtered to password-only sign-ins | IT |
| Is MFA required for remote access? | Does that include remote desktop and your suppliers' support tools, as well as the VPN? | List of every way in, with a screenshot of the setting for each | IT or provider |
| Is MFA required for administrators? | Every administrator account, on servers, cloud, backups and network gear? | Export of administrator accounts with the method beside each | IT |
| Do you use endpoint detection (EDR)? | Is it on every computer and server, and who reacts at 2 a.m.? | Count of devices owned against devices reporting in; monitoring contract | IT or provider |
| Are backups offline or separated? | Could someone with your top administrator password delete them? | One-page diagram; proof that backups use different credentials | IT |
| Have you tested a restore? | Did a real system come back, and how long did it take? | Signed log: system, date, hours, result | IT |
| How fast do you patch critical flaws? | What do you achieve, not what does the policy say? | Monthly report with the slowest cases listed | IT or provider |
| Do you have an incident response plan? | Is it current, rehearsed and readable when email is down? | Plan with a version date; exercise score and action list | Risk or operations |
| Do you verify payment changes? | Does someone call a known number before bank details change? | Written procedure and two recent call-back records | Finance |
| Do you run unsupported software? | Which systems no longer get fixes, and what surrounds them? | Inventory with end-of-support dates and how each is isolated | IT |

Two of those lists show how specific this gets. One asks whether you've tested restoring key servers from backup in the last six months. Another asks whether you confirm transfer requests over $25,000 through a second channel, without saying in which currency.

A gap that's easy to miss in the MFA rows is staff who share terminals or have no phone. There are [workable methods for them](/insights/mfa-for-employees-without-phones), so don't write them off as an exception.

## When the honest answer is "partly"

Forms tend to offer two boxes. Use this rule:

> Tick **yes** only if it's true for every system the question names, on the date you sign, and you can show it within a day. Otherwise tick **no**, or leave it blank, and attach a note.

A good note has five parts: what's covered, what isn't, what protects the gap meanwhile, the finish date, and where the evidence is. For example:

> **Question 14, MFA for administrators.** In place for all 31 administrator accounts in Microsoft 365, the VPN and the backup system. Not yet in place on local administrator accounts for 3 of 19 servers (list attached). Those servers can be reached only from the office network. Completion: February 26, 2027. Evidence: account export dated January 11, 2027.

Send notes through your broker and ask for written confirmation that the insurer received them. If the wording is unclear, ask what it covers and keep the reply.

### Why precision matters

In a 2022 US case, a company answered yes to requiring MFA for administrative access. After a ransomware attack, its insurer said servers weren't covered by MFA and asked a court to cancel the US$1 million policy. The two sides [agreed to cancel it](https://www.insurancejournal.com/news/national/2022/08/30/682564.htm), with no cover left for past, present or future claims, according to press reports. No judge ruled on the point.

Quebec writes the duty into law. The Civil Code requires a client to [disclose known facts](https://www.legisquebec.gouv.qc.ca/en/pdf/cs/CCQ-1991.pdf) that could materially affect the premium, the assessment of the risk or the decision to insure (article 2408). A misstatement can let the insurer seek to void the contract (2410). For property and liability cover, it may pay only part of a claim instead, unless the client acted in bad faith or the insurer proves it would never have taken the risk (2411). Other provinces have their own statutes and case law, so ask your broker or lawyer which rules apply to you.

## The 90-day countdown

**Days 90 to 75: get the questions.** Ask your broker for the new form, last year's signed answers and any supplementary ransomware form. Name one owner for each question.

**Days 75 to 60: test, don't ask.** Have each owner produce the proof from the table above. No proof within two days counts as a gap. Mark every line green, amber or red.

**Days 60 to 30: close gaps in this order.**

1. MFA on email, remote access and administrator accounts.
2. One backup copy that your normal administrators can't delete.
3. A timed restore of one important system.
4. Endpoint detection on servers, then on everything else.
5. A short incident plan and [a two-hour rehearsal](/insights/ransomware-tabletop-exercise).

The first two are often changes to systems you already own rather than new purchases. If a new tool won't reach every machine before you sign, describe it as in progress.

**Days 30 to 14: submit.** Send answers, notes and a short cover letter on what improved this year. Ask your broker to approach more than one insurer. The Insurance Bureau's report describes a [more stable market](https://www.ibc.ca/news-insights/in-focus/canada-s-cyber-insurance-market-stabilizes-as-ai-enabled-risks-grow-more-complex) in which terms are tied more closely to the strength of your controls, so good evidence is worth showing around.

**Days 14 to 0: freeze and sign.** Re-run the MFA and endpoint reports on the day of signing. The officer who signs should read the answers beside whoever produced them. Save it all in one folder, with a printed copy.

**After renewal: report changes.** In Quebec, an insured must [promptly tell the insurer](https://www.legisquebec.gouv.qc.ca/en/pdf/cs/CCQ-1991.pdf) about changes in their control that raise the risk (article 2466). Elsewhere, read the policy's own clause. Buying another company, or moving systems to a new provider, is a reason to call.

## If you're far from ready

Use the federal [baseline controls](https://www.cyber.gc.ca/en/guidance/baseline-cyber-security-controls-small-and-medium-organizations) as your to-do list. They're written for organizations with fewer than 500 employees, and they cover written plans, offline copies and restore tests. The Insurance Bureau also has a [10-question self-assessment](https://www.ibc.ca/news-insights/in-focus/does-your-small-business-qualify-for-cyber-insurance) for small businesses. Neither one guarantees an offer.

Don't delay the application to look better, and don't let cover lapse while you finish. Ask instead whether the insurer will accept a dated plan, a higher deductible or a lower ransomware limit for now. If you need hands to close the gaps, our [cybersecurity and resilience work](/solutions/cybersecurity-resilience) covers backups, access and rehearsals.

## Common questions

### Is MFA required for cyber insurance in Canada?

We found no law that requires it for a policy. In practice insurers [typically expect it](https://assets.ibc.ca/f/339220/x/18b488bdaf/the-canadian-cyber-insurance-market-2026.pdf), and the forms above ask about email, remote access and administrator accounts separately. Ask your broker which insurers will consider a dated plan if yours isn't finished.

### Can a claim be denied over a wrong answer?

It can. In Quebec, a material misstatement can lead to a void contract or a reduced payment, depending on the facts. The answer elsewhere depends on the province and the policy. Correct a mistake as soon as you find it, in writing, through your broker, and don't wait for a claim.

### Who should sign the application?

An officer who can bind the company, after reading each answer with the person who holds the proof. IT shouldn't sign alone, because questions on payments, contracts and records sit outside its control. Your IT provider can supply evidence, but the statement is yours.

### Does the insurer choose who helps us after an attack?

It depends on the policy, so ask before renewal. Does it limit which lawyers and investigators it will pay for, and do you need consent before hiring one? If you want your existing provider approved, ask then, and write the claims number in your incident plan.

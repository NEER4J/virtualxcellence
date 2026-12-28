---
title: "MFA for employees without phones: options and rollout"
description: Choose a sign-in method for each type of worker without a phone, budget for keys and spares, and roll it out in six weeks without lockouts.
topic: security
published: 2026-12-24
query: mfa for employees without phones
page: /services/cybersecurity
advice: legal
image: warehouse-poster
takeaways:
  - Issue a physical security key to anyone without a phone, and make sure every person has two ways to sign in or a spare held at the help desk.
  - Microsoft stops delivering its own text and voice codes for most users from February 1, 2027, so desk phones and shared mobiles stop being a workaround.
  - A badge with a QR code and PIN is quick on shared tablets, but it doesn't count as multi-factor authentication.
  - Offer the phone app as a choice, never as the only route. British Columbia's guidance puts the cost of using a personal phone for work on the employer.
related:
  - cyber-insurance-requirements-canada
  - software-adoption-plan
  - ransomware-tabletop-exercise
sources:
  - Microsoft, Passkeys by default and retirement of SMS and voice authentication | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement
  - Microsoft, What happens when Microsoft-provided SMS and voice retire | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement-experience
  - Microsoft, Plan a phishing-resistant passwordless deployment | https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-deploy-phishing-resistant-passwordless-authentication
  - Microsoft, QR code authentication method | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-qr-code
  - Canadian Centre for Cyber Security, Multi-factor authentication (ITSAP.30.030) | https://www.cyber.gc.ca/en/guidance/secure-your-accounts-and-devices-multi-factor-authentication-itsap30030
  - CISA, Implementing phishing-resistant MFA | https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf
  - Province of British Columbia, Employment Standards Act section 21 | https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/forms-resources/igm/esa-part-3-section-21
---

Give each person without a phone a small USB or tap-to-sign-in security key that you buy and own, and keep a spare within reach of every shift. Use the same keys on shared computers. Leave the phone app as an option for people who prefer it. Don't build the plan on texts or calls to a desk phone: Microsoft starts closing that route in February 2027.

## Check first whether February 2027 affects you

Perhaps your workaround is a code sent to a supervisor's mobile, or a call to a desk phone. If you use Microsoft 365, that has an end date. [Microsoft will retire its own text and voice delivery](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement) from February 1, 2027 for all users except Global Administrators and external users, who follow from July 1, 2027. Those are the days the rollout starts. Microsoft says it can't tell each organization its exact date, so be ready by the first one.

Anyone whose only second step is a text or call will be [stopped at sign-in until they register a passkey](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement-experience), the login method that lives on a phone, computer or security key. Someone at a shared terminal with no phone and no key may have nowhere to put one. Ask IT this week for a list of accounts with text or voice as the only method.

You can keep texts and calls by [paying a telephony provider](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement) through Microsoft's store, but you'd be paying to keep the weakest option. The US cyber agency says text and voice codes should be [a last resort](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf).

## Pick the method by type of worker

| Worker | Give them | Spare | When it's lost |
| --- | --- | --- | --- |
| Office staff with their own laptop | The laptop's built-in face, fingerprint or PIN sign-in, plus one key | The key | Sign in with the other method, then replace |
| Plant, store or ward staff on shared terminals | One key with a PIN | Sealed spares held by the shift lead or help desk | Cancel the lost key and issue a spare the same shift |
| Contractors and seasonal staff | A key on loan, returned with the badge | Shared pool | Cancel it. Reset returned keys before reuse, and give every account an end date |
| Remote staff | Two keys, stored apart | The second key at home | Use the second key while a new one ships |
| Administrators | Two keys, with text and app prompts turned off | The second key in a safe | A second administrator resets it, never the help desk |

Two details decide most of this table. Windows' built-in sign-in is tied to one machine and [supports at most 10 people per device](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq); above that, Microsoft recommends security keys. Its newer [passkeys saved on a Windows PC](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-authentication-entra-passkeys-on-windows) can suit a few people who always use the same terminal, but they don't follow anyone to another machine. Microsoft also advises that people have [at least two methods registered](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-deploy-phishing-resistant-passwordless-authentication), so losing one doesn't lock them out.

This approach also works at scale. The US Department of Agriculture had seasonal workers who weren't eligible for its smart cards and lab staff whose cards couldn't survive decontamination. It moved to security keys and Windows' built-in sign-in, and had [about 40,000 people registered](https://www.cisa.gov/resources-tools/resources/phishing-resistant-multi-factor-authentication-mfa-success-story-usdas-fast-identity-online-fido) when the case study was published in 2024.

### Two alternatives that disappoint

- **A QR code badge and PIN.** It's fast on shared phones and tablets, but [Microsoft classes it as a single factor](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-qr-code) and it only works on iOS, iPadOS and Android. Limit it to managed devices on your own network, and don't call it MFA on an insurance form.
- **A code-generating fob.** It needs no phone, but people can be tricked into typing the code into a fake page. In Microsoft's system, [hardware fobs are still in preview](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-manage-oath-tokens) as of December 2026.

## Work out the budget

Use this formula:

**First-year cost = keys + enrolment time + replacements**

- Keys = (people × keys each + 10% spares) × price per key
- Enrolment = people × minutes × hourly cost, for staff and for IT
- Replacements = expected losses × (key price + help desk time)

For a price anchor, one maker lists its basic key at [US$29](https://www.yubico.com/product/security-key-nfc-by-yubico-black/) as of December 2026. The example below assumes C$42 delivered.

**Example: 120 plant staff on shared terminals (invented numbers)**

| Line | Sum | Cost |
| --- | --- | --- |
| Keys, two each plus 10% | 264 × C$42 | C$11,088 |
| Staff time | 120 × 30 minutes × C$35 | C$2,100 |
| IT time, groups of six | 20 sessions × 1 hour × C$55 | C$1,100 |
| Ten lost keys | 10 × (C$42 + 30 minutes at C$55) | C$695 |
| **Total** | | **C$14,983, or C$125 a person** |

One key each and a 20% shared pool cuts the keys line to C$6,048. That's reasonable where a supervisor with spares is on every shift, and it matches the Canadian Centre for Cyber Security's advice to have [spare tokens handed out by a help desk](https://www.cyber.gc.ca/en/guidance/secure-your-accounts-and-devices-multi-factor-authentication-itsap30030). Buy two each where people work alone or overnight.

Before ordering, plug a sample key into one of every terminal type. The usual blockers are locked USB ports, the wrong connector, thin clients that don't pass the key through, and old software that only accepts a password.

## Roll it out in six weeks

1. **Week 1: count.** Sort every account by the worker types above. List shared logins such as "warehouse1", because a key belongs to a person and those logins must go.
2. **Week 2: test and write.** Try keys on each terminal. Write the lost-key steps on one page.
3. **Week 3: administrators first.** Give them two keys each. Set up [two or more emergency accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) and lock their keys in separate places.
4. **Week 4: one shift, one site.** Enrol at the start of a shift, and time it. Your real minutes replace the guess in the budget.
5. **Week 5: everyone else.** Enrol in groups of six. In Microsoft's system, a [Temporary Access Pass](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass) gets a person in for the first time. If it's single-use, they have 10 minutes from signing in with it to register the key, so have the key in hand first.
6. **Week 6: enforce.** Remove text and voice, and give any exception an owner and an end date.

A six-week plan started on December 24, 2026 ends on February 4, 2027, after the change begins. If you use Microsoft 365, move anyone who relies only on texts or calls to the front of the queue. For the habits side of the change, borrow from our [60-day plan for getting staff to use new software](/insights/software-adoption-plan).

## Make the lost-key process hard to fool

In October 2026 the Canadian Centre for Cyber Security warned of [callers posing as IT staff](https://www.cyber.gc.ca/en/alerts-advisories/al26-028-ongoing-help-desk-voice-phishing-campaign-targeting-canadian-organizations) who claim a passkey or MFA change is urgent, and it recommends stronger checks before any reset. So:

1. Cancel the lost key as soon as it's reported.
2. Confirm the person face to face, or through their supervisor on a number you already hold. Never use a number the caller gives you.
3. Hand over a spare and register it while they're with you.
4. Record who, when and which key.

## What to tell staff who won't use their own phone

They may have a point about cost. British Columbia bars employers from making staff pay business costs, and provincial guidance says [the cost of using a cell phone for business is the employer's](https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/forms-resources/igm/esa-part-3-section-21). That rule is about who pays, not whether you may ask someone to install an app. We haven't confirmed the position in other provinces, so check yours and any collective agreement. A free key avoids the argument. You can adapt this wording:

> From [date] you'll need a second step to sign in. Pick one: a security key we give you at no cost, or the authenticator app on your own phone. Either is fine, and you don't have to give a reason. If you choose the app, we'll show you what it does and doesn't report to us. If you lose a key, tell your supervisor right away. You won't be charged for it.

Check that last promise with HR first, and be exact about the app. Microsoft says its authenticator uses location only to [work out the country, which it reports to your administrator](https://support.microsoft.com/en-us/authenticator/microsoft-authenticator-faqs), and doesn't store coordinates.

If you want help sorting accounts or testing terminals, that's part of our [cybersecurity service](/services/cybersecurity). Keep the enrolment report either way, because [insurers often ask for proof](/insights/cyber-insurance-requirements-canada).

## Common questions

### What is phishing-resistant MFA?

It's a second step that can't be handed to a fake website. A security key checks the real site's address before it responds, so a copycat page gets nothing useful. A code from a text, app or fob can be read out or typed into the wrong page. Give administrators, finance and remote staff the resistant kind first.

### Can several people share one security key?

No. A shared key removes the record of who did what, and one lost key locks out everyone. Several people can share a computer, each with their own key and PIN. If cost is the worry, share the spares rather than the keys.

### Do we need MFA if staff only sign in from inside the building?

Usually yes for email and anything reachable from the internet, because a stolen password works from anywhere. For a terminal that reaches only one internal system, a managed device on a restricted network can be a reasonable interim measure. Write down the reason and a review date.

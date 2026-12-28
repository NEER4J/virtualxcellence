---
title: Software handover checklist when you change vendors
description: A software handover checklist in order of risk, with proof and a deadline for each item, a pass or fail test, and steps if the old vendor won't help.
topic: software
published: 2026-12-24
query: software handover checklist
page: /services/development
image: pair
takeaways:
  - Work in order of what can lock you out. Accounts first, then signed papers, then code and data, then know-how.
  - The handover is complete when a new developer builds and deploys the system from the repository and documents alone.
  - Moving a repository doesn't cut off the old vendor. Its deploy keys keep working until you delete them.
  - Plan four weeks of overlap, and tie the last payment to the test rather than to a date.
related:
  - who-owns-outsourced-source-code-canada
  - software-maintenance-cost
  - rewrite-vs-modernize-legacy-application
sources:
  - GitHub Docs, Transferring a repository | https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository
  - GitHub Docs, Managing deploy keys | https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - OWASP, Secrets Management Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
  - AWS, Transfer your AWS account to another person or business | https://repost.aws/knowledge-center/transfer-aws-account
  - CIRA, Support for .CA domains | https://www.cira.ca/en/support/
  - Apple, App transfer criteria | https://developer.apple.com/help/app-store-connect/transfer-an-app/app-transfer-criteria/
  - Google, Transfer apps to a different developer account | https://support.google.com/googleplay/android-developer/answer/6230247?hl=en
  - Government of Canada, Bankruptcy and Insolvency Act, section 72.1 | https://laws-lois.justice.gc.ca/eng/acts/b-3/FullText.html
  - Virginia IT Agency, Guidance on source code escrow | https://www.vita.virginia.gov/media/vitavirginiagov/supply-chain/pdf/Guidance-on-Source-Code-Escrow-2025-02-27.pdf
advice: legal
---

A software handover is finished when a developer who has never spoken to your old vendor can build, test and deploy the system from the repository and documents alone. Secure the accounts that could lock you out first, then signed ownership papers, code, data and secrets, and leave know-how for last. Allow four weeks and, if your contract lets you, hold back a payment until that test passes.

## Before you give notice, find out what you control

Do this quietly, ideally a week before the conversation. For each account below, answer one question: if the vendor stopped replying tomorrow, could someone on your payroll sign in and reset the password?

Log in yourself. "It's all in your name" isn't evidence. Where the answer is no, move that item first, while everyone is on good terms.

## The checklist, in order of risk

Copy these tables into a spreadsheet and add a name to every row. "Day" counts from the day notice is given.

### First: what can lock you out

| Item | Who does it | Proof | By |
| --- | --- | --- | --- |
| Domain name and DNS | Your IT lead | Your organization is the registrant and you can edit a record | Day 2 |
| Cloud or hosting account | Your IT lead | You hold the top-level login, and billing is on your card | Day 3 |
| Code repository | Old vendor | It sits in your organization's account, with full history | Day 3 |
| Backups | Your IT lead | A copy in an account the vendor can't reach, restored once | Day 5 |
| App store listings | Old vendor | The app shows in your own developer account | Day 10 |
| Payment, email and map services | Finance and IT | Contracts and bills in your name | Day 10 |

A few details save time here:

- **Domains.** For .ca names, CIRA [doesn't make changes itself](https://www.cira.ca/en/support/). The change of registrant goes through the registrar, so you need to know which one it is and who holds the login.
- **Cloud.** To hand over a standalone AWS account, the current holder [asks AWS Sales for a transfer through a form](https://repost.aws/knowledge-center/transfer-aws-account), removes the two-step login device tied to the root user, then replaces the root email and password with yours. Send the form on day 1, because AWS has to reply. Use a shared mailbox, not one person's address.
- **Apps.** Apple only transfers an app that has [had at least one version released](https://developer.apple.com/help/app-store-connect/transfer-an-app/app-transfer-criteria/). Google Play moves [users, ratings and statistics](https://support.google.com/googleplay/android-developer/answer/6230247?hl=en), but not test groups or past earnings reports, so download those first.

### Second: what can stop you building or selling

| Item | Who does it | Proof | By |
| --- | --- | --- | --- |
| Copyright assignment | Old vendor | Signed paper naming the repository and version | Day 7 |
| Moral rights waivers | Old vendor's staff | One signature per author | Day 14 |
| Reused code and open-source list | Old vendor | List with versions and licences | Day 10 |
| Build and deploy scripts | Old vendor | New developer runs them without help | Day 14 |
| Data export and data model | Old vendor | Row counts match the live system | Day 14 |
| Settings and secrets list | Old vendor | Every key named, with where it's used | Day 10 |

A paid invoice doesn't replace the first two rows. [Who owns outsourced code in Canada](/insights/who-owns-outsourced-source-code-canada) explains what each must say.

### Third: what will slow you down

| Item | Who does it | Proof | By |
| --- | --- | --- | --- |
| System diagram and list of connections | Old vendor | New developer can explain it back to you | Day 14 |
| Routine jobs and their dates | Old vendor | Calendar with certificate, licence and batch dates | Day 14 |
| Known faults and unfinished work | Old vendor | Ticket list exported, not a login to their tool | Day 14 |
| Reasons behind odd decisions | Old vendor | Recorded walk-through of the five riskiest parts | Day 21 |
| Support history | Old vendor | Last 12 months of incidents and fixes | Day 21 |

## The pass or fail test

Give a developer from the new team a clean laptop, access to the repository and the documents. The old vendor may not be contacted. The developer must:

1. Build the software from the repository.
2. Run the automated tests, or follow the written manual ones.
3. Create a working copy with test data.
4. Change one visible word on a screen.
5. Deploy that change to a test environment.
6. Undo the deployment.
7. Restore last night's backup into a separate database.
8. Point to where an error from step 5 would have been logged.

Any step that needs a message to the old vendor is a fail for that step. Fix the document, not just the problem, and run the step again. If the whole test takes more than two working days, the documents aren't good enough yet. If it can't be passed at all, decide [whether to rewrite or modernize the application](/insights/rewrite-vs-modernize-legacy-application).

## A four-week overlap

| Week | Old vendor | New team | You |
| --- | --- | --- | --- |
| 1 | Moves accounts, lists secrets | Reads the code, writes questions | Confirm every login yourself |
| 2 | Delivers papers, scripts and data model | Attempts the test, logs each failure | Chase signatures |
| 3 | Fixes gaps, records walk-throughs | Makes a small live release while the old vendor watches | Approve the release |
| 4 | Answers questions only | Repeats the test alone, takes support calls | Sign off, rotate secrets, release the holdback |

Avoid new features during these weeks. For a small website, two weeks can do. For a system with several integrations or no automated tests, plan six to eight. In the final week, agree the [yearly maintenance budget](/insights/software-maintenance-cost) with the new team.

## Which passwords and keys to change

If your code is on GitHub, webhooks, secrets and deploy keys [stay with a repository after a transfer](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository), and a deploy key [stays active even when the person who created it is removed](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys). So moving a repository doesn't close the door, and neither does changing personal passwords.

Change these on the last day, in this order. If the parting is hostile, do it as soon as you have copies of everything.

1. Cloud top-level login, and every cloud access key.
2. Repository deploy keys, tokens and webhooks.
3. Database passwords.
4. Keys for payments, email, SMS and maps.
5. Encryption and token-signing keys. Plan these, because users may be signed out and stored data may need re-encrypting.
6. Remote access, shared mailboxes and chat channels.

To avoid an outage, create the new key, switch the software to it, check that it works, then revoke the old one. Replace any password that was ever saved in the code, even if it was deleted later, because old versions keep it. [OWASP's advice](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) for an exposed secret is to revoke and replace it immediately.

## Tie money to the result

A holdback only works if your contract allows it. Check before you withhold anything, because an unpaid valid invoice gives the vendor a reason to stop. If there's no such clause, offer a short paid handover job, with payment due when the test passes.

To size it, estimate what the gap would cost you: **days a new developer would need to work it out alone × daily rate**. For example, 15 days at $1,000 is a $15,000 holdback.

For your next contract, ask for the handover duty, the price of exit help and the ownership terms before work starts. Settle it early with any [software development partner](/services/development).

## If the vendor is hostile or insolvent

**Hostile.** Copy everything you can lawfully reach, today: code, database, files, tickets and email. Don't use logins you weren't given, since that can put you in the wrong. Then write to a director, not the project manager, with a short dated list and an offer to pay for the time. If there's no reply within a week, bring in a lawyer. Have the new team check whether the live system can be rebuilt from what you hold.

**Insolvent.** Contact the trustee or receiver in writing straight away, with your contract and a list of what's yours. In a bankruptcy, section 72.1 of Canada's [Bankruptcy and Insolvency Act](https://laws-lois.justice.gc.ca/eng/acts/b-3/FullText.html) lets a licensee keep using licensed intellectual property after a trustee disclaims the agreement or sells the rights, as long as the licensee keeps meeting its own obligations. That protects a right to use the software. It doesn't put the source code in your hands, which is why the first table matters. Get a lawyer involved early.

If the product is licensed rather than owned, look for an escrow clause. One US example, [Virginia's state guidance](https://www.vita.virginia.gov/media/vitavirginiagov/supply-chain/pdf/Guidance-on-Source-Code-Escrow-2025-02-27.pdf), suggests having the code released after 60 days of missed support or on bankruptcy, and testing that the deposit compiles.

## Common questions

### How long does a software handover take?

About four weeks for a typical business application with a cooperative vendor. Two may do for a small site, and six to eight is safer where there are several integrations, no automated tests or a single developer who knows everything. Account transfers and signatures usually set the pace, so start those first.

### Who should own the repository and cloud accounts?

You should, from the first day of any project. The vendor's people get named access that you can remove. Keep at least two of your own staff as administrators, and use a shared mailbox for the top-level login.

### Should the old vendor keep access afterwards?

No standing access. If you've agreed to a few weeks of questions by email, that needs no login. If they must look at something live, give one named person a temporary account with an end date and remove it that day. Record who had access and when it ended.

### What if there are no documents at all?

Have the vendor record screen walk-throughs of setup, deployment, routine jobs and the riskiest code while they're still paid to help. Then ask the new team to write the documents from those recordings and correct them during the test.

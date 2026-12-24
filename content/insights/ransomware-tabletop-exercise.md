---
title: "Ransomware tabletop exercise: a two-hour script"
description: A script you can read aloud to executives, with five timed events, questions by role, good answers, a scoring sheet and a one-page action log.
topic: security
published: 2026-12-24
query: ransomware tabletop exercise
page: /solutions/cybersecurity-resilience
image: boardroom-poster
takeaways:
  - Two hours, eight people, five events and one page of actions are enough for a first exercise. You don't need a security team to run it.
  - The person who runs IT should play, not facilitate. Choose a facilitator who won't be needed in a real incident.
  - Test decisions rather than technology. Find out who can shut systems down, who can approve a payment and who speaks for the company.
  - The exercise counts only when every gap has a name and a date beside it.
related:
  - data-breach-notification-canada
  - ransomware-recovery-time
  - how-to-set-rto-and-rpo
  - cyber-insurance-requirements-canada
sources:
  - NIST, Guide to Test, Training and Exercise Programs (SP 800-84) | https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-84.pdf
  - Canadian Centre for Cyber Security, Ransomware playbook (ITSM.00.099) | https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099
  - Canadian Centre for Cyber Security, How to prevent and recover from ransomware (ITSAP.00.099) | https://www.cyber.gc.ca/en/guidance/ransomware-how-prevent-and-recover-itsap00099
  - Canadian Centre for Cyber Security, Developing your incident response plan (ITSAP.40.003) | https://www.cyber.gc.ca/en/guidance/developing-your-incident-response-plan-itsap40003
  - Office of the Privacy Commissioner of Canada, Mandatory reporting of breaches | https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/privacy-breaches-at-your-business/gd_pb_201810/
  - CISA, Tabletop exercise package documents | https://www.cisa.gov/resources-tools/resources/ctep-package-documents
---

Put your executives around a table, read them a ransomware story in five parts, and make them decide what to do after each one. The script below is timed for two hours, including the debrief, and needs no security team. NIST puts a typical tabletop exercise at [two to eight hours](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-84.pdf), so this is the short form, meant for a first attempt.

## Set it up a week ahead

**Invite these eight people:** the chief executive or a deputy, finance, legal or privacy, operations, communications or HR, IT, your outside IT provider if you have one, and a note-taker.

**Pick the facilitator with care.** NIST separates the person who [leads the discussion from the one who records it](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-84.pdf). Yours should be neither the head of IT nor the chief executive. A project manager, an internal auditor or a board member works well.

**Print these:** the incident plan, contact list, insurance policy and backup schedule. If one is missing, note it as gap number one and carry on. You don't need a finished plan to start.

**Tell people it's happening.** Share the date and the purpose, but not the story. Nothing technical is switched off or tested.

Change the names, days and sums in the script to fit your company. The details below describe an invented distributor with two warehouses and 200 staff.

## The script

| Clock | Part | Minutes |
| --- | --- | --- |
| 0:00 | Opening | 10 |
| 0:10 | Event 1: files won't open | 16 |
| 0:26 | Event 2: email is gone | 16 |
| 0:42 | Event 3: stolen data appears | 16 |
| 0:58 | Event 4: the demand | 16 |
| 1:14 | Event 5: turning things back on | 16 |
| 1:30 | Debrief and scoring | 15 |
| 1:45 | Action log | 15 |

For each event, read for one minute, discuss for 12, and spend three on the note-taker reading back the decisions. If the room gets stuck, say: "Nobody else is coming. What do you do?"

### 0:00 Opening

> "This is a practice. Nobody is being graded, and the story isn't about anyone's work. Answer with what we would do today, not what we should have. If you don't know who decides, say so, because that's what we're here to find. Phones away, please, except to look up a real number."

### 0:10 Event 1: Monday, 6:40 a.m.

> "A shift lead at the main warehouse can't open the pick list. File names have changed. A second warehouse calls with the same problem. Two servers show a note that says our files are locked."

- **Operations:** Can we ship today without the system, and who tells drivers?
- **IT:** Who has the authority to disconnect everything, right now, without a meeting?
- **Listen for:** one named person and a deputy. Affected machines are cut off from the network but [not powered down](https://www.cyber.gc.ca/en/guidance/ransomware-how-prevent-and-recover-itsap00099), so evidence survives. Someone starts a written log.

### 0:26 Event 2: Monday, 8:30 a.m.

> "Email and the phone directory are offline. Staff are texting each other. A customer has posted that our ordering site is down. IT says the attackers may still be able to read our messages."

- **Communications:** How do we reach every employee in the next hour, and what do we say?
- **Finance:** Payroll runs on Thursday. How do people get paid?
- **Listen for:** a printed or offline contact list, and [a channel outside the company network](https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099). One spokesperson. A holding statement that says what's known and when the next update comes. A payroll fallback the bank has already agreed to.

### 0:42 Event 3: Monday, 2:00 p.m.

> "The attackers have published a sample: 30 employee files with bank details, and a customer list with birth dates. The people live in Ontario, Quebec and Alberta."

- **Legal or privacy:** Which regulators do we tell, and when does the clock start?
- **HR:** What do we tell the 30 employees, and today or tomorrow?
- **Listen for:** federal reporting [as soon as feasible](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/privacy-breaches-at-your-business/gd_pb_201810/) where there's a real risk of significant harm. Quebec and Alberta each have their own regulator. Someone points out that staff files can fall under different rules from customer files. Nobody proposes to wait for a full investigation. [The duties by province](/insights/data-breach-notification-canada) are worth printing for this event.

### 0:58 Event 4: Tuesday, 9:00 a.m.

> "They want C$900,000 in cryptocurrency within 48 hours. The backups we keep online have been deleted. The offline copy is nine days old."

- **Finance:** Who can approve a payment, who must be asked, and who must not decide alone?
- **Operations:** What would nine lost days of orders, receipts and invoices cost us?
- **Legal:** Whom do we call before anyone replies to the attackers?
- **Listen for:** police, insurer and lawyer before any contact. The federal cyber centre leaves the decision to you, but warns that paying [doesn't guarantee you'll get your data back](https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099) and could break laws on sanctions, terrorism or money laundering. A good room says how it would decide, even if it doesn't agree.

### 1:14 Event 5: Wednesday, 2:00 p.m.

> "IT can restore one system tonight and one more each day. It's fairly sure, not certain, that the intruders are out. Our largest customer wants written confirmation that it's safe to reconnect. A reporter is on the line."

- **Operations:** Which system comes first, second and third?
- **Communications and legal:** What can we truthfully write to that customer?
- **Listen for:** an order agreed by the business, not by IT. No promise that "no data was affected". A check that restored systems are clean before they go live. If the order causes an argument, you need [recovery targets for each system](/insights/how-to-set-rto-and-rpo).

## Score it together

Ask the room to agree on one number per line. Disagreement is a finding in itself.

| Did we have... | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Someone who can order a shutdown | Nobody knew | One person, no deputy | Person and deputy |
| A way to reach staff without email | None | Partial or outdated list | Offline and current |
| The right regulators and timing | Didn't know | Knew some | Listed with contacts |
| A way to decide on paying | Argued | Knew who decides | Who, how, and whom to call first |
| A backup out of the attackers' reach | No | Yes, never restored | Yes, restored this year |
| An agreed restore order | None | IT's guess | Agreed by the business |
| Payroll and supplier payments | No fallback | An idea | Tested |
| One voice outside | Several | One, unprepared | One, with a draft statement |

**12 to 16:** repeat in a year with a harder story. **7 to 11:** fix the zeros and repeat in six months. **6 or less:** fix the first three lines within 30 days, then run it again within three months.

## Finish with a one-page action log

Don't let people leave until each zero has an owner who's in the room. Seven actions are plenty.

| Gap | Action | Owner | Due | Proof it's done |
| --- | --- | --- | --- | --- |
| No deputy for shutdown | Name one and sign the authority | Chief executive | January 15 | Signed page in the plan |
| Contact list is in email only | Print it and give eight people a copy | HR | January 12 | Copies handed out |
| Outside help needs a purchase order | Approve a firm and a spending limit in advance | Finance | January 29 | Signed agreement |
| *Your next gap* | | | | |

The third row reflects federal advice to arrange [authorization for outside help before you need it](https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099).

Within a week, send a two-page record: date, attendees, story, scores, actions. NIST calls this an after-action report. Ask your lawyer first how widely to share it, because it lists your weak points. A clean copy is also [good evidence for an insurance renewal](/insights/cyber-insurance-requirements-canada).

Check the log at 30 and 60 days. If people were surprised by how long restoring took in event 5, walk them through [a realistic recovery timeline](/insights/ransomware-recovery-time).

## When this isn't the right exercise

Two hours of talking won't prove that backups restore or that alerts reach anyone. Test those separately. Teams that already do this yearly should move to a longer format, such as [the free packages from the US cyber agency](https://www.cisa.gov/resources-tools/resources/ctep-package-documents). If you'd rather have someone outside run it, our [cybersecurity and resilience team](/solutions/cybersecurity-resilience) can facilitate.

## Common questions

### How often should you run a tabletop exercise?

Once a year at least. The Canadian Centre for Cyber Security advises [testing and revising your incident response plan annually](https://www.cyber.gc.ca/en/guidance/developing-your-incident-response-plan-itsap40003). Run another after a big change, such as a merger, a new core system, a new IT provider or a real incident.

### Do we need an outside facilitator?

Not for the first one. An outsider helps when executives won't disagree in front of the boss, when the board wants an independent view, or when the last exercise was too easy. Whoever runs it should read your incident plan first.

### What should executives be asked?

Ask only what nobody below them can settle: who may stop the business, who decides on a payment, what customers and staff are told, and which system matters most. Technical questions let the room hand the problem back to IT.

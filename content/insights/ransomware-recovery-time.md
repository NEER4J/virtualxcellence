---
title: How long does ransomware recovery take? Plan by week
description: Why published recovery times disagree, what to restore in which week, a formula for your own restore time, and how to run payroll and orders by hand.
topic: security
published: 2026-12-24
query: how long does it take to recover from ransomware
page: /solutions/cybersecurity-resilience
image: datacentre
takeaways:
  - Plan for three weeks of disruption. Just over half of organizations report being back within a week, but the average is 2.8 weeks and the slow cases run past six.
  - Restore in this order. Logins and admin accounts, then the network, then payroll, finance and orders, then everything else.
  - Your own estimate is data size divided by the restore speed you have tested, plus rebuild time, plus checking time.
  - Prepare manual versions of payroll, orders and supplier payments now, and keep them somewhere that doesn't need your network.
related:
  - how-to-set-rto-and-rpo
  - ransomware-tabletop-exercise
  - data-breach-notification-canada
  - cyber-insurance-requirements-canada
sources:
  - Sophos, State of Ransomware 2026 press release | https://www.sophos.com/en-us/press/press-releases/2026/07/79-percent-ransomware-attacks-originate-from-compromised-identities
  - Rubrik Zero Labs, November Threat Rundown (summary of its 2026 ransomware report) | https://zerolabs.rubrik.com/blog/november-threat-rundown-autonomous-incursions-hypervisor-subversion-and-6b-heist
  - Canadian Centre for Cyber Security, Ransomware playbook (ITSM.00.099) | https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099
  - NIST, SP 800-61 Revision 3 (April 2025) | https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r3.pdf
  - CISA, StopRansomware Guide | https://www.cisa.gov/stopransomware/ransomware-guide
  - British Library, Learning lessons from the cyber-attack (March 2024) | https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf/
---

Plan for three weeks before the business runs normally, with the first critical systems back in the second week. In [a 2026 survey](https://www.sophos.com/en-us/press/press-releases/2026/07/79-percent-ransomware-attacks-originate-from-compromised-identities), 55% of organizations said they recovered within a week, yet the average was 2.8 weeks. In [one vendor's own cases](https://zerolabs.rubrik.com/blog/november-threat-rundown-autonomous-incursions-hypervisor-subversion-and-6b-heist), more than a quarter took over six. Size your cash, staffing and manual workarounds for three weeks, then ask what would break at six.

## Why the published numbers disagree

Each study measures different companies with a different clock. Put side by side, they're closer than the headlines suggest.

| Source | Who was measured | What counts as "recovered" | Result |
| --- | --- | --- | --- |
| [Sophos survey, 2026](https://www.sophos.com/en-us/press/press-releases/2026/07/79-percent-ransomware-attacks-originate-from-compromised-identities) | 2,158 IT and security leaders hit in the past year, in 17 countries | They say they had fully recovered | 55% within a week, 16% within a day; [average 2.8 weeks](https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-retail-2026) |
| [Rubrik cases, 2026](https://zerolabs.rubrik.com/blog/november-threat-rundown-autonomous-incursions-hypervisor-subversion-and-6b-heist) | Organizations that asked this vendor for recovery help | From the start of recovery work to being recovered | Median 20 days; 32% within two weeks, 28% over six weeks |
| [Coveware cases, 2022](https://www.coveware.com/blog/2022/10/26/q3-2022-quarterly-report) | Clients of a ransomware response firm | Any disruption at all, not a full stop | About 25 days on average |
| [British Library](https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf/) | One national library, attacked in October 2023 | Services back for readers | Searchable catalogue in January 2024; [some services still being restored in November 2025](https://www.bl.uk/stories/news/restoring-our-services-november-2025-update) |

Three things explain most of the gap:

- **Who's asked.** A survey includes companies that shrugged off a small attack. A recovery firm mostly sees those that couldn't cope alone, so its cases are probably harder.
- **When the clock starts.** Rubrik's full report counts from the start of recovery work. Days spent on investigation before that come on top.
- **Average or middle.** Half the survey is back in a week, but a long tail pulls the average up to 2.8 weeks, which is about 20 days. If you're the one writing the plan, the tail is the part to worry about.

The first three come from companies that sell security, backup or recovery services. The British Library published its own review.

## Week by week: what comes back, and in what order

Restore in order of dependency, not in order of who's shouting. Nothing works until people can log in safely.

| When | Goal | What happens |
| --- | --- | --- |
| Days 1 to 3 | Stop the spread | Disconnect systems, keep evidence, call your insurer, lawyer and police, find out which backups survived |
| Days 3 to 7 | Safe logins and a clean network | Rebuild the directory and admin accounts, multi-factor sign-in, a separate clean network, a few clean laptops |
| Week 2 | Core systems | Payroll, finance, orders, phones and email, each scanned before it's connected |
| Weeks 3 and 4 | The rest | File shares, reporting, department tools; typing in the paper backlog |
| Week 5 on | What can't be restored | Old software that won't run on the rebuilt network, plus permanent fixes |

CISA says to rank systems by [health and safety, revenue and other critical services, including what they depend on](https://www.cisa.gov/stopransomware/ransomware-guide). For Windows networks, Microsoft's guide starts by restoring [one domain controller per domain from a trusted backup](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-perform-initial-recovery), then resetting privileged passwords. NIST says to [check restored systems for signs of compromise and fix the root cause](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r3.pdf) before anyone uses them again.

One trap in the first week: resetting every password at once can lock you out of your own backups. The Canadian Centre for Cyber Security says to [leave alone any credentials the restore depends on](https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099). Change those last.

## Work out your own number

**Hours to restore a system = (data in GB ÷ tested restore speed in GB per hour) + rebuild hours + checking hours**

Use a speed you've measured. The figure on the backup product's data sheet assumes an empty network. Here's an invented mid-sized company with a tested speed of 400 GB an hour:

| System | Data | Copy | Rebuild | Check | Total | Running total |
| --- | --- | --- | --- | --- | --- | --- |
| Logins and directory | 200 GB | 0.5 h | 16 h | 8 h | 24.5 h | 24.5 h |
| Payroll | 500 GB | 1.25 h | 6 h | 6 h | 13.25 h | 37.75 h |
| Finance | 2,000 GB | 5 h | 10 h | 12 h | 27 h | 64.75 h |
| Orders | 4,000 GB | 10 h | 8 h | 12 h | 30 h | 94.75 h |
| File shares | 30,000 GB | 75 h | 4 h | 16 h | 95 h | 189.75 h |

Copying isn't the slow part for the first four systems. Hands-on work is, at 78 hours, or six and a half days for one team doing 12-hour days while copies run overnight. Add three to seven days of containment first and you finish near the end of week two. That's with healthy backups and no surprises, and the file shares still to come.

The table also shows where money helps. A faster network shortens the file shares. Only a second team, or a rebuild you've rehearsed, shortens everything above them. If the total is longer than the business can stand, compare it with the [recovery targets you've set for each system](/insights/how-to-set-rto-and-rpo) and change one or the other.

## Why it takes longer than the plan says

- **The backups were hit too.** Attackers look for them. Veeam reports that [89% of the attacked organizations it surveyed had their backup storage targeted](https://www.veeam.com/blog/proactive-cybersecurity-posture-cyberattack-defense.html), though its pages differ on the exact share and on who was counted. Rubrik, counting something narrower, saw attempts to log in to the backup console in [at least 7% of its cases](https://zerolabs.rubrik.com/blog/november-threat-rundown-autonomous-incursions-hypervisor-subversion-and-6b-heist). Both sell backup products. Either way, keep one copy that can't be changed or reached from the network.
- **There's nowhere safe to restore to.** The British Library had secure copies of its collections. What it [lacked was working infrastructure](https://www.bl.uk/home/british-library-cyber-incident-review-8-march-2024.pdf/) to put them on.
- **The machines are evidence.** Your insurer or investigator may need them untouched for days. Check what your policy requires before you wipe anything, and see [what insurers ask for](/insights/cyber-insurance-requirements-canada).
- **Nobody timed a restore.** People test that a file comes back, not that a whole system does.

## Running the business by hand for three weeks

Write these pages now, print them, and give them to people by name.

| Work | How to do it without systems | Keep offline, refreshed monthly |
| --- | --- | --- |
| Payroll | Repeat the last pay run through the bank or payroll provider, then correct differences later | Last payment file, employee list with bank details, bank contact who has agreed to this in advance |
| Orders | Numbered paper forms; one person per shift logs them in a clean spreadsheet | Price list, top customers' contacts, stock count, blank forms |
| Supplier payments | Pay only critical suppliers, straight from the bank portal | Critical supplier list with bank details you've already verified |
| Customer contact | A phone line and mailbox outside your network | Approved holding message, contact list |

Treat any request to change bank details during the outage as fraud until you've phoned a number you already had. Encrypt the offline payroll file, since it's exactly what an attacker wants. And number every paper form, because the backlog has to be typed in later and gaps need to show.

## Test one full restore each quarter

Pick one system from the first four. Restore it to an isolated network, have someone who uses it every day confirm that nothing is missing, and write down the hours for copy, rebuild and check. Put those numbers in the formula. Then walk the leadership team through the decisions with a [two-hour tabletop exercise](/insights/ransomware-tabletop-exercise).

If you want help measuring restore times or building a clean recovery network, see our [cybersecurity and resilience work](/solutions/cybersecurity-resilience).

## Common questions

### Is it faster to pay the ransom?

Don't count on it. The Canadian Centre for Cyber Security warns that [payment doesn't guarantee you'll get your data back](https://www.cyber.gc.ca/en/guidance/ransomware-how-prevent-and-recover-itsap00099), and that attackers may still hold copies. Even with a working key, you'd still have to rebuild logins, clean the network and check every system, which is most of the work in the table above.

### Do backups survive a ransomware attack?

Only if attackers can't reach them. The Canadian playbook recommends [two or more copies kept offline](https://www.cyber.gc.ca/en/guidance/ransomware-playbook-itsm00099), away from your network and the internet. Use separate logins for the backup system, so a stolen administrator password doesn't open both. Scan a backup before restoring from it, since the attacker may have been inside for weeks.

### When do we have to tell people?

Sooner than you'll finish recovering. Privacy regulators, customers, insurers and sometimes police each have their own timing, and it usually runs from when you learn of the breach. Our guide to [who to notify in Canada, and by when](/insights/data-breach-notification-canada) sets out the order.

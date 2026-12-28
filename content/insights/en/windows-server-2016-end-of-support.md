---
title: "Windows Server 2016 end of support: pay, upgrade or move"
description: Support ends 12 January 2027. Decide server by server whether to pay for extended updates, upgrade, migrate or retire, with a cost formula to copy.
topic: cloud
published: 2026-12-24
query: windows server 2016 end of support options
page: /services/cloud-infrastructure
image: server
takeaways:
  - Support ends on 12 January 2027. Paid Extended Security Updates run until 8 January 2030 and cover critical and important security fixes only.
  - Moving to Azure does not make the updates free. That benefit applied to Windows Server 2012, not 2016.
  - For servers covered through Azure Arc, enrolling late saves nothing, because Microsoft bills you back to the end-of-support date.
  - If Software Assurance makes you eligible for the paid updates, it normally gives you the right to install Windows Server 2025 as well.
related:
  - cloud-migration-cost-estimate
  - cyber-insurance-requirements-canada
  - cloud-migration-rollback-plan
sources:
  - Microsoft, Extended Security Updates FAQ | https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates
  - Microsoft, Get Windows Server 2016 Extended Security Updates | https://learn.microsoft.com/en-us/windows-server/get-started/extended-security-updates-windows-server-2016
  - Microsoft, Prepare for your Windows Server 2016 end of support | https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/ready-for-january-12-2027-prepare-for-your-windows-server-2016-end-of-support/4583435
  - Microsoft, Billing for Extended Security Updates through Azure Arc | https://learn.microsoft.com/en-us/azure/azure-arc/servers/billing-extended-security-updates
  - Microsoft, License provisioning guidelines for Extended Security Updates | https://learn.microsoft.com/en-us/azure/azure-arc/servers/license-extended-security-updates
  - Microsoft, Windows Server 2025 licensing guidance | https://www.microsoft.com/licensing/guidance/Windows-Server-2025
  - Microsoft, Azure Arc pricing | https://azure.microsoft.com/en-us/pricing/details/azure-arc/core-control-plane/
  - Microsoft, Plan your Windows Server upgrade path | https://learn.microsoft.com/en-us/windows-server/get-started/install-upgrade-migrate
  - Microsoft, Windows Server release information | https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info
  - Microsoft, Upgrade and migrate roles and features | https://learn.microsoft.com/en-us/windows-server/get-started/upgrade-migrate-roles-features
  - Microsoft, Upgrade your Remote Desktop Services deployment | https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/upgrade-to-rds
  - Canadian Centre for Cyber Security, Obsolete products (ITSAP.00.095) | https://www.cyber.gc.ca/en/guidance/obsolete-products-itsap00095
  - Markel Canada, Cyber 360 proposal form | https://content.markel.com/api/public/content/Markel-cyber-360-canada-proposal-form
---

Windows Server 2016 gets its last free security update on 12 January 2027. For each server you have four options: retire it, upgrade it, move the work elsewhere, or pay for Extended Security Updates (ESU) while you do one of the other three. Pay only where an application can't move yet, because ESU ends too, in January 2030.

## What stops on 12 January, and what doesn't

The servers will keep running on 13 January. What ends is the monthly supply of security fixes. Weaknesses found after that date stay open on any server that hasn't been upgraded or covered by ESU.

ESU delivers [critical and important security updates](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates) for up to three years, ending 8 January 2030. It doesn't include new features, fixes you request or general technical support, which needs its own plan.

You also have to qualify. For servers on your premises or in another provider's cloud, Microsoft asks for [Software Assurance, a server subscription or a service provider licence](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/ready-for-january-12-2027-prepare-for-your-windows-server-2016-end-of-support/4583435).

That condition hides a useful point. Active Software Assurance also lets you [install the most recent version](https://www.microsoft.com/licensing/guidance/Windows-Server-2025) of a covered licence. So a company that can buy ESU this way has usually already paid for Windows Server 2025. Check your client access licences as well, because Microsoft's FAQ asks for Software Assurance on those too. What's left is mostly labour and testing.

## Moving to Azure doesn't make the updates free

Some forum answers say it does. Free updates on Azure were a benefit for Windows Server 2012 and 2012 R2. Microsoft's FAQ is direct about 2016: ESU is [a paid offering in Azure](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates) and carries an additional charge.

It isn't automatic either. A 2016 virtual machine in Azure gets no extended updates until you [opt in that machine](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/ready-for-january-12-2027-prepare-for-your-windows-server-2016-end-of-support/4583435), and Microsoft charges for at least eight virtual cores on each one. A small two-core machine is billed as eight. If a business case for Azure assumed free updates, correct it now.

## Decide server by server

First ask whether anyone still uses the server. If nobody can name the person who'd complain, take a backup, disconnect it through one month-end and then retire it. For the rest, use this table.

| Server | Faces the internet | Vendor supports 2022 or 2025 | Sensitive data | Decision |
| --- | --- | --- | --- | --- |
| Web or remote access server | Yes | Yes | Any | Upgrade or replace these before any others |
| Web or remote access server | Yes | No | Any | ESU now, put a protective gateway in front, replace within months |
| Business application | No | Yes | Any | Upgrade on a clean server; ESU only to cover the testing period |
| Business application | No | No | Yes | ESU, isolate it on the network, get a written date from the vendor |
| Business application | No | No | No | ESU or replace, whichever costs less over the vendor's timeline |
| Domain controller | No | Not applicable | Yes | Build new servers, move the role, retire the old ones |
| File server | No | Not applicable | Often | Upgrade, or move the files to a managed service |
| Print server | No | Not applicable | Rarely | Move the print queues to a new server |

Check databases separately. SQL Server has its own support dates and its own ESU charges.

## Upgrading: what works directly and what needs care

Most servers can go straight from 2016 to 2025. Microsoft allows servers that aren't clustered to [move up to four versions at once](https://learn.microsoft.com/en-us/windows-server/get-started/install-upgrade-migrate) when the target is Windows Server 2025. You need the installation media, because the upgrade offered through Windows Update starts from 2019. Choose 2025 where your vendor accepts it, since its [extended support runs to November 2034](https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info).

Certain roles need a different approach:

- **Domain controllers.** Microsoft's [role-by-role table](https://learn.microsoft.com/en-us/windows-server/get-started/upgrade-migrate-roles-features) advises against an in-place upgrade. Build new ones instead.
- **Print servers.** The same table says they can't be upgraded in place, only migrated.
- **Remote Desktop servers.** These move [two versions at a time](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/upgrade-to-rds), so 2016 can reach 2022 in one step but not 2025.
- **Clusters.** They go one version at a time.

Our suggestion is to upgrade in place only for simple servers you can restore from a tested backup. For anything that matters, build a new server beside the old one and move the work across. You keep a way back, which an in-place upgrade doesn't give you without a full restore. The same thinking applies to a bigger move, covered in [planning a migration rollback](/insights/cloud-migration-rollback-plan).

## Work out three years of ESU before you choose it

ESU is licensed by processor core. The usual route is Azure Arc, which connects your own servers to Azure and [bills you monthly](https://learn.microsoft.com/en-us/azure/azure-arc/servers/billing-extended-security-updates). Servers that can't connect can use [an activation key bought through volume licensing](https://learn.microsoft.com/en-us/windows-server/get-started/extended-security-updates-windows-server-2016), activated separately for each of the three years. Choose carefully. Microsoft's billing page says you can't switch from volume licensing to Arc for 2016.

With Arc, the [minimums](https://learn.microsoft.com/en-us/azure/azure-arc/servers/license-extended-security-updates) are 16 cores for a physical server and 8 for a virtual machine. Licensing by virtual core is offered for Standard edition only. Where several virtual machines share one host, price it both ways, by virtual core and by the host's physical cores.

**Cost = (licensed cores ÷ 2) x monthly rate per two cores x months since 12 January 2027**

Take the rate from [Microsoft's pricing page](https://azure.microsoft.com/en-us/pricing/details/azure-arc/core-control-plane/) on the day you budget. Standard and Datacenter have separate rates, and unofficial replies on Microsoft's Q&A forum put Datacenter at several times Standard, so don't use one for the other. Your agreement may also change what you pay. The rate below is a round number for the arithmetic, not a quote.

**Example.** Ten virtual machines with 4 cores each count as 8, so 80 cores. Two physical servers with 16 cores add 32. That's 112 cores, or 56 pairs. At an example rate of US$10 per pair:

| Period | Example cost |
| --- | --- |
| One month | US$560 |
| One year | US$6,720 |
| Three years | US$20,160 |
| Joining six months late | US$3,360 in one charge, then US$560 a month |

The last row shows why waiting doesn't pay. Licences set up after the end date are [charged back to 12 January 2027](https://learn.microsoft.com/en-us/azure/azure-arc/servers/billing-extended-security-updates), and switching a licence off and on again doesn't avoid the charge. Cores added later are charged back too. Those rules are in the documentation for Azure Arc, which covers servers outside Azure. We found no published rule on late opt-in for Azure virtual machines, so ask Microsoft before relying on either answer. Whichever applies, stop the billing the day a server retires.

Set the three-year total beside the labour to upgrade. If the two are close, upgrade. ESU buys time, and the cost of moving is still waiting at the end of it.

## With days to go, or just past the deadline

1. List every 2016 server, with its owner, cores and whether it faces the internet.
2. Install the December 2026 updates or later. Servers that activate ESU with a key need them first.
3. Confirm which licences have active Software Assurance.
4. Set up ESU for internet-facing and sensitive servers you can't replace in time, then check that the licence is active, the server shows as entitled and a test update installs.
5. Restrict network access to everything else.
6. Put a retirement date and a named owner beside every server that stays.

## Unsupported servers raise audit and insurance questions

The Canadian Centre for Cyber Security advises organizations to [stop using products once support ends](https://www.cyber.gc.ca/en/guidance/obsolete-products-itsap00095). It warns that running them can break security requirements and lead to audit findings, penalties or liability. Isolation helps, but the Centre treats it as temporary.

Insurers may ask as well. One [Canadian cyber proposal form](https://content.markel.com/api/public/content/Markel-cyber-360-canada-proposal-form) has a yes or no question about end-of-life software on your network. Answer it accurately, server list in hand. Our guide to [cyber insurance evidence](/insights/cyber-insurance-requirements-canada) covers the rest.

If you need help sorting the list or moving the servers, see our [cloud infrastructure service](/services/cloud-infrastructure).

## Common questions

### Are Windows Server 2016 extended updates free on Azure?

No. Microsoft's lifecycle FAQ says they are a paid offering in Azure, with an additional charge. You must also opt in each virtual machine. The free benefit people remember covered Windows Server 2012 and 2012 R2. Use Microsoft's own FAQ when you budget, not a forum answer.

### Can we enrol later, only if a serious flaw appears?

You can enrol later, but for servers licensed through Azure Arc it won't save money, since the first bill covers the time since support ended. You'd also be exposed while you signed up, connected the server and installed the update. If a server matters enough to protect in an emergency, enrol it at the start.

### Is a server with ESU fully supported?

No. It receives critical and important security updates and nothing more. Application vendors may still drop support for software running on 2016, and Microsoft's technical support needs a separate plan. Record it in your risk register as a temporary arrangement with an end date.

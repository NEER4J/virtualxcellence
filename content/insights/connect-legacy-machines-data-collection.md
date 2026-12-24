---
title: How to connect older machines and collect data
description: Choose the right way to get run time and downtime from each machine on a mixed floor, from modern controllers to machines with no electronics at all.
topic: industries
published: 2026-12-24
query: connect legacy machines data collection
page: /industries/manufacturing
image: robots-poster
takeaways:
  - Sort machines into three types. A modern controller, a PLC only, or no useful electronics. Each type has its own cheapest route.
  - A clamp around the power cable shows off, idle and working without touching the machine's controls. It can't tell you why a machine stopped.
  - Collect data in one direction only, on a separate network, with no route from the internet to the machine.
  - Compare two weeks of readings with a written log before anyone uses the numbers in a meeting.
related:
  - predictive-maintenance-roi
  - integrate-legacy-system-without-api
  - ai-vendor-evaluation-checklist
sources:
  - MTConnect Institute, MTConnect Standard Part 1.0, version 2.5 | https://docs.mtconnect.org/MBSD_MTConnect_Part_1_2-5-0.pdf
  - NIST, Connecting, Deploying, and Using the Smart Manufacturing Systems Test Bed, AMS 200-2 | https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.200-2.pdf
  - Journal of Manufacturing and Materials Processing, study of machine use with current clamps | https://www.mdpi.com/2504-4494/9/7/210
  - OPC Foundation, OPC 40501-1, KPI calculation | https://reference.opcfoundation.org/specs/OPC-40501-1/c-2
  - Modbus Organization, Modbus application protocol specification | https://www.modbus.org/file/secure/modbusprotocolspecification.pdf
  - NIST, Guide to Operational Technology Security, SP 800-82 Rev. 3 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf
  - CISA, Primary mitigations to reduce cyber threats to operational technology | https://www.cisa.gov/resources-tools/resources/primary-mitigations-reduce-cyber-threats-operational-technology
  - Canadian Centre for Cyber Security, Threat bulletin on Canadian operational technology | https://www.cyber.gc.ca/en/guidance/cyber-threat-bulletin-non-state-activity-targeting-canadian-operational-technology
  - Schneider Electric, Open-circuited current transformer hazards | https://www.se.com/us/en/faqs/FA125574/
---

You don't have to replace an old machine, or its controls, to know when it runs. If it has a modern controller, read the data the controller already offers. If it has only a PLC, read that through a gateway. If it has neither, clip a sensor to its power cable or signal light. The hardware is the easy part. Agreeing what "running" means takes longer.

## Find the route for each machine

Walk the floor with this list and stop at the first yes.

1. **Does the controller offer MTConnect or OPC UA?** Look in the manual or on the options page of the control. Use it. Some makers sell this as an option, so ask for the price of switching it on.
2. **Is there a PLC with a network or serial port?** A PLC is the small industrial computer that runs the machine's logic. Use a gateway, a box that reads values from the PLC and passes them on in a standard format.
3. **Is there a signal light, or a motor that works harder when the machine is producing?** Read the light, or clamp a current sensor around one power cable.
4. **None of these?** Use a proximity sensor or light beam to count parts or strokes, or a button panel for the operator. For a machine used twice a week, a paper log is fine.

A fifth option, replacing the control system, is a different project. Do that because the machine needs it, not because you want a run-time chart.

## What each method can and can't tell you

| Method | Tells you | Doesn't tell you | Touches the controls? |
| --- | --- | --- | --- |
| MTConnect or OPC UA | State, program, alarms, part count, often spindle load | Why the operator stopped, unless they enter it | Reads through the maker's interface |
| PLC through a gateway | Anything the PLC already stores: cycle count, fault bits, speeds | The meaning of each value, without the program or the builder's notes | Yes, a connection to the PLC |
| Current clamp | Off, idle, working | Parts, faults, reasons | No |
| Signal light sensor | Whatever each colour means on that machine | Anything the light doesn't show | No |
| Proximity sensor or light beam | Count and cycle time | Good or bad parts | No |
| Operator buttons | Reasons for stops | Short stops, which people forget to enter | No |

Two cheap methods together often beat one expensive one. A clamp plus four reason buttons (waiting for material, set-up, breakdown, no operator) answers most of the questions a plant manager asks in the first year.

Check colours with the operators. There's no guarantee that yellow means the same on two machines of different ages.

### MTConnect or OPC UA?

MTConnect was made for machine tools and gives data a common vocabulary. Its interface is [read-only and has no effect on the equipment](https://docs.mtconnect.org/MBSD_MTConnect_Part_1_2-5-0.pdf), which makes the safety conversation easier. The standard also allows for an *adapter*, hardware or software that translates an older machine's data. The US test bed run by NIST connected its machines this way, with [adapters on the controller or on a separate computer](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.200-2.pdf).

OPC UA covers all kinds of equipment, not only machine tools. It can also write values and run commands if the server allows it. So if you use it, ask for an account that can only read. If both are available on a machine tool, choose the one your monitoring software already supports.

### Turning current into a machine state

A clamp gives you amps. You choose the limits. In this example, a lathe draws 0.3 A when switched off at the panel, about 4 A when idle and 9 to 14 A when cutting:

- under 1 A: **off**
- 1 to 6 A: **idle**
- over 6 A for more than 10 seconds: **working**

Watch the machine for an hour while you set the limits, and repeat for each machine, because every one is different. A 2025 study used clamps and small computers for the same job, [sampling about once a second and sorting the result into off, idling and working](https://www.mdpi.com/2504-4494/9/7/210).

Have an electrician fit the clamps with the machine isolated and locked out. Choose clamps with a low-voltage output. With the other type, large sizes can produce [thousands of volts if the leads are left open](https://www.se.com/us/en/faqs/FA125574/) while current flows.

## How the signals feed OEE

OEE (overall equipment effectiveness) multiplies three fractions. The [OPC machine tool specification](https://reference.opcfoundation.org/specs/OPC-40501-1/c-2) sets them out using definitions from ISO 22400-2. In plain words, with an example shift:

| Factor | Formula | Example | Where it comes from |
| --- | --- | --- | --- |
| Availability | Time producing / planned time | 360 / 480 min = 75% | Clamp, light, PLC or controller, plus your shift plan |
| Performance | Planned time per part x parts made / time producing | 2 min x 162 / 360 min = 90% | Part count, plus the planned cycle time |
| Quality | Good parts / parts made | 157 / 162 = 97% | Inspection record, rarely the machine |
| **OEE** | All three multiplied | **65%** | |

Two things follow. A current clamp by itself gives you availability and nothing more, so don't let anyone label that number OEE. And planned time and planned time per part usually sit in the ERP or a spreadsheet, not in the machine. If those are wrong, better sensors won't help.

## Keep the machine safe from the network

Old controllers were built for a closed room. Many have weak passwords or none, and will never receive another update. Four rules cover most of the risk:

1. **Read, never write.** With Modbus, a common PLC protocol, [separate function codes read and write values](https://www.modbus.org/file/secure/modbusprotocolspecification.pdf). Set the gateway to allow only the reading ones: 1, 2, 3 and 4.
2. **Use a separate network.** Machines and gateways go on their own segment, with a firewall that lets data out and nothing in. For high-risk equipment, NIST describes [one-way gateways that let data travel in a single direction](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf).
3. **No route from the internet.** The first item on the US cybersecurity agency's list for industrial equipment is to [remove its connections to the public internet](https://www.cisa.gov/resources-tools/resources/primary-mitigations-reduce-cyber-threats-operational-technology). That includes the cellular modem a supplier installed years ago.
4. **Plan the change.** Canada's Cyber Centre warns that older plant networks are often flat, and [dividing them can disrupt production](https://www.cyber.gc.ca/en/guidance/cyber-threat-bulletin-non-state-activity-targeting-canadian-operational-technology). Do it during a shutdown, with a way back.

Clamps, light sensors and proximity sensors have an advantage here. They aren't connected to the controls at all, so a problem with the monitoring system can't reach the machine. For a machine with an old, fragile controller, that can be reason enough to choose them.

## Cost worksheet to fill in

We haven't listed prices, because we couldn't find a published figure that would hold for your mix of machines. Ask for quotes on these lines and don't accept one lump sum.

| Item | Controller | PLC only | No electronics |
| --- | --- | --- | --- |
| Number of machines | ____ | ____ | ____ |
| Licence to switch on data | ____ | none | none |
| Gateway or sensor, each | ____ | ____ | ____ |
| Electrician or technician hours, each | ____ | ____ | ____ |
| Set-up and testing hours, each | ____ | ____ | ____ |
| Cabling or wireless, each | ____ | ____ | ____ |
| Production lost during fitting, each | ____ | ____ | ____ |
| **One-time total** | ____ | ____ | ____ |
| Software and storage, per year | ____ | ____ | ____ |
| Support and spare parts, per year | ____ | ____ | ____ |

Get the price for one machine of each type first. Installing the first is slow and the fifth is quick, so a per-machine average taken from a pilot will be too high for the rest.

## Prove the numbers before you publish them

Start with three machines, one of each type. For two weeks, ask operators to write down every stop longer than five minutes. Then compare the sensor's running hours with the written log, day by day.

Accept a machine when the two agree within 5% on eight days out of ten. If they don't, look for the usual causes: warm-up counted as work, a second motor on the same cable, clocks that disagree, or breaks not in the shift plan. People stop trusting a dashboard after one wrong figure in a meeting, so this fortnight is worth the wait.

Once run time is reliable, decide what it's for. If the aim is fewer breakdowns, check first whether [predictive maintenance would pay on that machine](/insights/predictive-maintenance-roi). If the aim is feeding an old production system with no API, see [how to connect a legacy system](/insights/integrate-legacy-system-without-api). Our [manufacturing page](/industries/manufacturing) starts from the same place: sensors or gateways on what you have, before any talk of replacement.

## Common questions

### Is it safe to connect old machines to the network?

Yes, if data flows one way, the machines sit on a separate network and nothing on the internet can reach them. If you can't meet all three conditions, use sensors that aren't wired to the controls. An old controller should never share a network with office computers.

### Can I monitor a CNC machine from the 1990s?

Usually, yes. If the control has only a serial port, an adapter or gateway may read it, though the data can be thin. A current clamp and a signal light sensor give you running, idle and off without the control. Expect to enter part counts and stop reasons separately.

### Will this affect the warranty or the machine's safety system?

A clamp or light sensor normally won't, because it doesn't connect to the controls. Connecting to a PLC might, so ask the builder in writing. Never take signals from safety circuits such as guards and emergency stops without the approval of whoever is responsible for machine safety.

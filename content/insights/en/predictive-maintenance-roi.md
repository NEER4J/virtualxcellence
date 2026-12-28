---
title: Is predictive maintenance worth it for a smaller plant?
description: Calculate the downtime hours a machine must save each year to cover sensors and software, and see why one of three example machines fails the test.
topic: industries
published: 2026-12-24
query: predictive maintenance ROI
page: /industries/manufacturing
image: factory
takeaways:
  - Divide the yearly cost of the program by the contribution lost per hour. The result is the number of downtime hours you must prevent to break even.
  - Count only failures that a sensor can detect and your team can act on. In our three examples that is only 20% to 35% of unplanned downtime.
  - US government research links predictive maintenance to less downtime and fewer defects, but also to much higher direct maintenance spending.
  - If work orders don't record the cause of each stop, spend three months fixing that before buying sensors.
related:
  - connect-legacy-machines-data-collection
  - ai-automation-roi
  - ai-vendor-evaluation-checklist
sources:
  - NIST, Economics of Manufacturing Machinery Maintenance, AMS 100-34 | https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-34.pdf
  - NIST, The Costs and Benefits of Advanced Maintenance in Manufacturing, AMS 100-18 | https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-18.pdf
  - NIST, Selecting Optimal Data for Creating Informed Maintenance Decisions | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=927513
  - US Department of Energy, Operations and Maintenance Best Practices Guide, Release 3.0 | https://www.energy.gov/sites/prod/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf
---

It can be, but decide machine by machine and not for the whole plant. Predictive maintenance pays when a machine holds up your output, fails in ways a sensor can notice, and loses enough money per hour to cover the yearly cost. A single division tells you which machines qualify, and some won't.

## The formula: hours you must save to break even

**Break-even hours a year = yearly program cost / contribution lost per hour**

*Contribution* is the selling price minus the costs that rise and fall with each unit, mainly materials. It's what you lose when a sale doesn't happen. Don't use revenue, which makes every project look good.

An example: sensors, software and someone's time cost $30,000 a year. The line loses $2,500 of contribution for each hour it's down. $30,000 / $2,500 = **12 hours**. If you can't point to 12 preventable hours a year, the answer is no.

Three details decide whether the number is honest.

- **Is the machine a bottleneck?** If you can catch up on Saturday, an hour of downtime costs you the overtime and not the contribution.
- **Is the yearly cost complete?** Include licences, sensors spread over their working life, installation, connection work, and the hours someone spends reading alerts.
- **Will repairs get cheaper too?** A planned repair can avoid rush parts, call-out fees and scrap. If past invoices prove that saving, take it off the yearly cost.

## Not every hour of downtime can be saved

Your maintenance log may show 60 hours of stops. Some are changeovers, power cuts or missing material, and no vibration sensor prevents those. Narrow it down:

**Savable hours = unplanned downtime x share with a detectable cause x share you'd catch in time**

Bearings, belts, pumps, fans, motors and gearboxes tend to give a warning through vibration, heat or current. A failed circuit board, a software fault or an operator error usually doesn't. For the last figure, use 50% until your own results say otherwise. That's our cautious assumption, not a published rate.

## Three machines, one failure

These figures are invented to show the method.

| | Bottleneck press | Packaging line | Cooling pump |
| --- | --- | --- | --- |
| Contribution lost per hour | $2,500 | $600 | $1,500 |
| Yearly program cost | $12,000 | $9,000 | $6,000 |
| **Break-even hours** | **4.8** | **15** | **4** |
| Unplanned downtime a year | 60 hours | 40 hours | 18 hours |
| Share with a detectable cause | 50% | 40% | 70% |
| Share caught in time | 50% | 50% | 50% |
| **Savable hours** | **15** | **8** | **6.3** |
| Value of the savable hours | $37,500 | $4,800 | $9,450 |
| Result | Yes | No | Yes, narrowly |

The packaging line has more than twice the pump's downtime and still fails, because each hour is cheap and most stops are jams. Ordinary preventive work and better spare parts will do more for it.

The pump passes, but look at the margin. If you catch 30% of the failures and not 50%, it saves 3.8 hours, which is below its break-even of 4. Test the narrow ones by lowering your least certain figure until the answer changes. If a small change flips it, treat the answer as "not yet".

## What the research supports, including the awkward part

A useful neutral source is the US National Institute of Standards and Technology (NIST), which surveyed American manufacturers. Among plants that already relied mostly on preventive or predictive maintenance, the half using predictive the most had [15% less downtime and an 87% lower defect rate](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-34.pdf).

The same report has a less welcome figure. Direct maintenance costs, relative to sales shipped, were [212.3% higher in that same half](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-34.pdf). The authors say this may be the cost of investing in predictive maintenance. In plain terms, these plants stopped less and spent roughly three times as much on maintenance for each dollar shipped.

Read both figures with care. They come from a survey with a limited number of answers, and the authors say some of the results aren't statistically significant. They also show what goes together, not what causes what. Better-run plants may buy more sensors and also have fewer defects.

As for promised savings, NIST's review of earlier studies found reported cuts in maintenance cost [ranging from 15% to 98%](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-18.pdf). A range that wide can't support a budget. Use your own hours.

## Predictive or preventive?

Preventive maintenance follows a calendar or an hour meter. Predictive maintenance follows the machine's condition. The step up is modest: the US Department of Energy's guide cites past studies that put it at [8% to 12% saved compared with a preventive program alone](https://www.energy.gov/sites/prod/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf). That guide is more than ten years old, so treat it as an order of magnitude.

| Your situation | Do this first |
| --- | --- |
| Most repairs happen after a breakdown | Start a basic preventive schedule on the ten worst machines |
| Preventive work is done on time, but one or two machines still fail | Add sensors to those machines |
| Parts are often replaced while still good | Use condition checks to extend the interval |
| The machine is cheap, or has a standby | Let it run to failure and keep a spare |

## Fix your work orders first

You can't calculate savable hours from records that say "fixed, running". NIST advises manufacturers with limited resources to collect [the smallest amount of data that answers their maintenance questions](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=927513). For this decision, we suggest eight fields on every stop:

- Machine, from a fixed list
- Time stopped and time running again
- Planned or unplanned
- What was seen: noise, heat, leak, jam, alarm code
- What had failed, from a list of about 15 parts
- What was done
- Hours worked and parts used
- Whether production was lost or caught up later

Three months of this gives you real figures for the table above. It may also show that one supplier's part or one shift's set-up causes half the stops, which costs nothing to monitor.

## Run a pilot that can fail

Choose the machine with the largest gap between savable hours and break-even hours. Then plan for an awkward fact: failures are rare. If a machine breaks down three times a year at random, there's about a 48% chance it won't break down at all in a 90-day pilot. A quiet quarter proves nothing.

Judge the pilot on things you can count:

1. Alerts raised, and how many a technician confirmed by inspection.
2. Failures that happened with no alert.
3. Days of warning, compared with the time it takes to get the part.
4. Hours spent dealing with alerts.

Agree in advance what ends it, for example more than two false alarms a week after the first month. A warning that arrives two days ahead is useless if the bearing takes ten days to deliver, so stock the part before the pilot starts.

If your machines have no data connection, [how to connect older machines](/insights/connect-legacy-machines-data-collection) covers the options. For a fuller business case with ramp-up and risk, see [how to work out the return on an AI automation project](/insights/ai-automation-roi). If you'd like help with the sums or the pilot, see our [work for manufacturers](/industries/manufacturing).

## Common questions

### Which machines should we monitor first?

Rank them by contribution lost per hour, then by unplanned hours with a detectable cause. Start with the one that is high on both. Skip machines with a standby, machines due for replacement within two years, and those whose stops are mostly jams or material shortages.

### What data do we need to start?

At least three months of stop records with causes (a year is better, because failures are rare), the contribution lost per hour, and one measurable sign of wear such as vibration, temperature or motor current. You don't need a history of sensor data for the first stage, because simple alarm limits and trends come before any trained model.

### How long before it pays back?

Allow for a first year that may not pay. Installation, false alarms and learning come first, while savings arrive only when a failure is caught. If the plan needs a payback under 12 months, choose a machine whose savable hours are at least twice the break-even figure.

### Can a small plant do this without a data scientist?

Yes, for the first machines. Handheld vibration checks once a month, or sensors with fixed alarm limits, need a trained technician and not a data scientist. Consider trained models later, when you have several similar machines and enough recorded failures to learn from.

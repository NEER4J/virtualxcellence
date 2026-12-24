---
title: "VPAT evaluation: compare accessibility reports in an RFP"
description: "Score how far you can trust each bidder's accessibility report, check it in 20 minutes with a keyboard, and get dated fixes into the contract."
topic: industries
published: 2026-12-24
query: VPAT evaluation RFP
page: /industries/government
image: columns
advice: legal
takeaways:
  - Score two things separately, namely how trustworthy the report is and how accessible the product is.
  - A report that says "Supports" on every line with no remarks is weaker evidence than one that lists its faults.
  - Spend 20 minutes doing one real task with the keyboard only, then compare what you saw with what the report claims.
  - Every gap you accept needs a fix date, a version number and a workaround in the contract.
related:
  - canadian-web-accessibility-deadlines
  - vendor-scoring-matrix
  - software-acceptance-criteria-contract
  - student-data-privacy-vendor-checklist
sources:
  - Information Technology Industry Council, VPAT | https://www.itic.org/policy/accessibility/vpat
  - U.S. General Services Administration, Understanding vendor claims in conformance reports | https://www.section508.gov/buy/understand-claims/
  - Government of Canada, Guide for Including Accessibility in ICT Procurement | https://a11y.canada.ca/en/guide-for-including-accessibility-in-information-and-communication-technology-ict-related-procurement/
  - Government of Canada, Digital Accessibility Toolkit, procurement | https://a11y.canada.ca/en/procurement/
  - Government of Canada, Accessibility Remediation Roadmap template | https://a11y.canada.ca/en/accessibility-remediation-roadmap-template/
  - Government of Canada, GC Catalogue accessibility procurement pattern | https://gccatalogue.alpha.canada.ca/patterns/accessibilityprocurement-EN.html
  - Accessibility Standards Canada, CAN/ASC-EN 301 549:2024 | https://accessible.canada.ca/creating-accessibility-standards/canasc-en-301-5492024-accessibility-requirements-ict-products-and-services
  - AccessibleEU, EN 301 549 has been updated (September 2026) | https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en
  - Employment and Social Development Canada, Digital Technologies Phase 1 guidance | https://www.canada.ca/en/employment-social-development/programs/accessible-canada-regulations-guidance/digital-technologies-phase-1.html
---

Give each bidder two scores. The first is for the report: is it recent, about the version you're buying, tested by someone named, and specific about faults? The second is for the product. Then do one real task with the keyboard only and see whether the report told you the truth. A candid report full of "Partially Supports" often deserves more trust than a perfect one.

## Two names, one document

A VPAT is a blank template from an industry association. Once a supplier completes it, the result is an accessibility conformance report, or ACR. Bidders use both names. The template's [latest version is 2.5Rev, from April 2025](https://www.itic.org/policy/accessibility/vpat), and it comes in four editions. For a Canadian tender, ask for the EN 301 549 or International edition. The US-only edition answers a different standard.

Suppliers rate each requirement themselves:

- **Supports:** the product meets it.
- **Partially Supports:** some functions don't.
- **Does Not Support:** most functions don't.
- **Not Applicable:** the requirement doesn't fit this product.

Nobody certifies these ratings. The US government's buying guidance notes that "Partially Supports" technically means the product [doesn't conform](https://www.section508.gov/buy/understand-claims/) on that line. It also says an ACR with "Supports" everywhere and no explanation isn't credible.

## Score the report before you score the product

Give 0, 1 or 2 for each line.

| What to check | 2 points | 1 point | 0 points |
| --- | --- | --- | --- |
| Product and version | The exact version you'd receive | Same product, older version | A product family, or no version |
| Date | Within 12 months | 12 to 24 months | Older or missing |
| Who tested | A named outside firm or qualified specialist | "Internal team" | Not stated |
| How they tested | Names the browsers, screen readers and manual checks | An automated scan only | "General product knowledge" |
| Standard and scope | Right standard, covering user, admin and mobile screens and the help files | Web pages only | A different standard |
| Remarks on gaps | Say where, who is affected and how | Some do | Empty or copied |
| "Not Applicable" lines | Each explained | Some explained | None explained |
| Fixes | Dates and workarounds | "On our roadmap" | Silence |

**13 to 16:** rely on it, and spot-check. **8 to 12:** ask for corrections before you score the product. **0 to 7:** treat it as no report, and test the product yourself or have it tested.

Those cut-offs are ours, not an official scale. Publish yours in the RFP, so that every bidder knows the rules. The result fits inside [a weighted vendor matrix](/insights/vendor-scoring-matrix).

## A weak answer and a strong one

Both of these invented remarks describe the same fault.

| | Weak | Strong |
| --- | --- | --- |
| Requirement | Keyboard (2.1.1) | Keyboard (2.1.1) |
| Rating | Partially Supports | Partially Supports |
| Remarks | "Some components may not be fully accessible. We are committed to accessibility." | "On the Leave Request form in version 8.3, the calendar can't be opened with a keyboard. Users can type the date in the box beside it. All other forms were tested and work. Fix planned for version 8.5, June 2027. Tested 14 October 2026 with NVDA and Firefox on Windows 11." |
| What you can do with it | Nothing | Check it in two minutes, warn staff, and put June 2027 in the contract |

The strong remark names the place, the effect, the way around it and the date. When a remark misses one, send it back with one question: "Which screens, and what does the person do instead?"

## Run the 20-minute keyboard test

Ask for a trial login and pick one task your staff or public will do every day, such as submitting a request. Unplug the mouse. The last column gives the WCAG numbers, so you can find the matching line in the report.

| Minutes | Do this | You've found a fault if | Report line |
| --- | --- | --- | --- |
| 0 to 3 | Press Tab through the first screen | You can't see where you are | 2.4.7 |
| 3 to 5 | Keep pressing Tab, then Shift and Tab | The order jumps around, or you get stuck | 2.4.3, 2.1.2 |
| 5 to 12 | Complete the whole task with Tab, Enter, Space and arrow keys | Any button, menu or date picker won't respond | 2.1.1 |
| 12 to 15 | Submit the form with one field empty | The error doesn't say which field or how to fix it | 3.3.1, 3.3.3 |
| 15 to 18 | Zoom the browser to 200% and repeat one step | Text is cut off or buttons disappear | 1.4.4 |
| 18 to 20 | Open a pop-up window or help panel, then close it | It won't close, or you lose your place on the page | 2.1.2, 2.4.3 |

Now compare. If the report says "Supports" on a line you just saw fail, take a screenshot and ask the bidder to explain. Two of those, and the rest of the report shouldn't earn points either.

You can also have each bidder do the same task live, without a mouse.

This test has limits. It won't show what a blind, deaf or low-vision user experiences. Federal guidance plans for [testing by people with disabilities](https://a11y.canada.ca/en/guide-for-including-accessibility-in-information-and-communication-technology-ict-related-procurement/) during bid evaluation and through the contract. For a system the public must use, budget for that.

## Three bids, scored

An invented result shows why the two scores stay apart:

| | Bidder A | Bidder B | Bidder C |
| --- | --- | --- | --- |
| Lines marked "Supports" | 50 of 50 | 38 of 50 | 44 of 50 |
| Report score, out of 16 | 4 | 14 | 10 |
| Faults found in 20 minutes | 5 | 2, both in the report | 2, one in the report |
| Decision | Don't rely on the report | Shortlist, with dated fixes | Corrected report within ten days |

Counting "Supports" would have ranked A first. B's faults are the ones you can plan around.

## Put the fixes in the contract with dates

Federal guidance doesn't expect a bid to conform fully at closing. It does say the contract should set [a firm date for a remediation roadmap](https://a11y.canada.ca/en/guide-for-including-accessibility-in-information-and-communication-technology-ict-related-procurement/). The government's [roadmap template](https://a11y.canada.ca/en/accessibility-remediation-roadmap-template/) lists each issue with its clause, priority, timeline, status and temporary workaround. Sample wording for your lawyer to adapt:

> The Supplier will deliver an accessibility remediation roadmap within 30 days of contract award. For each requirement of CAN/ASC-EN 301 549:2024 not fully supported, it will state the affected screens, the priority, the workaround, the release that fixes it and the date. Critical issues, meaning those that prevent a user from completing a task, will be fixed within 90 days. The Supplier will provide an updated conformance report every year and after each major release. If a dated fix is missed, the Buyer may withhold [5%] of the monthly fee until it passes the Buyer's test.

The 30 days, 90 days and 5% are placeholders. The yearly report matches [federal sample language](https://gccatalogue.alpha.canada.ca/patterns/accessibilityprocurement-EN.html). Treat each fix as [an acceptance test](/insights/software-acceptance-criteria-contract), so that "done" means you repeated the task and it worked.

## Name the right edition of the standard

Canada's national standard, [CAN/ASC-EN 301 549:2024](https://accessible.canada.ca/creating-accessibility-standards/canasc-en-301-5492024-accessibility-requirements-ict-products-and-services), adopts the 2021 European edition without changes. That edition is based on WCAG 2.1, the web accessibility guidelines. A newer European edition, V4.1.1, [came out in September 2026](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en) and moves to WCAG 2.2. We found no sign that Canada had adopted it as of December 2026.

The federal toolkit already [refers to V4.1.1](https://a11y.canada.ca/en/procurement/), and its guide recommends using the latest version as good practice. Either choice can work, but "the latest version" leaves bidders guessing. Write the number and year into your RFP. A simple approach is to require the 2024 Canadian standard and score WCAG 2.2 results as an extra.

Federally regulated public bodies and large businesses have one more reason to practise now. New rules will require them to do or obtain a conformity assessment, with a gap analysis, when they buy web pages or mobile apps. For large private employers, that starts with purchases made on or after [5 December 2028](https://www.canada.ca/en/employment-social-development/programs/accessible-canada-regulations-guidance/digital-technologies-phase-1.html). Public bodies should confirm their own date in the same guidance, because some public-sector dates come earlier. We list [the website dates by organization type](/insights/canadian-web-accessibility-deadlines) separately.

If you need someone to run the tests or review bids, see our work with [government and public bodies](/industries/government).

## Common questions

### Should we reject bids that say "Partially Supports"?

Not automatically. Most complex software has gaps, and a blanket rule rewards bidders who hide them. Reject a bid when the gap blocks a main task, has no workaround and has no fix date. Accept smaller gaps with dates in the contract.

### Does the report have to come from an outside firm?

Not under [the federal guide](https://a11y.canada.ca/en/guide-for-including-accessibility-in-information-and-communication-technology-ict-related-procurement/), which accepts a report from a third party or the supplier's own accessibility specialist. Ask for the person's name, role and method either way. For a high-risk public service, pay for an independent test of the final two bidders.

### What if a small supplier has no VPAT?

Don't turn them away at once. Give every bidder the same option: complete the template for the ten to fifteen screens you'll use most, within two weeks. Then run the keyboard test.

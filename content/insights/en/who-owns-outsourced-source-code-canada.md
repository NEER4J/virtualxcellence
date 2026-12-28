---
title: Who owns the code when you outsource software in Canada?
description: See who owns outsourced code by default in Canada, which signed papers move it to you, when ownership should pass, and how to repair a gap later.
topic: software
only: en
published: 2026-12-24
query: who owns source code when you outsource software development
page: /services/development
image: hero
takeaways:
  - A freelancer or agency owns the code it writes until a signed document transfers it. Paying the invoice doesn't do that.
  - Get four things in writing. An assignment, moral rights waivers from the people who wrote the code, a licence to anything reused, and an open-source list.
  - Check when ownership passes. "On final payment" can leave you with nothing after paying for most of the project.
  - If the project is already finished, a late assignment naming the exact repository and version can still close the gap.
related:
  - software-handover-checklist
  - software-acceptance-criteria-contract
  - offshore-software-development-cost-canada
sources:
  - Government of Canada, Copyright Act, section 13 (ownership and assignment) | https://laws-lois.justice.gc.ca/eng/acts/C-42/section-13.html
  - Government of Canada, Copyright Act, section 14.1 (moral rights) | https://laws-lois.justice.gc.ca/eng/acts/C-42/section-14.1.html
  - Government of Canada, Copyright Act, section 57 (registering an assignment) | https://laws-lois.justice.gc.ca/eng/acts/C-42/section-57.html
  - Canadian Intellectual Property Office, Turning ideas into money | https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/turning-ideas-money-commercialize-your-ip-html-version
  - Stikeman Elliott, Intellectual property clause Q&A for Canada (employment) | https://stikeman.com/-/media/files/kh-general/intellectual-property-clause-employment-qa-canada.ashx
  - Supreme Court of Canada, Netupsky v. Dominion Bridge | https://www.canlii.org/en/ca/scc/doc/1971/1971canlii172/1971canlii172.html
  - Canadian Intellectual Property Office, Complete list of fees for copyrights | https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/complete-list-fees-copyrights
  - Government of Canada, What we heard report on copyright and generative AI | https://ised-isde.canada.ca/site/strategic-policy-sector/en/marketplace-framework-policy/consultation-copyright-age-generative-artificial-intelligence-what-we-heard-report
  - Government of India, Copyright Act, 1957 | https://www.indiacode.nic.in/bitstream/123456789/1367/1/A195714.pdf
  - Treasury Board, Policy on Title to Intellectual Property Arising Under Crown Procurement Contracts | https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=13697
advice: legal
---

In Canada, the freelancer or agency that wrote your software owns the code until a signed document says otherwise. Paying the bill doesn't move ownership, and neither does having a copy of the files. The main exception is your own employee. To own outsourced code you need a written assignment, moral rights waivers from the people who wrote it, and a licence for everything they reused.

## Who owns what if the contract says nothing

[Section 13 of the Copyright Act](https://laws-lois.justice.gc.ca/eng/acts/C-42/section-13.html) makes the author the first owner, with an exception for work done by an employee in the course of the job, which belongs to the employer unless they agreed otherwise. The Act has no matching rule for contractors. The Canadian Intellectual Property Office confirms that [without an agreement, the freelancer owns the copyright](https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/turning-ideas-money-commercialize-your-ip-html-version).

| Who wrote the code | First owner by default | What fixes it |
| --- | --- | --- |
| Your employee, as part of the job | You | A moral rights waiver in the employment agreement |
| A freelancer | The freelancer | Assignment and moral rights waiver, both signed by the freelancer |
| Employees of a Canadian agency | The agency | Assignment from the agency, plus waivers from the staff who wrote it |
| A subcontractor of the agency | The subcontractor | Subcontractor assigns to the agency, then the agency to you |
| Staff of an agency abroad | Depends on local law and their contracts | The same papers, plus the wording for that country |

An agency can only give you what it holds. If it used a freelancer for the payment module and never got that person's signature, your contract with the agency can't give you that module.

### What you do have without an assignment

Canadian courts can find an implied permission to use work you paid for. In a 1971 building case, [the Supreme Court of Canada held](https://www.canlii.org/en/ca/scc/doc/1971/1971canlii172/1971canlii172.html) that paid-for engineering plans came with implied consent to copy and change them as needed to finish that building.

Treat that as a fallback argument. It concerned plans for one structure, not software you want to extend for years, hand to another developer or sell with the company.

## The four papers that settle it

**1. A signed assignment.** Under section 13 an assignment is valid only if it's in writing and signed by the owner of the right or their authorized agent. [Stikeman Elliott's guidance](https://stikeman.com/-/media/files/kh-general/intellectual-property-clause-employment-qa-canada.ashx), written mainly about employment contracts, notes that Canadian courts separate a present transfer ("hereby assigns") from a promise to transfer later ("will assign").

Assigning code that doesn't exist yet is unsettled. The same guidance, which states the law as of October 2018, says higher courts hadn't expressly ruled on it, and that lower courts had enforced such clauses but may treat them as passing less than full legal title. Ask your lawyer whether that has changed. Either way, use present wording in the contract, then have a short confirmation signed at each release, once the code exists.

**2. Moral rights waivers.** These are the author's personal rights to be credited and to object to certain changes. They [can't be assigned, only waived](https://laws-lois.justice.gc.ca/eng/acts/C-42/section-14.1.html), and assigning copyright doesn't waive them. The waiver has to come from the individuals who wrote the code, so an agency can't give it on their behalf unless it has already collected it.

**3. A licence to background code.** Agencies reuse their own login modules, templates and tools. You rarely need to own those. Ask for a permanent, worldwide, transferable licence to use, change and have others change that code as part of your software, with no further fees. Have it listed by name.

**4. An open-source list.** Business software usually includes free packages written by strangers. Your supplier can't assign those to you, because their authors keep the rights and set the terms. Get a list with each package, version and licence, and a promise that nothing was added whose licence would force you to publish your own code.

## Ownership on creation or on payment?

This one line decides how strong you are in a dispute. Take an example project of $180,000 billed in six invoices of $30,000. You've paid four. You refuse the fifth because the work is poor, and the relationship ends.

| The contract says ownership passes | What you own after paying $120,000 |
| --- | --- |
| As each piece is created | All code written so far, including the disputed part |
| When each invoice is paid | The code covered by the first four invoices |
| On final payment | None of it |

Suppliers fairly don't want to give away work that's never paid for, so passing ownership invoice by invoice is a reasonable middle. Add a licence to use all delivered code in the meantime, and say that a dispute over one invoice doesn't hold back the rest.

Ownership is of little use if you can't reach the code. Have the work done in a repository on your own account from the first day.

## A clause checklist, with sample wording

- **Transfer:** present tense, worldwide, for the full term of copyright, covering code, designs, documentation, tests and data models.
- **Timing:** on creation or per paid invoice, never only at the end.
- **People:** the supplier confirms it holds signed assignments and waivers from every employee and subcontractor, and will show them on request.
- **Reused code:** listed in a schedule and licensed permanently. Anything not listed counts as yours.
- **Open source:** list delivered with each release.
- **Help later:** the supplier signs confirming papers within a set number of days, even after the contract ends.
- **AI tools:** the supplier says where they were used. A federal report notes that Canadian case law points to [a human author who exercises skill and judgment](https://ised-isde.canada.ca/site/strategic-policy-sector/en/marketplace-framework-policy/consultation-copyright-age-generative-artificial-intelligence-what-we-heard-report), so protection for code produced mostly by a tool is unsettled.

A starting point for your lawyer, not for signature as it stands:

> The Supplier hereby assigns to the Customer all copyright and other intellectual property rights, worldwide and for their full term, in the Deliverables, effective when each Deliverable is created. The Supplier has obtained from each individual author a written waiver of moral rights in favour of the Customer and its successors, and will provide copies on request. Background Code listed in Schedule B is excluded and is licensed under section X.

### Extra wording when the team is in India

India's law also makes the employer the first owner of staff work, but its rules on assignments contain traps. Under [section 19 of India's Copyright Act](https://www.indiacode.nic.in/bitstream/123456789/1367/1/A195714.pdf), an assignment with no stated period is treated as lasting five years, one with no stated territory is presumed to cover India only, and rights not used within a year lapse unless the assignment says otherwise. It isn't always clear which country's rules decide ownership, so ask your lawyer, and state the period, the territory and that non-use doesn't end the assignment. For tax and cost, see our [worked cost of offshore development from Canada](/insights/offshore-software-development-cost-canada).

## How to fix it after the fact

1. **List the authors.** In the repository, run `git shortlog -sne --all`. It prints every author recorded in the history.
2. **Match each name to a paper.** Employee, agency staff or subcontractor? Look for a signed assignment and a waiver.
3. **Ask for a confirming assignment.** Identify the work by repository name, date and version, and refer to the original contract. Ask while you're still a customer or still owe money.
4. **Register it if the code is valuable.** Under [section 57](https://laws-lois.justice.gc.ca/eng/acts/C-42/section-57.html), an unregistered assignment can lose to a later buyer who paid, didn't know about yours and registered first. The [federal fee was $81](https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/complete-list-fees-copyrights) as of December 2026.
5. **If someone refuses,** price three options: pay for the assignment, accept a broad licence, or rewrite that part.

If you're leaving the supplier at the same time, put these papers near the top of your [software handover checklist](/insights/software-handover-checklist).

## When you don't need to own it

Ownership costs money, and a good licence is sometimes enough. The federal government's own policy, in effect since 2015, is that [the contractor owns what it creates by default](https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=13697), with listed exceptions. If the software isn't what sets your business apart and you can use it, change it and hand it to another developer forever, a licence may do. Insist on ownership if you plan to sell the software, raise investment on it or keep it from competitors.

When you compare suppliers for [custom software development](/services/development), ask each one for its standard ownership clause before you ask for a price.

## Common questions

### Does paying a developer mean you own the code?

No. Payment may give you an implied permission to use the software for its original purpose, but copyright moves only through a document signed by the owner. If your agreement is an email thread and a set of invoices, assume the developer still owns the code and ask for a signed assignment now.

### Is there "work for hire" in Canada?

Canada's Copyright Act has a rule for employees, not a general rule for commissioned work. A contract copied from a US template that calls the code a "work made for hire" and stops there leaves a gap. It needs words that assign the copyright, plus a separate waiver of moral rights.

### Do you need source code escrow?

Usually not, if you own the code and it already sits in a repository you control. Escrow, where a third party holds the code and releases it if the supplier fails, suits licensed products whose source you can't see. Check that someone tests the deposit.

### Can an agency reuse my code for another client?

If you own it, only with your permission. If the agency owns it and you hold a licence, probably yes, unless the licence is exclusive or a confidentiality clause prevents it. Say in the contract which parts are yours alone, and let the agency keep its general know-how.

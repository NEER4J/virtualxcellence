---
title: "AI vendor evaluation checklist: 15 questions to ask"
description: Score two or three AI proposals with 15 questions, each with a good answer, a weak answer and the next step, plus the clauses to settle first.
topic: ai
published: 2026-12-24
query: AI vendor evaluation checklist
page: /services/ai-automation
image: meeting
takeaways:
  - Fifteen questions with evidence tell you more than a 100-line questionnaire with yes or no answers.
  - Rule out a vendor, whatever its total score, if it won't test on your own cases or won't promise in writing not to train on your data.
  - Agree who pays when the underlying AI model is retired. Notice can be as short as two months.
  - List what you keep when you leave, including corrected examples, prompts and test cases, before you sign.
related:
  - vendor-scoring-matrix
  - ai-agent-running-cost
  - ai-agent-security-checklist
sources:
  - Open Contracting Partnership, key questions to ask when buying AI | https://buyingai.open-contracting.org/chapter/17-key-questions-to-ask
  - OpenAI, data controls | https://developers.openai.com/api/docs/guides/your-data
  - OpenAI, model deprecations | https://developers.openai.com/api/docs/deprecations
  - Microsoft, Foundry model lifecycle and support policy | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements
  - Anthropic, model deprecations | https://platform.claude.com/docs/en/about-claude/model-deprecations
  - Civil Resolution Tribunal, Moffatt v. Air Canada, 2024 BCCRT 149 | https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do
  - Office of the Privacy Commissioner of Canada, processing data across borders | https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/
  - OWASP, prompt injection | https://genai.owasp.org/llm2026/llm012026-prompt-injection/
  - ISO, ISO/IEC 42001 | https://www.iso.org/standard/42001
advice: legal
---
Ask each vendor for proof on your own cases, a written promise about your data, the cost at double your volume, who pays when the AI model is retired, and what you keep when you leave. Those five carry the most weight in the 15 questions below. Each one comes with a good answer, a weak answer and what to do about it.

Send the list with your standard supplier questionnaire, which should already cover insurance, finances and general security. If you're a public body, the Open Contracting Partnership's [question bank for buying AI](https://buyingai.open-contracting.org/chapter/17-key-questions-to-ask) goes further into the tender itself.

## Does it work on your cases?

| Question | A good answer | A weak answer, and what to do |
| --- | --- | --- |
| **1. What did it score on our own cases?** | Results on 100 or more of your cases, with the errors listed by type | An accuracy figure from other customers. Run a paid test before you sign |
| **2. What does it do when it isn't sure?** | It stops and passes the case to a person with a reason. You set the limit | "It's rarely wrong." Ask to watch it fail, live |
| **3. Who carries the loss when it's wrong?** | A stated duty to fix, service credits and a liability amount | "Users must check all output." Add the cost of checking to the price |
| **4. What can it read and change, and with whose account?** | A written list, and its own account with the fewest rights that work | An administrator login. Send it to your security team first |

Question 3 matters because the public will hold you to what your system says. In 2024 a British Columbia tribunal found [Air Canada liable for wrong refund advice from its website chatbot](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do). The amount was small, about C$812, and a small claims decision doesn't bind courts. The argument that the chatbot was responsible for itself still failed.

## What happens to your data?

| Question | A good answer | A weak answer, and what to do |
| --- | --- | --- |
| **5. Is our data used to train any model, by you or your suppliers?** | "No", in the contract, naming each AI provider | "Not by default." Ask who can change the default, and get the clause |
| **6. What do you store, where and for how many days?** | A table that includes logs and backups | "We don't store anything." Ask what the support team sees when something breaks |
| **7. Which other companies handle it?** | A current list, notice of changes and a right to object | "Leading cloud providers." Ask for names and countries |
| **8. How do you handle instructions hidden in a document or email?** | Limits on what the agent can do, plus tests they'll show you | "The model ignores them." Assume it won't, and restrict its rights |

"Not by default" can be true and still leave a gap. OpenAI, for example, says data sent to its API [isn't used for training unless you opt in](https://developers.openai.com/api/docs/guides/your-data), but it keeps abuse-monitoring logs for up to 30 days unless it has approved you for stricter controls. A vendor built on that service has to pass those facts on to you. In Canada, the federal private-sector privacy law keeps [you accountable for personal information you send to a processor](https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/).

On question 8, the risk is [prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), where text in a web page, file or email steers the AI. The security body OWASP explains that language models don't separate instructions from data, and calls written rules for the model only a partial control. Be wary of a vendor who says it's solved. Our [AI agent security checklist](/insights/ai-agent-security-checklist) covers the tests.

## What happens after launch?

| Question | A good answer | A weak answer, and what to do |
| --- | --- | --- |
| **9. What will we pay at double the volume, and in a bad month?** | A worked figure and a monthly cap | A unit price only. Work it out yourself with a [running-cost sheet](/insights/ai-agent-running-cost) |
| **10. Which AI model is underneath, and who pays when it's retired?** | The name, the version, and retesting included in the fee | "We always use the latest." Add the clause below |
| **11. How will we find out if quality drops?** | A fixed set of test cases, rerun before every change and shared with you | "We monitor it continuously." Ask for last month's report |
| **12. Who answers when it breaks, and can we switch it off?** | Named hours, response times and a stop control you hold | A shared mailbox. Agree the manual fallback first |

## The question to add: what happens when a model is retired

Many AI products sit on a model from another company, and those models are withdrawn on a schedule the vendor doesn't control. As of December 2026:

- **Anthropic** gives [at least 60 days' notice](https://platform.claude.com/docs/en/about-claude/model-deprecations) for publicly released models. One of them, Claude Sonnet 4.5, was given notice on September 30, 2026 and retired on November 30. Requests to a retired model fail. Some cloud platforms set their own dates for the same models.
- **Microsoft's** main lifecycle page also gives [at least 60 days](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements) for generally available models. Other Microsoft pages show different periods, so ask which one covers your service.
- **OpenAI's** policy is [at least six months for generally available models](https://developers.openai.com/api/docs/deprecations), three months for specialized versions such as its chat and coding variants, and as little as two weeks for previews. Check the date listed for your exact version.

Plan for two months, and ask whether the vendor uses any preview models.

A replacement model can answer differently, so someone must retest prompts, thresholds and rules. Suggested wording, for your lawyer to adapt:

> *The supplier will tell the customer within 10 business days of any notice that a model used in the service will be retired. At its own cost, it will run the agreed test cases on the replacement and share the results before switching. If results fall below the agreed level, the customer may end the contract without penalty and receive a refund of prepaid fees.*

## What do you keep when you leave?

| Question | A good answer | A weak answer, and what to do |
| --- | --- | --- |
| **13. What do we take with us, and in what format?** | Data, corrections your staff made, prompts, rules, test cases and logs, in open formats | "You own your data." Ask about the other five |
| **14. What evidence supports your security claims?** | A current report with its scope and date, covering this product | A logo on a slide. Ask for the report under a confidentiality agreement |
| **15. Can we speak to a customer who has renewed?** | Yes, with a similar volume and process | A case study. Ask why no one is available |

Corrections deserve a line in the contract. Each answer your staff fix is an example that could test the next system. Without a clause, you may leave without any of that work.

For question 14, know what a certificate covers. [ISO/IEC 42001](https://www.iso.org/standard/42001) is a standard for how an organization manages AI. It's a good sign, but it doesn't certify that a product is accurate.

## The scoring sheet

Give 2 points for a good answer with evidence, 1 for a good answer without it and 0 for a weak one. Multiply questions 1, 5, 9, 10 and 13 by three. The maximum is 50.

Here's how two invented vendors compare:

| | Weight | Vendor A | Vendor B |
| --- | --- | --- | --- |
| 1. Our own cases | ×3 | 2 | 2 |
| 5. Training on our data | ×3 | 2 | 0 |
| 9. Cost at double volume | ×3 | 1 | 2 |
| 10. Retired model | ×3 | 1 | 2 |
| 13. What we keep | ×3 | 2 | 2 |
| Other ten questions, out of 20 | ×1 | 14 | 17 |
| **Total out of 50** | | **38** | **41** |

Vendor B scores higher and still can't be chosen. **A zero on question 1 or 5 rules a vendor out until it's fixed, whatever the total.** Weighted scores hide that kind of gap, so write the rule down before the proposals arrive. If price and fit need weighing too, put this total into a wider [vendor scoring matrix](/insights/vendor-scoring-matrix).

## When 15 questions are too many

For a tool that drafts text for one team, holds no personal data and can be cancelled monthly, ask 5, 6 and 13 and get on with it. Use the full list when the system touches customer records, makes or prepares decisions, or writes to your finance or operations systems.

Put the same 15 to us if you're considering our [AI and automation service](/services/ai-automation).

## Common questions

### How is an AI vendor different from any other software vendor?

Its output can be wrong in ways nobody planned, its behaviour can change when the underlying model does, and it may pass your data to another company. A standard questionnaire may not ask about test results on your cases, model changes or training use.

### How do we compare AI proposals that price things differently?

Give every vendor the same three scenarios: normal month, double volume and a bad month with many retries. Ask for a total for each, including support and retesting. Then divide by the number of cases handled without a person, which puts all the proposals on the same footing.

### Should a small company ask for a paid trial?

Yes, if the system will affect customers or money. A short paid test on 100 real cases, with personal details removed where possible, costs less than a year of the wrong contract. Agree the pass mark first, and make sure you keep the test cases and results.

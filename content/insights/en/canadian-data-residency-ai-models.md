---
title: Canadian data residency for AI models: what to check
description: See which AI services can process prompts in Canada, which settings send them abroad, and what federal and Quebec law require before you sign.
topic: ai
only: en
published: 2026-12-24
query: Canadian data residency AI models
page: /services/ai-automation
image: toronto
takeaways:
  - "Stored in Canada" and "processed in Canada" are different promises. Many AI services make only the first.
  - A short list of models can run inside Canada today on Azure, AWS and Google Cloud. Many of the newest can't.
  - Global routing is often the default or cheapest choice. Block it by policy, because one developer's setting can send prompts abroad.
  - Federal private-sector law allows processing abroad with safeguards. Quebec requires a privacy assessment that shows adequate protection, plus a written agreement.
related:
  - quebec-law-25-cloud-supplier-assessment
  - private-llm-vs-api-cost
  - ai-vendor-evaluation-checklist
sources:
  - Microsoft Learn, deployment types for Foundry models | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types
  - Microsoft Learn, region availability for Foundry models | https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
  - AWS, Canada cross-Region inference for Claude Haiku 5.5 | https://aws.amazon.com/about-aws/whats-new/2026/10/claude-haiku-5-5-canada-cris/
  - Google Cloud, Gemini platform release notes | https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes
  - OpenAI, API data residency | https://developers.openai.com/api/docs/guides/data-residency
  - Office of the Privacy Commissioner, processing personal data across borders | https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/
  - Légis Québec, private-sector privacy act | https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1
  - US Department of Justice, CLOUD Act white paper | https://www.justice.gov/d9/press-releases/attachments/2019/04/10/department_of_justice_cloud_act_white_paper_2019_04_10_final_0.pdf
advice: legal
---

Ask three separate questions about any AI service: where prompts and answers are stored, where the model runs, and who can legally demand the data. As of December 2026, some models on Azure, AWS and Google Cloud can run entirely in Canada. Many popular ones can't, and a single setting often decides which case you're in.

## Three questions that get treated as one

**Where is it stored?** Files, chat history, search indexes and logs sit on disks somewhere. Most large providers can keep these in Canada.

**Where does the model run?** To answer, the model has to read your prompt in plain text on a machine somewhere. Providers call this processing, or inference. It may last a second, but if your contract says "processed in Canada", that second counts.

**Who can legally reach it?** A provider may have to answer to a foreign court even for data kept in Canada. Location doesn't settle this one.

A supplier who replies "yes, we're in the Canadian region" may have answered only the first question.

## Who can process in Canada

This table covers common set-ups, not every model. It reflects the providers' own documentation as found in December 2026, and the lists change often, so confirm the row you need in your own account.

| Service and set-up | Storage | Where the model runs |
| --- | --- | --- |
| Azure OpenAI, Global Standard | Your Azure geography | [Any Azure region](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) |
| Azure OpenAI, Data Zone | Your Azure geography | Inside the US, EU or Asia Pacific zone. [No Canadian zone is listed](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) |
| Azure OpenAI, Regional Provisioned in Canada East | Canada | Canada. Microsoft's table includes [GPT-5](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability). Check GPT-5.1 and newer models in your own portal. You reserve and pay for capacity |
| Azure OpenAI, Standard in Canada East | Canada | Canada, where a model is offered this way. Microsoft's forum answers disagree on which ones are |
| Amazon Bedrock, Canada profile | Canada | [Montreal and Calgary only](https://aws.amazon.com/about-aws/whats-new/2026/10/claude-haiku-5-5-canada-cris/), for Claude Haiku 5.5. AWS warns that later models may not be added |
| Amazon Bedrock, US or global profile | Your source region by default. For OpenAI models, content flagged as abuse [may be kept for up to 30 days](https://aws.amazon.com/blogs/machine-learning/access-openai-gpt-models-on-amazon-bedrock-from-canada-with-cross-region-inference/) in the region that processed it | [Canada and the US, or any commercial region](https://aws.amazon.com/blogs/machine-learning/access-openai-gpt-models-on-amazon-bedrock-from-canada-with-cross-region-inference/) |
| Google Cloud, Gemini 3.8 Flash, Montreal endpoint | Canada | [Canada, since November 2026](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) |
| Google Cloud, global endpoint | Not guaranteed | [Any Google Cloud location](https://docs.cloud.google.com/gemini-enterprise-agent-platform/resources/data-residency) |
| OpenAI's own API, Canada project | Canada | [Not promised in Canada](https://developers.openai.com/api/docs/guides/data-residency). Storage is offered, regional processing isn't |
| Anthropic's own API | US | [US or global](https://platform.claude.com/docs/en/manage-claude/data-residency) |
| Microsoft 365 Copilot | Follows your Microsoft 365 data location | Canadian processing is [expected in 2027](https://www.microsoft.com/en-us/copilot/blog/2025/11/04/microsoft-offers-in-country-data-processing-to-15-countries-to-strengthen-sovereign-controls-for-microsoft-365-copilot/) |

For the Azure "Standard" row, [answers on Microsoft's own forum](https://learn.microsoft.com/en-us/answers/questions/5930915/azure-openai-models-availability-in-canada-east-ce) conflict. Trust what the deployment screen offers in your subscription, filtered by Canada East and deployment type.

If none of the listed models does the job, another route is an openly licensed model on servers you rent in Canada. That has its own costs, which we work through in [self-hosted LLM or paid API](/insights/private-llm-vs-api-cost).

## The settings that quietly send prompts abroad

Your resource can be in Canada, your invoice can say Canada, and the prompts can still leave. Look for these four:

- **Azure:** Microsoft suggests [starting with Global Standard](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types), which has the lowest price and gets new models first. A rushed developer will pick it. An Azure Policy rule can [refuse that deployment type](https://learn.microsoft.com/en-us/azure/foundry-classic/foundry-models/how-to/configure-deployment-policies). Microsoft's example names Global Standard only, so list the other global and data zone types too.
- **AWS:** the profile name gives it away. For Claude Haiku 5.5, the `ca.` prefix stays in Canada, while `us.` and `global.` can leave. Administrators can [deny global routing](https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html) across the organization.
- **Google Cloud:** avoid the `global` location. The [restrict endpoint usage](https://docs.cloud.google.com/docs/security/compliance/restrict-endpoint-usage) policy can block it, although Google says the policy alone isn't a residency commitment.
- **Copilot Studio and Power Platform:** look for ["Move data across regions"](https://learn.microsoft.com/en-us/power-platform/admin/geographical-availability-copilot). For Canadian environments, Microsoft lists the United States as the place where the AI service runs once that is allowed. With it off, some features stop working. Microsoft also says [not every model follows the setting](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability), so check the model each agent uses.

Then prove it. On AWS, the audit log's `inferenceRegion` field shows [which region handled a rerouted request](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html). On any platform, ask the supplier for a screenshot of the deployment type and a week of logs, and repeat the check every quarter.

## The copies people forget

The model isn't the only place your text goes. Ask about each of these by name:

- the search index and embeddings (the numeric copies used to find similar text)
- conversation history and application logs
- monitoring tools and error reports
- backups
- abuse monitoring, where flagged prompts can be kept for human review
- support staff who can open your environment from another country

On abuse monitoring, get a written answer. A reply on Microsoft's forum says its documentation [makes no commitment for Canada](https://learn.microsoft.com/en-gb/answers/questions/5979119/data-residency-are-azure-openai-abuse-monitoring-h) on where the reviewers sit, although it does for Europe. That is a forum reply, not a contract term.

## What the law asks for

**Federal.** The privacy commissioner's guidance says PIPEDA, the federal private-sector law, [doesn't prohibit sending personal information abroad](https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/) for processing. You stay accountable for it. You need a contract or other means giving comparable protection. The guidance also says to tell people plainly that their information may be processed in another country and reached by authorities there. In [September 2026 guidance](https://www.priv.gc.ca/en/privacy-topics/privacy-for-businesses/appropriate-handling-of-personal-information/gd_third-party_202609/), the commissioner also asks organizations to identify every jurisdiction a provider or its subcontractors would use. Comments on that document closed on December 4, so it may still change.

Bill C-36 would replace PIPEDA's private-sector rules. As of December 2026 it is [at second reading](https://www.parl.ca/legisinfo/en/bill/45-1/c-36) in the House of Commons, so PIPEDA still applies.

**Quebec.** Section 17 of the private-sector act requires a [privacy impact assessment before personal information leaves Quebec](https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1). The information may go only if the assessment shows it would be adequately protected, and a written agreement must reflect the result. This also applies when a supplier outside Quebec holds or processes the information for you. The rule is about leaving Quebec, so a Toronto data centre counts. Our guide to [assessing a cloud supplier under Law 25](/insights/quebec-law-25-cloud-supplier-assessment) goes step by step.

**Federal contracts.** For Protected B, Protected C and classified information, departments must [evaluate computing facilities in Canada, or in federal premises abroad, as a principal option](https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=32601). A solicitation can turn that into a firm clause that stored data stays in Canada, so read each one's security section. Provincial public bodies and health organizations have their own rules, so ask the client for the exact wording.

**Foreign demands.** Under the US CLOUD Act, a provider under US jurisdiction can be ordered to produce data it controls [wherever it is stored](https://www.justice.gov/d9/press-releases/attachments/2019/04/10/department_of_justice_cloud_act_white_paper_2019_04_10_final_0.pdf). A Canadian region doesn't change that. If this is the actual worry, the discussion is about who runs the service, and region settings won't help.

## A clause you can adapt

Have your lawyer adjust this before use:

> Customer content, including prompts, attachments, outputs, embeddings and logs that contain them, will be stored and processed only in Canada. Processing includes model inference. The supplier will list any exception in Schedule A, with the country, purpose and retention period, and will not add one without the customer's prior written consent. On request, the supplier will provide logs showing the region in which requests were processed.

If a supplier can't sign the second sentence, you've learned what you needed to know. Our [AI and automation team](/services/ai-automation) can map each data flow and set the policies that block global routing.

## Common questions

### Does PIPEDA require data to stay in Canada?

No. The federal law puts duties on the organization and doesn't fix a location. Your requirement is more likely to come from a client contract, a public-sector rule, Quebec's assessment duty or your own policy. Find that source first, because its wording decides whether storage alone is enough.

### Is Azure OpenAI in Canada East enough on its own?

Not by itself. The resource can be in Canada East while the deployment type is Global Standard, and then a prompt may be processed in any Azure region. Check the type of every deployment, and block the global and data zone types by policy so nobody can add one later.

### Do in-Canada models cost more or perform worse?

They can cost more. On Azure, Microsoft gives Global Standard [the lowest price](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types), and reserved capacity costs money even when idle. The choice of models is narrower too. A smaller in-Canada model may still be good enough, so test it on your own documents before deciding that you need an exception.

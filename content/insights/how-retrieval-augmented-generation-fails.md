---
title: Where retrieval-augmented generation goes wrong
description: Trace a wrong RAG answer to its cause in five checks, score the search and the writing separately, and fix the right part before you change models.
topic: ai
published: 2026-12-24
query: why RAG gives wrong answers
page: /lab
image: code-poster
takeaways:
  - Look at the passages the search returned before you blame the model. If the answer isn't in them, a better model can't find it.
  - Score three things separately. They are whether the right passage was found, whether the answer matches it, and whether the system declines when there's nothing to find.
  - In the example below, 9 of 18 failures come from search and only 3 from the model's reading.
  - Don't use RAG to count, add up or list everything. Use a report or a database query.
related:
  - ai-search-file-permissions
  - how-to-test-an-ai-agent
  - microsoft-365-copilot-vs-custom-assistant
  - private-llm-vs-api-cost
sources:
  - Barnett and others, Seven Failure Points When Engineering a Retrieval Augmented Generation System | https://arxiv.org/pdf/2401.05856
  - Google Research, the role of sufficient context in RAG | https://research.google/blog/deeper-insights-into-retrieval-augmented-generation-the-role-of-sufficient-context/
  - Joren and others, Sufficient Context, ICLR 2025 | https://arxiv.org/pdf/2411.06037
  - Anthropic, Contextual Retrieval, September 2024 | https://www.anthropic.com/news/contextual-retrieval
  - Anthropic, Demystifying evals for AI agents | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
---

RAG gives wrong answers for two main reasons: the search handed the model the wrong passages, or the model misused the right ones. Retrieval-augmented generation always works in those two steps, first finding passages in your documents, then writing an answer from them. Check the passages first. If the answer isn't in them, a better model won't rescue it.

## Trace one bad answer before changing anything

Take a real complaint, such as "it told me I have 15 days of leave and it's 20". Ask your supplier or developer for the log entry showing which passages the search returned. Then go down this list and stop at the first "no".

1. **Is the answer in any document?** If not, the system should have declined. Go to failure 4.
2. **Can the system read that document?** Scanned pages, tables and slides may have gone in as blanks or jumbled text. Look at the stored text, not the original file, and fix the import.
3. **Did the right passage reach the model?** If not, it's a search problem. Go to failure 1.
4. **Was it the current version?** If not, go to failure 2.
5. **Does the answer match the passage?** If not, the model misread it or left something out. Try [asking a two-part question as two](https://arxiv.org/pdf/2401.05856).

Twenty traced complaints are usually enough to show which part of the system needs the money. If the supplier can't show you the returned passages, that's the first thing to fix.

## The four failures to test for

| Failure | How it looks to staff | Test | Usual fix |
| --- | --- | --- | --- |
| **1. Right passage not found** | "It says there's no policy, but there is" | Real questions, each paired with the passage that answers it | Combine keyword and meaning-based search, and improve how documents are split |
| **2. Old version found** | A confident answer that was true last year | Questions where the policy has changed | Status, version and expiry date on every document. Only current ones are searched |
| **3. Access rule ignored** | Someone sees a figure they shouldn't | The same question from people with different roles | Filter by permission before searching, not after |
| **4. Answer invented** | A plausible rule nobody can find | Questions your documents don't answer | A minimum relevance score and a clear "not found" reply |

The third is a security incident, and it needs its own tests. We cover them in [keeping file permissions intact in AI search](/insights/ai-search-file-permissions).

The first covers more than one fault. [A study of three RAG systems](https://arxiv.org/pdf/2401.05856) separates documents that ranked too low to be returned from documents that were returned but dropped before the model saw them. Ask which one you have. Two root causes are also easy to miss.

**Different words.** Staff ask about "holiday" and the policy says "annual leave". Meaning-based search, which compares ideas instead of exact words, handles that well. It's weaker on codes and names. Anthropic's example is a search for "TS-999" that might find [text about error codes in general but miss the exact one](https://www.anthropic.com/news/contextual-retrieval).

**Passages that lost their context.** Documents are cut into pieces before they're searched. A piece reading "revenue grew by 3% over the previous quarter" [doesn't say which company or which quarter](https://www.anthropic.com/news/contextual-retrieval). Your version might be "the limit is 220 dollars" with the heading "Hotels, major cities" left behind on the previous piece.

The fourth is worse than it sounds, because poor passages can make a model more confident. In [a Google Research test](https://research.google/blog/deeper-insights-into-retrieval-augmented-generation-the-role-of-sufficient-context/), a model called Gemma answered 10.2% of questions wrongly with no documents, and 66.1% when it was given passages that didn't hold the full answer. The [research paper behind it](https://arxiv.org/pdf/2411.06037) also has a table with a lower figure for that model, so rely on the direction and not the number.

## Score the search and the writing separately

One accuracy figure tells you the system is poor without saying why. Use a sheet with one row per question:

| Column | What to enter |
| --- | --- |
| Question | In the words staff really use, spelling mistakes included |
| Right passage | Document, section and version, or "none exists" |
| Found in the top five? | Yes or no |
| Answer supported by the passage it cites? | Yes, partly or no |
| Declined? | Yes or no |

Include questions with no answer. Anthropic advises testing [both where a behaviour should occur and where it shouldn't](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). If every question has an answer, you'll reward a system that never says "I don't know".

### An example with 60 questions

These results are invented. 45 questions have an answer in the library and 15 don't.

| Stage | Result | Failures |
| --- | --- | --- |
| Right passage in the top five | 36 of 45 (80%) | 9 search failures |
| Correct answer when the passage was found | 33 of 36 (92%) | 3 reading failures |
| Declined when nothing existed | 9 of 15 (60%) | 6 inventions |
| **Good outcomes overall** | **42 of 60 (70%)** | **18** |

A more expensive model would address the 3 reading failures and perhaps some of the 6 inventions. It can't touch the 9 where the passage never arrived. Raise the search from 36 to 42 of 45 with the same model, and correct answers go from 33 to about 38.

**The rule: fix the row with the most failures, retest all 60, then look at the next one.**

## Fix things in this order

Steps 1 to 4 deal with search failures, step 5 with inventions and step 6 with reading failures.

1. **Clean the library.** Remove duplicates and expired policies, and give each document an owner.
2. **Search by keyword and by meaning together.** Add a short list of your own terms and abbreviations.
3. **Keep the heading with each passage.** Store the document title, section and date alongside the text.
4. **Fetch more passages, then re-rank them.** A second step puts the most relevant ones on top.
5. **Set the "not found" rule.** Tell the model to answer only from the passages, cite them, and say when they don't cover the question.
6. **Then compare models**, on the same questions.

Steps 2 to 4 can help a lot. In Anthropic's own tests from 2024, adding context to each passage and combining both kinds of search cut the share of relevant passages missed in the top 20 [from 5.7% to 2.9%, and re-ranking took it to 1.9%](https://www.anthropic.com/news/contextual-retrieval). That's a vendor testing its own method on code, fiction and research papers, so treat it as a reason to try, not a forecast.

Be careful with step 5. A relevance score isn't a probability, and a good cut-off for one library is wrong for another. Run your 60 questions, list the best score for each, and choose the point that best separates the 45 from the 15. Set it higher and the system invents less but turns away more good questions.

## Watch failure 1 happen

The knowledge search in our [Innovation Lab](/lab#knowledge-search) runs the search step on a small, fictional policy library. As an employee, ask "How much annual leave do I get?" and the right passage appears. Ask "How much holiday do I get?" and nothing does, because the demo matches words only. It declines instead of guessing, which is the better way to fail.

Then ask "What salary increase can I give?" as an employee and again as a manager. The passage appears only for the manager.

## When RAG is the wrong tool

- **Counting and totals.** "How many contracts expire in March?" needs every contract, and RAG reads only a handful of passages. Use a database query or a report.
- **A small library.** Anthropic's 2024 guideline is that below about 200,000 tokens, or [roughly 500 pages](https://www.anthropic.com/news/contextual-retrieval), you can give the model everything with each question and skip the search. Compare the cost per question first.
- **A few fixed questions.** If 20 questions make up most of the demand, write 20 good answers and publish them.
- **Contradictory policies.** If two departments disagree on a rule, the system will quote one of them. Settle the rule first.

## Keep testing after launch

People will ask things you didn't foresee. The same study of three systems concluded that RAG [can only be validated in operation](https://arxiv.org/pdf/2401.05856). Log each question with its passages, give staff a "this is wrong" button, trace those reports with the five checks above, and add each one to your sheet. Retest whenever the documents, the settings or the model change. Our guide to [testing an AI agent](/insights/how-to-test-an-ai-agent) explains how far you can trust a score from a small set.

## Common questions

### Does RAG stop an AI from making things up?

No. It gives the model better material and lets you check the source, which helps. The model can still misread a passage, or fill the gap when nothing relevant was found. Require a link to the passage in every answer, and test with questions your documents don't cover.

### Would a bigger or newer model fix it?

Only the part that fails after the right passage arrives. Test it cheaply: paste the correct passages and the question into the current model by hand. If the answer is now right, the model is fine and the search needs work. If it's still wrong, compare models.

### How long should each passage be?

There's no single right size. Short passages match precisely but lose context, and long ones carry context but bring noise. Start by splitting at the document's own headings, then try two sizes on the same questions.

### How many test questions do we need?

Start with 20 to 50 drawn from real use, including some that should be declined. That's enough to find the biggest fault. Don't quote an accuracy figure outside the project until the set is much larger.

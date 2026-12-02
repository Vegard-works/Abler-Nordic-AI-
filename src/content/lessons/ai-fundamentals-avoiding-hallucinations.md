---
id: lesson-003
slug: ai-fundamentals-avoiding-hallucinations
title: "Avoiding and catching hallucinations"
summary: "Why AI assistants sometimes state incorrect things with total confidence, the conditions that make it more likely, and a concrete verification habit to build into every investment workflow."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-03"
lastUpdated: "2026-11-03"
lastVerified: "2026-11-03"
version: "1.0"
tags: ["fundamentals", "verification", "hallucinations"]
relatedContent: ["ai-fundamentals-writing-good-prompts", "ai-fundamentals-ai-vs-search", "working-with-annual-reports"]
sources:
  - label: "Anthropic — Reducing hallucinations"
    url: "https://docs.claude.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-03"
track: beginner
moduleNumber: 1
lessonNumber: 3
estimatedMinutes: 12
prerequisites: ["ai-fundamentals-writing-good-prompts"]
hook: "A wrong number stated with total confidence looks identical to a correct one — which is why verification can't be optional."
conceptChunks:
  - heading: "Why it happens"
    text: "A hallucination is fluent, plausible-sounding text that is factually wrong. The model is generating the statistically likely next piece of text, not retrieving a verified fact, and it has no internal signal that tells 'I am certain' apart from 'I am guessing' — both can come out sounding equally confident."
    icon: "Brain"
  - heading: "When the risk spikes"
    text: "Risk rises sharply with no source document attached, with obscure, private or recent facts unlikely to appear in training data, with questions that invite a specific-sounding number or name, and in long conversations where earlier context gets diluted or the model starts extrapolating instead of referring back to what was given."
    icon: "AlertTriangle"
  - heading: "Ground it, require citation"
    text: "Give the model the actual source document instead of asking it to recall from memory, and require it to quote the exact sentence behind any claim. Explicitly tell it that saying 'this isn't in the document' is a good, preferred answer — not a failure to be worked around."
    icon: "ShieldCheck"
  - heading: "Spot-check, every time"
    text: "Before using any number or quote in real work, verify it independently against the primary source — every time, not only when something looks suspicious. Re-verify after any revision or extension too, since new unverified claims can slip in even when the first draft checked out completely fine."
    icon: "SearchCheck"
learningObjectives:
  - "Explain, in plain terms, why a language model can state an incorrect fact confidently."
  - "Identify the conditions (no source document, specific numbers, obscure facts, long conversations) where hallucination risk is highest."
  - "Apply a source-and-quote verification habit to any AI-generated claim before relying on it."
commonMistakes:
  - "Treating a confident tone as evidence of accuracy — tone and correctness are unrelated in generated text."
  - "Asking for a specific figure (a date, a percentage, a name) with no source document attached, then using the answer without checking it."
  - "Verifying the first draft of an analysis but not re-verifying after asking the model to revise or extend it, where new unverified claims can slip in."
knowledgeCheck:
  - question: "An AI assistant gives you a specific statistic with no document attached and states it very confidently. What does the confident tone tell you about whether it is correct?"
    options:
      - "Nothing reliable — confidence in generated text is not evidence of accuracy."
      - "It means the answer is almost certainly correct."
      - "It means the model looked the number up in a live database."
      - "It means the number came from Abler Nordic's own records."
    correctIndex: 0
    explanation: "Language models generate fluent, confident-sounding text regardless of whether the underlying claim is accurate. Confidence of tone and correctness are two separate things, so any specific claim without a visible source needs independent verification."
  - question: "Which of these requests carries the LOWEST hallucination risk?"
    options:
      - "\"What was this private company's EBITDA margin in 2019?\" with no document provided."
      - "\"Summarize the risk factors in the attached filing, quoting the exact sentence for each one you list.\""
      - "\"What is the exact headcount of this company today?\" with no document provided."
      - "\"List every board member this company has ever had.\" with no document provided."
    correctIndex: 1
    explanation: "Asking the model to work only from a document you supplied, and to quote its source, is a grounded task with a built-in check. The other options ask the model to recall specific facts from memory with no way to verify them."
followUpLessons: ["ai-fundamentals-ai-vs-search", "structured-prompting-for-analysis"]
---

## Why this matters

In investment work, a single wrong number that goes unchecked — a margin, a date, a covenant term — can propagate into a memo, a model, or a committee decision. AI assistants will sometimes produce incorrect information stated with exactly the same confident tone as correct information. Knowing when that risk is highest, and building a habit of checking, is not optional for this platform's intended use.

## The practical explanation

A "hallucination" is fluent, plausible-sounding output that is factually wrong. It happens because a language model is generating the statistically likely next piece of text, not retrieving a verified fact from a database. It has no internal mechanism that distinguishes "I am certain" from "I am guessing" — both can come out sounding equally confident.

Hallucination risk is not constant. It rises sharply under a few conditions:

- **No source document is provided**, and the model is asked to recall a specific fact (a date, a number, a name) from training data alone.
- **The fact is obscure, private, or recent** — the kind of detail unlikely to appear often, or at all, in public training data (private company financials are a clear example).
- **The question invites a specific-sounding answer** — numbers, dates and proper nouns are exactly the kind of detail a model can "round off" to something plausible rather than admit it doesn't know.
- **Long conversations**, where earlier context can get diluted or where the model starts extrapolating rather than referring back to what was actually given.

The reliable countermeasure is not a smarter prompt alone — it's a verification habit:

1. **Ground the task.** Give the model the actual source document rather than asking it to recall facts from memory.
2. **Require citation.** Ask it to quote the exact sentence or point to the exact location supporting any specific claim.
3. **Allow "not found."** Explicitly tell the model it's acceptable — preferred — to say the information isn't in the material rather than filling the gap.
4. **Spot-check the output.** Before using any number or quote in real work, verify it independently appears in the primary source, every time, not just when something looks suspicious.

## An investment-relevant example

Suppose you ask, with nothing attached: "What was Fictional Co's revenue growth rate last year?" Fictional Co does not exist, but imagine it stands in for a real private portfolio company. An assistant with no document to work from may produce a specific-sounding percentage anyway. That number is not grounded in anything verifiable — treat it as fabricated until proven otherwise.

Now compare: you paste the actual (synthetic, for this example) text of Fictional Co's board report and ask: "What was Fictional Co's revenue growth rate last year, according to this report? Quote the exact sentence." The model now has something to point to, and you can check that sentence yourself in seconds. The task changed from "recall" to "extract and cite," which is a much safer use of the tool.

## Step-by-step: a verification habit

1. Before accepting any specific claim (a number, date, name, quote) from an AI assistant, ask: "Was this grounded in a document I gave it, or did it come from the model's general knowledge?"
2. If it came from general knowledge and the claim is specific and consequential, do not use it until you've checked it against a primary source.
3. When you do provide a source document, explicitly ask the model to quote or cite the exact passage behind each claim.
4. Periodically audit: pick a handful of claims from a longer AI-assisted output and manually verify them against the source, even if nothing looks obviously wrong — this builds calibration for how often and where issues appear.
5. Treat "I don't know" or "this isn't in the document" as a good answer, not a failure — and explicitly tell the model that in your prompt, since some models default to guessing rather than admitting a gap.

## Reusable prompt

```
Using ONLY the document below, [YOUR TASK]. For every specific claim, number, date or
quote you include, add the exact sentence from the source it is based on in brackets
immediately after it. If the document does not contain information needed for any part
of the task, state explicitly that it is not present rather than filling the gap from
general knowledge.

[PASTE SOURCE DOCUMENT]
```

## Hands-on exercise

Pick any public company's real, published annual report or press release. Ask an AI assistant two things in sequence: first, with no document attached, ask for three specific figures from that company's latest results. Then paste the actual document and ask the same question with the citation requirement above. Compare the two sets of answers against the real document.

**Expected output:** the first (ungrounded) attempt will likely contain at least one figure that is wrong, outdated, or invented; the second (grounded, cited) attempt should produce figures you can verify directly against the quoted sentence.

## What to learn next

Continue to **AI vs. traditional search** to understand why an AI assistant without a live retrieval tool is a fundamentally different kind of system than a search engine — and when you need the latter instead.

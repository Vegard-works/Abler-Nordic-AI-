---
id: lesson-001
slug: ai-fundamentals-what-is-ai
title: "What AI actually is"
summary: "A practical, jargon-light explanation of large language models and what that means for how you use them at work."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-02"
lastUpdated: "2026-11-02"
lastVerified: "2026-11-02"
version: "1.0"
tags: ["fundamentals", "llm-basics"]
relatedContent: ["ai-fundamentals-writing-good-prompts", "ai-fundamentals-avoiding-hallucinations"]
sources:
  - label: "Anthropic — Claude overview documentation"
    url: "https://docs.claude.com/en/docs/about-claude/models/overview"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-02"
track: beginner
moduleNumber: 1
lessonNumber: 1
estimatedMinutes: 10
prerequisites: []
hook: "A large language model doesn't know facts the way a database does — it generates plausible text, which is why verification matters."
conceptChunks:
  - heading: "It's a prediction engine"
    text: "An LLM generates text by predicting the next word based on patterns learned during training. It is not retrieving a stored, verified answer — which is why confident-sounding output can still be wrong."
    icon: "Brain"
  - heading: "Great at transformation"
    text: "Give it information directly (a pasted document, data you provide) and ask it to summarize, restructure or draft from that — this plays to its core strength and is highly reliable."
    icon: "FileText"
  - heading: "Weak at unaided recall"
    text: "Ask it to recall a specific fact with no source attached, and treat any answer as an unverified claim to check — not a guaranteed truth."
    icon: "AlertTriangle"
  - heading: "No memory of your org"
    text: "The model has no persistent memory of Abler Nordic's portfolio, deal terms or colleagues unless you give it that context directly in the conversation, or it has been connected to an approved internal system. Treat every conversation as starting from a blank slate unless you've supplied the relevant background yourself."
    icon: "Lock"
learningObjectives:
  - "Explain in plain language what a large language model (LLM) does when you send it a message."
  - "Distinguish what current AI assistants are reliably good at from what they are not."
  - "Identify two investment-relevant tasks where an LLM is a good fit and one where it is not."
commonMistakes:
  - "Assuming the assistant 'knows' things the way a database does — it generates plausible text based on patterns, which is why verification matters."
  - "Assuming one bad answer means the tool is useless, rather than adjusting the prompt or breaking the task down."
followUpLessons: ["ai-fundamentals-writing-good-prompts", "ai-fundamentals-ai-vs-search"]
knowledgeCheck:
  - question: "You ask an AI assistant a question with no supporting document attached, and it gives you a confident, specific number. What should you do?"
    options:
      - "Trust it — the model is usually right."
      - "Treat it as an unverified claim and check it against a primary source."
      - "Ask the question again until you get a different number."
      - "Assume the number is fabricated and discard the tool entirely."
    correctIndex: 1
    explanation: "Confidence in tone is not evidence of accuracy. The correct habit is verification against a primary source, not blind trust or blanket rejection."
  - question: "Why is pasting a document into the model and asking it to summarize a stronger use case than asking it to recall a fact from memory?"
    options:
      - "Summarization is a transformation task over information already provided, which plays to the model's core strength."
      - "The model has a live connection to every public database."
      - "Both tasks are equally reliable, so it doesn't matter."
      - "Recall tasks are always faster to compute."
    correctIndex: 0
    explanation: "LLMs are strongest when the needed information is present in the prompt and the task is transformation, summarization or reasoning over it — not unaided recall of an unverified fact."
---

## Why this matters

Every workflow on this platform assumes you understand one thing: what you're actually talking to when you use an AI assistant like Claude, ChatGPT or Gemini. Get this right and everything else — prompting, verification, knowing when to trust an output — gets much easier.

## The practical explanation

A large language model (LLM) is a system trained on enormous amounts of text to predict, step by step, what text should come next given what came before. When you ask it a question, it isn't retrieving a stored answer — it is generating a response, token by token, based on patterns learned during training.

Three consequences follow directly from this:

1. **It can produce fluent, confident-sounding text that is wrong.** This is usually called a "hallucination." The model isn't lying — it has no concept of lying — it is producing the statistically plausible continuation, which is usually correct but is not guaranteed to be.
2. **It has no persistent memory of your organization** unless you give it that context in the conversation (or it has been connected to your systems through an approved integration). It does not already know Abler Nordic's portfolio, your deal terms, or your colleagues.
3. **It is extremely good at transforming, summarizing, structuring and drafting text you give it**, and increasingly good at multi-step reasoning, because those tasks play to the strength of a well-trained pattern-completion system with a very large context window.

## An investment-relevant example

Suppose you paste the text of a public annual report into Claude and ask: "Summarize the three biggest risk factors mentioned in this filing." This plays to the model's strength — the information is in front of it, and the task is transformation (extract and compress), not recall.

Now suppose you ask, with no document attached: "What was Company X's net interest margin last quarter?" The model may produce a plausible-sounding number. Unless it has live, verified access to that data, it is likely guessing or working from stale and possibly incorrect training data. This is a task it is poorly suited to without being given the source data directly.

## Step-by-step: deciding if a task fits

1. Ask: "Is the information the model needs present in what I'm giving it (the prompt, an attached document, an approved connected system)?" If yes, you're in good territory.
2. Ask: "Is this a transformation, drafting, summarization or reasoning task over that information?" If yes, this is a strong use case.
3. Ask: "Am I instead asking it to recall a specific, verifiable fact it wasn't given?" If yes, treat any answer as an unverified claim to be checked against a primary source before you rely on it.

## Reusable prompt

```
I'm going to give you [DOCUMENT OR DATA]. Based ONLY on the content I provide below —
not on any outside knowledge — do the following: [TASK].
If the document does not contain enough information to complete part of the task, say so explicitly
rather than filling the gap from general knowledge.

[PASTE DOCUMENT OR DATA HERE]
```

## Hands-on exercise

Paste any public company's latest earnings press release into Claude and ask it to list the three most important numbers disclosed, with the exact source sentence for each. Check that every number it reports actually appears in the text you pasted.

**Expected output:** three figures, each with a direct quote or page reference back to the source text — not figures that merely sound plausible.

## Knowledge check

- Question: "You ask an AI assistant a question with no supporting document attached, and it gives you a confident, specific number. What should you do?"
  - A) Trust it — the model is usually right.
  - B) Treat it as an unverified claim and check it against a primary source. *(correct)*
  - C) Ask the question again until you get a different number.
  - D) Assume the number is fabricated and discard the tool entirely.
  - Explanation: Confidence in tone is not evidence of accuracy. The correct habit is verification against a primary source, not blind trust or blanket rejection.

## What to learn next

Continue to **Writing a good prompt** to learn the structural habits that make these tools dramatically more reliable and useful.

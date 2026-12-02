---
id: lesson-002
slug: ai-fundamentals-writing-good-prompts
title: "Writing a good prompt"
summary: "The small number of structural habits that turn a vague AI request into a consistently useful one — with a reusable template for investment work."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-02"
lastUpdated: "2026-11-02"
lastVerified: "2026-11-02"
version: "1.0"
tags: ["fundamentals", "prompting"]
relatedContent: ["ai-fundamentals-what-is-ai", "ai-fundamentals-avoiding-hallucinations", "structured-prompting-for-analysis"]
sources:
  - label: "Anthropic — Prompt engineering overview"
    url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-02"
track: beginner
moduleNumber: 1
lessonNumber: 2
estimatedMinutes: 12
prerequisites: ["ai-fundamentals-what-is-ai"]
hook: "A one-line request like 'summarize this' gets a generic answer back — the fix is structure, not a better tool."
conceptChunks:
  - heading: "Four-part structure"
    text: "A reliable prompt has four parts: context (who you are and what the output is for), task (the specific action, stated precisely, not vaguely), format (how it should be structured — a table, a list, a memo, a word count), and constraints (what to base it on, what to flag, what to avoid). Most disappointing answers are missing one of these four, not a sign the model can't do the task."
    icon: "Layers"
  - heading: "Show it an example"
    text: "Give the model a short example of the exact output you want — a one-shot example. Models match a concrete pattern far more reliably than they follow an abstract description of a format, so showing the shape of the answer often does more work than describing it in words alone."
    icon: "FileText"
  - heading: "Iterate, don't restart"
    text: "Treat the first response as a draft of an ongoing conversation, not a final verdict. If it's close but not right, say exactly what to change — 'shorten the market section, add a risk column' — rather than rewriting the whole prompt from scratch each time it falls short."
    icon: "ArrowRight"
  - heading: "Vague in, vague out"
    text: "'Review this term sheet' with no further detail forces the model to guess your audience, your depth and your focus, producing a shallow, generic response. Naming the task, the reader and the format turns the same request into something you can act on immediately, instead of reworking it yourself."
    icon: "AlertTriangle"
learningObjectives:
  - "Apply a four-part structure (context, task, format, constraints) to turn a vague request into a specific one."
  - "Explain why giving the model an example of the output you want improves consistency."
  - "Rewrite a weak, one-line prompt into a prompt that reliably produces usable output."
commonMistakes:
  - "Writing a single vague sentence ('summarize this') and expecting the model to guess the level of detail, audience and format you actually need."
  - "Omitting the output format, so you get a wall of prose when you needed a table, or a short answer when you needed a structured memo."
  - "Never iterating — treating the first response as final instead of refining the prompt when the output misses the mark."
knowledgeCheck:
  - question: "You ask an AI assistant to 'review this term sheet' with no further detail and get a generic, shallow response. What is the most likely cause?"
    options:
      - "The model is not capable of reviewing term sheets."
      - "The prompt did not specify the task, the audience, the format, or what to focus on, so the model had to guess."
      - "Term sheets are too long for any AI assistant to process."
      - "You need a different, more expensive model."
    correctIndex: 1
    explanation: "Vague prompts produce vague, generic output because the model has no way to know what 'review' should mean to you specifically. Adding context, a precise task, and a format fixes this far more often than switching tools."
  - question: "Why is it often useful to show the model a short example of the exact output format you want?"
    options:
      - "It is required for the model to function at all."
      - "It has no real effect on the output."
      - "It anchors the model's response to a concrete structure, reducing variation and guesswork."
      - "It makes the model respond faster."
    correctIndex: 2
    explanation: "An example output (sometimes called a 'one-shot' example) gives the model a concrete pattern to match, which tends to produce more consistent, usable results than a description of the format alone."
followUpLessons: ["ai-fundamentals-avoiding-hallucinations"]
---

## Why this matters

The single biggest driver of whether an AI assistant is useful to you is not which tool you use — it's how you ask. Two analysts using the same tool can get wildly different quality of output because one writes a one-line request and the other structures the request. This lesson gives you a repeatable structure so you spend less time re-prompting and more time using the output.

## The practical explanation

A prompt that reliably produces good output usually has four parts, in roughly this order:

1. **Context** — who you are, what the output is for, and any background the model needs that it wasn't given elsewhere (e.g., "I'm preparing a first-call screening note for our investment committee").
2. **Task** — the specific action, stated precisely. "Summarize" is vague; "identify the three largest revenue concentration risks and explain why each matters for a lender" is specific.
3. **Format** — how you want the output structured: a table, a numbered list, a memo with named sections, a maximum word count, a tone.
4. **Constraints** — what to avoid or what ground rules to follow, e.g. "base this only on the document I provide," "flag anything you are not confident about," "do not include recommendations, only findings."

You rarely need all four in every prompt, but when a response disappoints you, it is almost always because one of these four was missing or ambiguous — not because the model "couldn't do it."

A fifth technique that compounds the above: **give an example of the output you want** (a one-shot example). Models are very good at pattern-matching to a concrete example, often better than at following an abstract description of a format.

Finally, treat the first response as a draft of the *conversation*, not just the output. If it's close but not right, tell the model specifically what to change rather than starting over — "good, but shorten the market section to two sentences and add a risk column" usually gets you there faster than rewriting the whole prompt.

## An investment-relevant example

**Weak prompt:**
> "Summarize this company for me."

This could mean anything — a one-line blurb, a full memo, a financial summary, a risk summary. The model will guess, and the guess usually won't match what you needed.

**Structured prompt**, using a fictional early-stage agritech company for illustration:

> Context: I'm screening Veridia AgriTech, an agri-input distribution company operating in the fictional country of Northland, for a first-call decision. I've attached their pitch deck text below.
>
> Task: Identify (1) the core business model in two sentences, (2) the three strongest claims they make about market opportunity, and (3) the three biggest unanswered questions I should raise on the first call.
>
> Format: Three short headed sections, each with 2-3 bullet points. No more than 200 words total.
>
> Constraints: Base this only on the deck text below. If something is unclear or unsupported in the deck, say so rather than filling in a plausible-sounding assumption.
>
> [PASTE DECK TEXT]

This version tells the model exactly what "summarize" should mean for this specific task, producing something you can act on immediately instead of a generic paragraph you then have to rework.

## Step-by-step: building a structured prompt

1. Write one sentence of context: what is this for, and who is the reader?
2. Write the task as a specific, checkable instruction — ideally one that could be marked "done" or "not done" by someone else.
3. Specify the output format explicitly: structure, length, headers.
4. Add any constraints: source-only, flag uncertainty, exclude recommendations, specific tone.
5. If the task is one you'll repeat, save the prompt as a template with placeholders (e.g. [COMPANY NAME], [DOCUMENT]) so you're not rebuilding it from scratch each time.
6. Read the output critically. If it's not right, tell the model precisely what to adjust rather than re-explaining the whole task.

## Reusable prompt

```
Context: [WHO YOU ARE / WHAT THIS IS FOR]

Task: [THE SPECIFIC ACTION, STATED PRECISELY — what should the output let the reader
do or decide?]

Format: [STRUCTURE — headers, bullets, table, max length, tone]

Constraints: [BASE ONLY ON PROVIDED MATERIAL / FLAG UNCERTAINTY / WHAT TO EXCLUDE]

[PASTE SOURCE MATERIAL HERE, IF ANY]
```

## Hands-on exercise

Take this weak prompt: "Tell me about the risks in this deal." Rewrite it using the four-part structure above, for a fictional deal of your choosing (e.g., a microfinance institution in a fictional country). Then run both the weak and the structured version on the same source text and compare.

**Expected output:** the structured version should produce a response with a clear, bounded scope (e.g., exactly the risk categories you asked for, in the format you specified), while the weak version produces a more generic, differently-shaped answer each time you run it.

## What to learn next

Continue to **Avoiding hallucinations** to learn how to combine good prompt structure with verification habits, so the well-formatted answers you now get are also trustworthy ones.

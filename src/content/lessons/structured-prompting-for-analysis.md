---
id: lesson-005
slug: structured-prompting-for-analysis
title: "Structured prompting for analytical work"
summary: "How to break a complex analytical deliverable into a multi-part prompt that produces a usable first draft of a memo, not a shallow paragraph."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["prompting", "analysis", "intermediate"]
relatedContent: ["ai-fundamentals-avoiding-hallucinations", "ai-fundamentals-ai-vs-search", "deep-research-fundamentals"]
sources:
  - label: "Anthropic — Use XML tags to structure prompts"
    url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-04"
track: intermediate
moduleNumber: 2
lessonNumber: 1
estimatedMinutes: 15
prerequisites: ["ai-fundamentals-avoiding-hallucinations", "ai-fundamentals-ai-vs-search"]
hook: "One vague sentence like 'analyze this company' produces a shallow memo — mirroring the deliverable's own structure in the prompt fixes that."
conceptChunks:
  - heading: "Mirror the deliverable"
    text: "Instead of one unstructured request, specify each section the final memo needs, in order, with what each section should cover — financial position, market context, risks, open questions. This forces the model to give real attention and depth to each named part, instead of producing one evenly shallow response."
    icon: "Layers"
  - heading: "Use explicit delimiters"
    text: "Clear section headers, numbered steps, or tags like context, task and output format help the model track which instruction applies to which part of its response — and let a reviewer scan the output against the request section by section, rather than hunting through one blended paragraph."
    icon: "FileText"
  - heading: "Separate facts from judgment"
    text: "Ask first for what the source material actually says — sourced, checkable, quoted — and only then, as an explicitly separate step, for the model's own assessment or recommendation. This keeps verifiable facts from blending with opinion in a way that's hard to unpick once the two get mixed."
    icon: "ShieldCheck"
  - heading: "Cite every claim"
    text: "Require the source sentence quoted for every factual statement, and have the model say so explicitly when the material doesn't address something, rather than filling the gap. A 'financial position' section with no quoted source behind it is a signal to push back before relying on it."
    icon: "SearchCheck"
learningObjectives:
  - "Decompose a multi-part analytical task (e.g., financial health, management quality, market risk) into separately labeled sections of a single prompt."
  - "Use explicit section tags or headers to keep the model's output organized and easy to audit section by section."
  - "Produce a first-draft structured memo from source material that a human reviewer can edit rather than rewrite from scratch."
commonMistakes:
  - "Asking for a full multi-section memo in one vague sentence, which tends to produce shallow coverage of each section rather than real depth."
  - "Not labeling sections in the prompt, which makes it harder for the model (and you) to tell which part of the output answers which part of the question."
  - "Asking for analysis and a recommendation in the same breath as data extraction, which blends unverified judgment with sourced facts in a way that's hard to separate later."
knowledgeCheck:
  - question: "Why does breaking a complex analytical request into explicitly labeled sections (e.g., <financials>, <risks>, <management>) tend to produce better output than one unstructured paragraph of instructions?"
    options:
      - "It doesn't — it makes no difference to the output."
      - "It forces the model to allocate real attention and depth to each named part, and makes the output easier to audit section by section."
      - "It makes the response shorter, which is always better."
      - "It is only useful for coding tasks, not analytical writing."
    correctIndex: 1
    explanation: "A single vague instruction tends to produce a generic, evenly-shallow response. Explicit sections act like a checklist the model has to address one by one, and they make it far easier for a human reviewer to check each section against its source independently."
  - question: "Why is it good practice to separate 'extract the facts from this document' from 'now give me your view on whether this is a good investment' into distinct steps?"
    options:
      - "It isn't necessary; combining them saves time with no downside."
      - "Separating them keeps sourced, checkable facts distinct from judgment and opinion, making it easier to verify the facts and weigh the judgment on its own merits."
      - "The model cannot do both in the same conversation."
      - "Only the second step matters; the first is a waste of a prompt."
    correctIndex: 1
    explanation: "Mixing extraction and judgment makes it harder to tell which parts of the output are grounded in the source document and which are the model's own synthesis or opinion — both useful, but easy to conflate if not kept separate."
followUpLessons: ["deep-research-fundamentals"]
---

## Why this matters

A real investment analysis — a screening note, a diligence summary, a portfolio review — has multiple distinct parts: financial position, market context, management, risk, and often a recommendation. Asking an AI assistant to produce all of that from one unstructured sentence reliably produces a shallow, generic response. Structuring the prompt the way you'd structure the memo itself is what turns the tool into a genuine first-draft generator.

## The practical explanation

The core technique is simple: **mirror the structure of the deliverable in the structure of the prompt.** Instead of "analyze this company," specify each section you need, in order, with what each section should cover. Two additional techniques make this more reliable:

1. **Use explicit delimiters for each part of your prompt** — section headers, numbered steps, or tags like `<context>`, `<task>`, `<output_format>`. This is a documented, effective technique for complex prompts: clear boundaries help the model keep track of which instruction applies to which part of its response, and help you (or a reviewer) scan the output against the request.
2. **Separate extraction from judgment.** Ask first for what the source material actually says (sourced, checkable), and only then — as an explicitly separate step — for the model's assessment or recommendation. This keeps facts and opinions from blending together in a way that's hard to unpick later.

A reliable shape for an analytical prompt:

- **Context**: what the deliverable is and who will read it.
- **Source material**: the document(s) provided, clearly delimited.
- **Task, broken into labeled sections**: e.g., (1) financial position — sourced facts only, (2) key risks — sourced facts only, (3) open questions — the model's own synthesis, clearly marked as such.
- **Format**: headers matching the sections, with a specified length per section.
- **Constraint**: cite the source for every factual claim; mark any synthesis or opinion as such.

## An investment-relevant example

Analyzing a fictional distributed-solar company, "Veridia Solar," operating in the fictional country of Northland, ahead of a diligence call:

> Context: I'm preparing diligence discussion points on Veridia Solar for the investment team, based on the attached information memorandum.
>
> Source material: [PASTE IM TEXT]
>
> Task — produce the following four sections:
> 1. Financial position: summarize revenue, margin trend, and leverage exactly as stated in the IM, with the supporting sentence quoted for each figure.
> 2. Market and competitive context: what the IM claims about Veridia's market position, flagged as "per the IM" since this is the company's own claim, not independently verified.
> 3. Key risks: list the risks the IM itself discloses, plus any risks you notice that the IM does not address but that are relevant to a distributed-solar business in an emerging market.
> 4. Open questions for the diligence call: your own synthesis — clearly labeled as analysis, not sourced fact — of the three most important gaps to probe.
>
> Format: one short section per numbered item above, headers matching these names.
>
> Constraint: do not include an investment recommendation; this is a discussion-prep document only.

This produces a document with clearly separated, individually checkable parts rather than one blended paragraph of impressions.

## Step-by-step: building a structured analytical prompt

1. List the sections your final deliverable actually needs — use your firm's own memo template as the starting list if one exists.
2. For each section, write one line describing exactly what it should contain and whether it is sourced-fact or the model's own synthesis.
3. Attach the source material, clearly delimited (e.g., preceded by "SOURCE MATERIAL:" or wrapped in tags).
4. Ask for sourced sections first, synthesis/judgment sections last, and label which is which in the output.
5. Review each section against its stated purpose — a "financial position" section with no quoted source is a signal to push back and ask for citations.

## Reusable prompt

```
Context: [WHAT THIS DELIVERABLE IS FOR AND WHO WILL READ IT]

Source material:
[PASTE DOCUMENT(S), CLEARLY DELIMITED]

Produce the following sections, in this order:
1. [SECTION NAME] — sourced facts only, with the supporting sentence quoted for each claim.
2. [SECTION NAME] — sourced facts only, with the supporting sentence quoted for each claim.
3. [SECTION NAME] — your own synthesis, explicitly labeled "Analysis" rather than
   presented as fact from the source.

Format: one short, clearly headed section per item above.
Constraint: if the source material does not address something needed for a section,
state that explicitly rather than filling the gap from general knowledge.
```

## Hands-on exercise

Take any public, synthetic, or de-identified company description (or use the fictional Veridia Solar example above with your own invented details) and build a four-section structured prompt covering financial position, market context, risks, and open questions. Run it, then check: does every factual sentence in sections 1-3 have a quoted source, and is section 4 clearly marked as synthesis rather than fact?

**Expected output:** a four-section draft where you can trace every factual claim back to a quoted sentence in the source, and where the analytical section is clearly distinguishable from the sourced sections.

## What to learn next

Continue to **Deep research fundamentals** to learn how to scope a similar structured brief for tools that can autonomously gather information across many sources, not just the one document you provide.

---
id: template-010
slug: prompt-engineering-cheat-sheet
title: "Prompt engineering cheat sheet"
summary: "A quick-reference cheat sheet of practical prompting techniques for getting more accurate, useful, and verifiable output from AI tools in investment and operational work."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["cheat-sheet", "prompt-engineering", "productivity"]
relatedContent: ["ai-research-checklist", "ai-terminology-glossary"]
sources: []
type: cheat_sheet
items:
  - "Be specific about role and audience: tell the AI who it is writing as and who will read the output (e.g., 'write as an investment analyst preparing a note for the IC') rather than leaving tone and depth to guesswork."
  - "State the format you want explicitly: length, structure (bullets vs. prose), and whether you want a table — this reduces back-and-forth editing."
  - "Ask for citations proactively: 'cite a specific, named source for every factual claim' produces more verifiable output than a general research request."
  - "Ask the AI what it could not verify: explicitly requesting a list of unverified or uncertain claims surfaces gaps that would otherwise be presented with false confidence."
  - "Provide examples of the output you want (few-shot prompting): a short example of the desired format or tone sharply improves consistency versus a purely descriptive instruction."
  - "Break complex tasks into steps: ask for an outline first, review it, then ask for the full draft — this catches structural problems before they are baked into prose."
  - "Ask for the counter-argument: 'what is the strongest case against this conclusion?' surfaces risks a single-pass answer tends to omit."
  - "Request step-by-step calculation: for any numeric task, explicitly ask the AI to show intermediate steps so an error can be located, not just the final figure."
  - "Iterate rather than starting over: give specific feedback on what to change in the existing draft rather than re-prompting from scratch, which preserves good parts of the output."
  - "Separate the conversation by task: avoid mixing confidential and non-confidential work in the same AI chat session, to reduce the chance of context leaking across purposes."
  - "Re-check ambiguous answers with a rephrased question: if a slightly different phrasing produces a materially different answer, treat that instability as a signal to verify independently."
  - "Never paste credentials or secrets into a prompt, even an approved tool's — these are not analysis inputs and should be managed through normal credential tools."
---

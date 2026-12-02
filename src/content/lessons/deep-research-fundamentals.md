---
id: lesson-006
slug: deep-research-fundamentals
title: "Deep research fundamentals"
summary: "How to scope and use deep-research-capable AI tools for investment research — what they're good at, where they still need checking, and how to brief them well."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["research", "due-diligence", "intermediate"]
relatedContent: ["ai-fundamentals-ai-vs-search", "structured-prompting-for-analysis", "working-with-annual-reports"]
sources: []
track: intermediate
moduleNumber: 2
lessonNumber: 2
estimatedMinutes: 15
prerequisites: ["structured-prompting-for-analysis"]
hook: "A deep-research tool can compress hours of manual searching into a cited report — but a cited report still isn't a verified one."
conceptChunks:
  - heading: "An agentic process"
    text: "A deep-research tool plans an approach, issues multiple search queries, reads multiple sources, often revises course based on what it finds, and compiles a synthesized, typically cited report. This is structurally different from a single-turn chat answer, because each claim is at least nominally traceable to a specific document."
    icon: "Search"
  - heading: "Citations aren't proof"
    text: "Source quality still varies — a forum post or an outdated article can sit beside a primary regulator source with the same confident formatting. Summarizing a document is also not a guarantee the summary accurately reflects it, so spot-checking the actual cited passages stays necessary for anything you intend to rely on."
    icon: "AlertTriangle"
  - heading: "Scope the brief tightly"
    text: "State the precise question, explicit boundaries (time window, geography, what's out of scope), the source quality you expect, and a deliverable format that keeps every claim traceable to a link. An open-ended brief like 'research the market' produces a broad but shallow, harder-to-verify report."
    icon: "Target"
  - heading: "No reach into internal data"
    text: "A research tool only reaches what's publicly available, or whatever bounded source set you've explicitly given it — it has no access to confidential deal or portfolio information unless properly connected to it. It is not a substitute for an internal due diligence data room."
    icon: "Lock"
learningObjectives:
  - "Explain how a deep-research-capable AI tool differs from a plain chat assistant and from a single web search."
  - "Write a scoped research brief (question, boundaries, source quality, deliverable format) rather than an open-ended research request."
  - "Identify which parts of a research-tool output still require independent verification before use in investment work."
commonMistakes:
  - "Giving an open-ended prompt ('research the microfinance market in this region') with no boundaries, producing a broad but shallow or unfocused report."
  - "Treating a research tool's cited report as a finished, verified deliverable rather than a well-organized set of leads to check."
  - "Using a research tool for something requiring confidential or internal data it has no access to, and getting a plausible-sounding but ungrounded answer instead."
knowledgeCheck:
  - question: "What distinguishes a 'deep research' AI tool from a single plain chat exchange?"
    options:
      - "Nothing; the term is purely marketing."
      - "It performs multiple rounds of autonomous searching and reading across many sources, then compiles a synthesized, typically cited report — more like a multi-step research process than a single-turn answer."
      - "It is only different because it is slower."
      - "It skips the need for any human review of the output."
    correctIndex: 1
    explanation: "Deep-research tools run an agentic process — issuing multiple searches, reading multiple documents, and iterating — before compiling a report, which is structurally different from a single-turn generated answer and generally more reliable, though still not a substitute for verification."
  - question: "Which of these is the best-scoped research brief for a deep-research tool?"
    options:
      - "\"Tell me everything about fintech in emerging markets.\""
      - "\"Research digital microlending regulation changes in [named region] between 2023 and 2026, limited to government and regulator sources, and list every source with a link.\""
      - "\"Find me some competitors.\""
      - "\"What should we invest in next?\""
    correctIndex: 1
    explanation: "A good brief bounds the topic, the time window, the source quality expected, and the deliverable format. Open-ended prompts tend to produce broad, shallow, harder-to-verify output."
followUpLessons: ["working-with-annual-reports"]
---

## Why this matters

Investment research often starts with a broad landscape scan: who else is active in a sector, what's changed in regulation, what the competitive set looks like. Deep-research-capable AI tools (available in several AI assistants as a distinct mode or feature) can compress hours of manual searching into a structured, cited report. Used well, this is one of the highest-leverage applications of AI in the research process. Used carelessly — with no scope and no verification — it produces a confident-looking report built on sources that may not say what the summary claims.

## The practical explanation

A deep-research tool is not a single question-and-answer exchange. It is an agentic process: the tool plans a research approach, issues multiple search queries, opens and reads multiple sources, often revises its approach based on what it finds, and then compiles a synthesized report, typically with citations back to each source. This is structurally different from (and generally more reliable than) a single-turn answer from a plain chat assistant, because each claim is at least nominally traceable to a specific document.

It is not, however, a verified deliverable. Three limitations matter in practice:

- **Source quality varies.** The tool may cite a forum post, a marketing page, or an outdated article alongside a primary regulatory source, all with the same confident formatting. You still need to judge source quality yourself.
- **Summarization can still misstate a source.** Citing a document is not a guarantee the summary accurately reflects what that document says — spot-checking the actual cited passages is still necessary, especially for any figure or claim you intend to rely on.
- **It has no access to confidential or internal information** unless it has been explicitly and appropriately connected to it. It only researches what's publicly reachable (or whatever bounded source set you've given it), so it is not a substitute for internal due diligence data rooms.

The leverage comes from scoping the brief well — the same structured-prompting discipline from the previous lesson, applied to a research task:

- **Question**: the precise thing you need answered, not a broad topic.
- **Boundaries**: time window, geography, sector, and what's explicitly out of scope.
- **Source quality**: what kinds of sources should be prioritized (e.g., regulators, company filings, established trade press) and what should be avoided or flagged (e.g., anonymous forums, undated blog posts).
- **Deliverable format**: a structured report with a source list you can open and check, not a narrative with no way to trace claims back.

## An investment-relevant example

Sourcing context ahead of a pipeline review in the fictional country of Northland, for a fictional sub-sector ("agricultural input financing"):

> Research brief: Identify the main providers of agricultural input financing (seed, fertilizer, and equipment credit) to smallholder farmers in Northland, active as of the last two years. For each provider found, note: business model, approximate scale if publicly disclosed, and funding sources if disclosed. Prioritize regulator publications, company websites/annual reports, and established trade or development-finance press. Flag anything sourced only from an undated or anonymous page. Present as a table with a source link for every row, followed by a short list of open questions this scan did not resolve.

This gives the tool a bounded, checkable task rather than an open invitation to produce a broad but shallow overview.

## Step-by-step: briefing a research tool well

1. Write the research question as a single, specific sentence — if you can't state it in one sentence, it's probably two separate research tasks.
2. Set explicit boundaries: time window, geography, sector, what's out of scope.
3. State the source quality bar you expect, and ask for lower-quality sources to be flagged rather than silently included.
4. Ask for a deliverable format that keeps every claim traceable to a specific source link.
5. After the report comes back, open a sample of the cited sources yourself — especially any that will feed a specific number or claim into committee materials — before treating the findings as usable.

## Reusable prompt

```
Research brief:
Question: [THE SPECIFIC QUESTION — ONE SENTENCE]
Boundaries: [TIME WINDOW / GEOGRAPHY / SECTOR / WHAT IS OUT OF SCOPE]
Source quality: prioritize [REGULATORS / COMPANY FILINGS / ESTABLISHED TRADE PRESS /
etc.]. Flag any source that is undated, anonymous, or promotional in nature rather than
excluding or including it silently.
Deliverable: [TABLE / STRUCTURED REPORT], with a direct source link for every factual
claim, followed by a short list of open questions the research did not resolve.
```

## Hands-on exercise

Using a deep-research-capable AI tool available to you, run the Northland agricultural-financing brief above (or adapt it to a real, public, non-confidential sector you're curious about). Open at least three of the cited sources yourself and confirm the summary accurately reflects what each source actually says.

**Expected output:** a structured report with source links, plus your own short note on whether each spot-checked source supported the claim attributed to it, and any instance where it did not.

## What to learn next

Continue to **Working with annual reports** to apply similar sourcing and verification discipline to the specific, high-stakes task of analyzing a long public filing.

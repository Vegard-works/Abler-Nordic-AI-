---
id: prompt-008
slug: investor-update-email-draft
title: "Draft a professional investor update email"
summary: "Drafts a measured, transparent investor update email using only pre-approved facts, with placeholders flagged rather than invented content."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["investor-relations", "email-drafting", "quick"]
relatedContent: ["lp-communication-approved-info-template"]
sources: []
category: quick
department: ["investor-relations"]
lifecycleStage: portfolio-management
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["FUND_OR_PORTFOLIO_NAME", "PERIOD", "KEY_HIGHLIGHTS", "KEY_CHALLENGES", "APPROVED_FACTS_ONLY"]
promptText: |
  Draft a professional investor update email for [FUND_OR_PORTFOLIO_NAME], covering [PERIOD].

  Use ONLY the following approved facts — do not add any figure, name, or claim not listed here:
  [APPROVED_FACTS_ONLY]

  Key highlights to feature: [KEY_HIGHLIGHTS]
  Key challenges to address honestly: [KEY_CHALLENGES]

  Tone: professional, measured, and transparent — avoid promotional language or superlatives not
  supported by the approved facts. Structure:
  1. Brief opening (one sentence on the period covered)
  2. Highlights
  3. Challenges / areas of attention, framed honestly rather than minimized
  4. Forward-looking note (general direction only, no specific forward projections unless included
     in the approved facts)
  5. Closing line inviting questions

  Keep it under 400 words. Flag in brackets any point where you think additional context from the
  IR team would strengthen the update, rather than inventing that context yourself.
whyItWorks: >
  Restricting the draft to an explicit "approved facts only" list is critical for investor
  communications, where an LLM's tendency to add plausible-sounding color is a real compliance risk.
  Asking for honest framing of challenges (rather than only highlights) produces a draft closer to
  what a sophisticated LP audience expects and reduces the editing burden on the IR team.
exampleInput: "FUND_OR_PORTFOLIO_NAME=Fund III, PERIOD=Q3 2026, APPROVED_FACTS_ONLY=[two new investments closed; one portfolio company delayed its audit], KEY_HIGHLIGHTS=two new investments, KEY_CHALLENGES=audit delay at one portfolio company"
exampleOutput: "A five-section, under-400-word email that states the audit delay plainly and flags '[confirm expected resolution date with IR]' rather than guessing one."
---

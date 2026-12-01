---
id: prompt-006
slug: red-team-investment-thesis
title: "Red-team an investment thesis before committee"
summary: "Has the model act as an adversarial committee member to stress-test the key assumptions behind an investment thesis before it goes to IC."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["quality-assurance", "investment-committee", "critical-thinking"]
relatedContent: ["pre-mortem-investment-decision", "draft-investment-screening-memo"]
sources: []
category: quality_assurance
department: ["investment-team"]
lifecycleStage: investment-committee
difficulty: advanced
compatibleTools: ["Claude", "ChatGPT"]
variables: ["INVESTMENT_THESIS", "KEY_ASSUMPTIONS", "DEAL_CONTEXT"]
promptText: |
  You are acting as a skeptical investment committee member whose job is to stress-test, not
  validate, the following investment thesis before it goes to committee.

  Deal context: [DEAL_CONTEXT]

  Thesis as currently written: [INVESTMENT_THESIS]

  Key assumptions underpinning it: [KEY_ASSUMPTIONS]

  Do the following:
  1. Identify the two or three assumptions the entire thesis is most dependent on — the ones that,
     if wrong, break the investment case.
  2. For each, argue the strongest case for why it might be wrong, using specific mechanisms (not
     generic "market risk" language).
  3. Identify what evidence would be needed to confirm or rule out each of those assumptions, and
     whether that evidence is realistically obtainable during diligence.
  4. Identify any claim in the thesis that is asserted without supporting evidence in the materials
     given, and flag it as such.
  5. Note any logical gap: does the stated risk mitigant actually address the risk it claims to, or
     only a related but different risk?
  6. Do NOT soften your critique to be balanced or encouraging — your job in this exercise is
     adversarial stress-testing, not a fair summary. A separate balanced memo exists elsewhere.
  7. Close with the single question you would ask the deal team first if you had five minutes with
     them.
whyItWorks: >
  Explicitly instructing the model to be one-sidedly adversarial (rather than its default, more
  balanced register) counteracts sycophancy bias, where models otherwise tend to validate a thesis
  framed positively by the user. Asking it to separate assumptions by how much the thesis depends on
  them focuses the critique on what actually matters rather than listing generic risks.
exampleInput: "DEAL_CONTEXT=growth equity round in a microfinance-adjacent fintech, INVESTMENT_THESIS=[summary], KEY_ASSUMPTIONS=[customer acquisition cost will fall as brand recognition grows; regulator will not tighten interest rate caps]"
exampleOutput: "A ranked list of the two assumptions the thesis most depends on, the strongest case against each, and the one question to ask the deal team first."
---

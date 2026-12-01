---
id: workflow-010
slug: build-irr-dilution-scenario-analysis
title: "Build IRR and dilution scenario analysis across deal structures"
summary: "Frame, build and independently verify a matrix of IRR, MOIC and dilution scenarios across alternative deal structures and exit assumptions to inform term negotiation."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
lastVerified: "2026-11-07"
version: "1.0"
tags: ["financial-modeling", "irr-analysis", "dilution", "deal-structuring"]
relatedContent: ["audit-excel-financial-model", "draft-investment-committee-memo", "develop-investment-thesis-pre-mortem"]
sources: []
category: investment
lifecycleStage: financial-modeling-valuation
relevantRoles: ["investment-team", "finance"]
difficulty: advanced
dataClassification: confidential
businessProblem: >
  Comparing alternative deal structures — straight equity versus convertible versus structured
  debt, different ownership percentages, different exit timing and multiples — requires running
  multiple IRR, MOIC and dilution scenarios quickly and consistently to inform term negotiation,
  under time pressure that makes manual scenario-building error-prone.
whenToUse: >
  Use once a base case financial model exists and the team is comparing alternative term sheet
  structures, typically between due diligence completion and finalizing terms for IC.
requiredInputs:
  - "The base case financial model"
  - "Proposed term sheet variants"
  - "The company's current cap table"
recommendedTools:
  - "Claude (for framing scenario logic and checking calculation approach)"
  - "Excel or Google Sheets (for the actual modeling)"
  - "Abler's internal scenario modeling templates"
steps:
  - title: "Define the scenario matrix"
    detail: "Specify the dimensions to vary: structure type, ownership percentage, exit multiple, and exit year, so the full matrix is deliberate rather than ad hoc."
  - title: "Frame and check the calculation logic"
    detail: "Use AI to draft or review the calculation approach for each scenario type — this supports the modeler's thinking; it does not replace building the actual spreadsheet."
  - title: "Build and verify the scenarios"
    detail: "Construct each scenario in the model and cross-check the IRR and dilution outputs against a simplified, independently calculated sanity check for at least one scenario."
  - title: "Confirm legal mechanics are correctly reflected"
    detail: "Verify that dilution calculations correctly reflect the actual anti-dilution and pro-rata mechanics in the proposed term sheet language, not a generic template assumption."
  - title: "Summarize the comparison with assumptions visible"
    detail: "Present the scenario comparison as a table showing the explicit assumptions behind each output, never a bare IRR number without its drivers."
  - title: "Rank which assumptions drive the spread"
    detail: "Identify which one or two assumptions account for most of the variation in IRR across scenarios, to focus negotiation attention."
prompts: []
syntheticExample: >
  Investment team compares four structures for a growth-stage investment in "Fictional Co"
  (fictional digital lending platform): straight equity at 15% ownership, a convertible note with
  a 20% discount, and two structured-debt-plus-warrant variants, across 4x and 6x exit multiples
  at years 4 and 6.
exampleOutput: >
  A scenario table (fictional/synthetic) showing base-case IRR ranging from 18% (structured debt,
  6-year hold, 4x exit) to 34% (straight equity, 4-year hold, 6x exit), with a sensitivity note
  that exit multiple assumption drives roughly 60% of the observed IRR spread, more than structure
  choice itself — flagging exit multiple diligence as the highest-value next step before
  finalizing terms.
qaChecklist:
  - "Each scenario's assumptions are shown alongside its output, never presented as a bare IRR figure."
  - "AI-suggested formula logic has been independently verified against a manually checked calculation for at least one scenario."
  - "Dilution calculations reflect the actual anti-dilution/pro-rata mechanics in the real term sheet language, not a generic template."
  - "Outputs from the full model reconcile with the independent sanity-check calculation."
humanJudgmentRequirements: >
  Choosing which scenarios matter for the negotiation, interpreting what IRR spread is acceptable
  given the fund's return target and risk appetite, and the final structuring decision are
  investment and portfolio management judgment calls — never outputs of the tool itself.
commonMistakes:
  - "Letting AI directly produce final IRR figures without independent verification of the underlying formulas."
  - "Building scenarios that don't reflect the actual legal mechanics of the proposed instrument, such as ignoring liquidation preference stacking."
  - "Presenting a wide scenario range without ranking which assumptions actually drive it, leaving negotiators focused on the wrong variable."
timeSavings:
  estimateLabel: "Speeds up building and checking a 6-8 scenario matrix from roughly 1.5 days to 4-5 hours"
  basis: estimated
  note: "Based on comparison with prior manual scenario-building time; not yet measured via a controlled trial."
implementationDifficulty: advanced
---

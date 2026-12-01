---
id: workflow-014
slug: prepare-board-meeting-questions
title: "Prepare board meeting questions for a portfolio company"
summary: "Generate a prioritized, board-pack-specific question list ahead of a portfolio company board meeting, grounded in what has changed since the last meeting and any outstanding action items."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-09"
lastUpdated: "2026-11-09"
lastVerified: "2026-11-09"
version: "1.0"
tags: ["portfolio-management", "board-governance", "board-prep"]
relatedContent: ["monitor-covenant-compliance", "structure-board-meeting-materials"]
sources: []
category: investment
lifecycleStage: portfolio-management
relevantRoles: ["portfolio-management", "investment-team"]
difficulty: beginner
dataClassification: confidential
businessProblem: >
  Board representatives need to walk into portfolio company board meetings with sharp,
  well-prioritized questions grounded in the latest board pack and prior minutes, rather than
  generic governance questions disconnected from what has actually changed since the last meeting.
whenToUse: >
  Use in the days before each portfolio company board meeting, once the current board pack has
  been circulated.
requiredInputs:
  - "The current board pack / management reporting"
  - "Prior board minutes and the status of prior action items"
  - "The latest covenant/KPI tracker status"
recommendedTools:
  - "Claude (document analysis across the board pack and prior minutes)"
steps:
  - title: "Upload the current and prior materials"
    detail: "Provide the current board pack and the minutes from the prior one to two meetings."
  - title: "Identify what has changed"
    detail: "Ask the model to identify what has changed since the last meeting across KPIs, risks, and the status of prior action items."
  - title: "Generate a prioritized question list"
    detail: "Produce questions across strategy, financial performance, risk/compliance, and follow-up on prior action items, ranked by importance rather than as an undifferentiated list."
  - title: "Flag possible inconsistencies"
    detail: "Note any figures in the board pack that appear inconsistent with prior reporting or the covenant tracker, to be verified before raising them."
  - title: "Finalize with the board representative"
    detail: "Review the draft question list with the lead director or board representative before the meeting, adjusting for what they already know or plan to raise informally."
prompts: []
syntheticExample: >
  Board representative prepares for the Q3 board meeting of "Fictional Co" (fictional portfolio
  company), comparing the current board pack against the Q2 minutes and the latest covenant
  tracker status.
exampleOutput: >
  A prioritized list (fictional/synthetic) of eight questions, led by: "The Q2 action item to hire
  a Head of Collections is listed as 'in progress' for the second consecutive quarter — what is
  the specific blocker and revised timeline?" and "Reported gross margin of 42% appears to diverge
  from the 38% implied by the covenant tracker's EBITDA definition — can management clarify the
  reconciliation before we rely on this figure?" with the second item flagged as "verify against
  source data before raising" pending a quick check against the underlying schedule.
qaChecklist:
  - "Questions reference specific figures or pages in the board pack, not generic governance questions."
  - "Outstanding action items from prior meetings are explicitly followed up, not dropped."
  - "Any flagged inconsistency is checked against the source data before being raised in the meeting."
  - "The list is prioritized, not an undifferentiated long list of every possible question."
humanJudgmentRequirements: >
  Reading the dynamics in the room, deciding which questions to actually ask and how to probe
  management's answers, and the board-level relationship itself remain the director's own
  responsibility and judgment.
commonMistakes:
  - "Asking AI-generated generic questions unconnected to this company's actual reporting."
  - "Failing to track whether previously raised action items were actually closed."
  - "Raising a flagged inconsistency in the meeting without first verifying it, unnecessarily alarming management over what may be a reporting artifact."
timeSavings:
  estimateLabel: "Cuts board-prep time from roughly 2 hours to about 45 minutes per meeting"
  basis: estimated
  note: "Based on comparison with prior manual prep time; not yet measured via a controlled trial."
implementationDifficulty: beginner
---

---
id: workflow-012
slug: develop-investment-thesis-pre-mortem
title: "Run a pre-mortem on the investment thesis before IC"
summary: "Use a structured 'assume this investment failed' exercise to surface blind spots in the thesis and close evidentiary gaps before they reach the investment committee rather than after capital is committed."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["investment-committee", "pre-mortem", "risk-review", "thesis-stress-test"]
relatedContent: ["draft-investment-committee-memo", "develop-initial-investment-thesis", "build-irr-dilution-scenario-analysis"]
sources: []
category: investment
lifecycleStage: investment-committee
relevantRoles: ["investment-team", "senior-management"]
difficulty: intermediate
dataClassification: confidential
businessProblem: >
  Deal teams can become anchored to their own thesis after months of work on a transaction. A
  structured pre-mortem — assuming the investment has already failed and asking why — surfaces
  blind spots before the investment committee meeting rather than after capital is committed.
whenToUse: >
  Use in the final preparation stage before an investment committee meeting, once a draft memo or
  thesis exists but while there is still time to gather additional evidence or adjust terms.
requiredInputs:
  - "The draft IC memo or investment thesis"
  - "Due diligence findings compiled so far"
recommendedTools:
  - "Claude (as a structured devil's-advocate prompting exercise)"
  - "Abler's internal pre-mortem template"
steps:
  - title: "Generate failure scenarios"
    detail: "Feed the draft thesis/memo into a structured prompt asking for the most plausible failure scenarios across market, operational, financial, management, and ESG/reputational dimensions."
  - title: "Assess current evidence against each scenario"
    detail: "For each failure scenario, determine whether the memo already addresses it, partially addresses it, or does not address it at all."
  - title: "Prioritize the top gaps"
    detail: "Identify the 3-5 gaps that most need additional evidence or mitigants before the IC meeting, rather than trying to address every scenario generated."
  - title: "Assign owners and close gaps"
    detail: "Give each prioritized gap a named owner and a plan to close it, or an explicit decision to accept the risk as-is."
  - title: "Update the memo's risk section"
    detail: "Fold the pre-mortem's findings back into the actual IC memo's risk section, rather than treating the exercise as a separate, disconnected document."
prompts: []
syntheticExample: >
  Deal lead runs a pre-mortem on the draft thesis for a proposed investment in "Fictional Co", a
  fictional agri-fintech lender, three days before the scheduled IC meeting.
exampleOutput: >
  A pre-mortem output (fictional/synthetic) generating six failure scenarios, including
  "concentration risk in a single crop cycle causes a portfolio-wide default spike" — assessed as
  only partially addressed in the current memo, since seasonality was mentioned but not stress-
  tested in the financial model. This gap was assigned to the financial modeling lead, who added a
  seasonal stress scenario to the model before the IC date, and the memo's risk section was
  updated accordingly.
qaChecklist:
  - "Failure scenarios are specific to this deal's actual facts, not generic startup-failure tropes."
  - "Each identified gap has a named owner and either a plan to close it or an explicit decision to accept the risk."
  - "The pre-mortem's findings are reflected in the final IC memo, not discarded as a separate exercise."
  - "Scenarios cover both a downside-case framing and a 'this succeeds but for the wrong or unsustainable reasons' framing."
humanJudgmentRequirements: >
  Deciding which risks are acceptable to proceed with and which are deal-breaking is the
  committee's and deal lead's judgment. The AI-generated pre-mortem is a prompt for better
  thinking and evidence-gathering; it does not score or rank risk acceptability on its own.
commonMistakes:
  - "Treating the pre-mortem as a one-off checklist exercise rather than feeding findings back into the actual thesis and terms."
  - "Generating generic risks, such as 'key person risk,' without deal-specific detail."
  - "Running the pre-mortem too late in the process to actually act on its findings before IC."
timeSavings:
  estimateLabel: "Adds a structured 2-3 hour exercise that historically was skipped or done informally, surfacing gaps earlier in the process"
  basis: estimated
  note: "Time estimate reflects the exercise itself, not the time to close gaps it identifies."
implementationDifficulty: intermediate
---

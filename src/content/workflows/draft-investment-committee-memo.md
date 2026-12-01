---
id: workflow-011
slug: draft-investment-committee-memo
title: "Draft an investment committee memo from deal team inputs"
summary: "Assemble a full investment committee memo from due diligence workstream outputs into Abler's house format, with workstream leads reviewing and signing off each section before distribution."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["investment-committee", "ic-memo", "due-diligence-synthesis"]
relatedContent: ["develop-initial-investment-thesis", "develop-investment-thesis-pre-mortem", "conduct-commercial-due-diligence", "review-esg-impact-considerations"]
sources: []
category: investment
lifecycleStage: investment-committee
relevantRoles: ["investment-team", "senior-management"]
difficulty: advanced
dataClassification: confidential
businessProblem: >
  Compiling a full investment committee memo — thesis, market, financials, risks, ESG/impact case,
  terms, recommendation — from scattered due diligence workstream outputs is a heavy drafting
  burden under tight IC calendar deadlines, and inconsistent memo structure slows committee review.
whenToUse: >
  Use once due diligence workstreams (commercial, financial, ESG, legal) have substantially
  concluded and the deal team is preparing materials for an upcoming investment committee date.
requiredInputs:
  - "The investment thesis"
  - "Due diligence workstream outputs (commercial, financial, ESG, legal)"
  - "Financial model outputs"
  - "Abler's house investment committee memo template"
recommendedTools:
  - "Claude (large context, for drafting and consistency checking)"
  - "Abler's internal IC memo template"
  - "Abler's house-format IC memo drafting skill, where the authoring team has access to it"
steps:
  - title: "Assemble workstream outputs"
    detail: "Gather all due diligence workstream outputs and the house memo template in one place before drafting begins."
  - title: "Draft each section from underlying material"
    detail: "Draft each memo section directly from the corresponding workstream's output, rather than letting the model generate content not grounded in an actual workstream finding."
  - title: "Run an internal consistency check"
    detail: "Check whether the risk section and the final recommendation agree with each other, and whether every figure quoted in the memo matches the financial model and named source documents."
  - title: "Route for workstream lead sign-off"
    detail: "Have each workstream lead (commercial, financial, ESG, legal) review and explicitly approve their own section before it is finalized."
  - title: "Senior review"
    detail: "Route the consolidated draft through the deal lead and a senior reviewer before IC distribution."
  - title: "Finalize and distribute per policy"
    detail: "Finalize formatting to the house standard and distribute only through Abler's approved channels given the memo's highly confidential content."
prompts: []
syntheticExample: >
  Deal team compiles the IC memo for a proposed growth-stage investment in "Fictional Co", a
  fictional embedded-insurance platform, drawing on commercial DD findings, the financial model,
  and the ESG/impact DD section already completed.
exampleOutput: >
  A complete draft memo (fictional/synthetic) with each section tied to its source workstream, a
  risk section specific to the deal's actual facts (e.g. reliance on a single distribution
  partner, the regulatory rate-cap risk identified in regulatory screening), and a recommendation
  that explicitly references the three risks it concludes are manageable with proposed covenants.
  Each workstream lead's sign-off is logged before the memo is routed to the deal lead for final
  review.
qaChecklist:
  - "Every figure in the memo traces back to the model or a named source document, not an AI-generated estimate."
  - "The risk section is specific to this deal, not recycled generic boilerplate."
  - "The recommendation logically follows from the stated risks and thesis rather than reaching a disconnected conclusion."
  - "Each due diligence workstream lead has reviewed and approved their own section."
  - "The memo is distributed only through Abler's approved channels given its confidential content."
humanJudgmentRequirements: >
  The investment recommendation and the committee's approval decision are exercises of
  professional investment judgment by named individuals who remain accountable for them. AI
  drafting assistance never substitutes for a workstream lead's own review and sign-off, and a
  memo must never be represented to the committee as fully AI-verified.
commonMistakes:
  - "Letting the model fill gaps in due diligence findings with plausible-sounding but unverified content."
  - "Skipping individual workstream lead sign-off because the draft 'looks complete.'"
  - "Recycling a prior deal's risk section without adapting it to this deal's actual facts."
timeSavings:
  estimateLabel: "Cuts initial memo drafting from roughly 2-3 days to about 1 day, excluding review and sign-off cycles"
  basis: estimated
  note: "Based on comparison with prior manual drafting time; not yet measured via a controlled trial. Does not include mandatory human review time."
implementationDifficulty: advanced
---

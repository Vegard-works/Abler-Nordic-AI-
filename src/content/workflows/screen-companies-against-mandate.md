---
id: workflow-003
slug: screen-companies-against-mandate
title: "Screen inbound companies and pitch decks against the investment mandate"
summary: "Apply a fast, consistent first-pass filter to inbound opportunities against Abler's investment mandate and exclusion list before committing analyst time to a first call."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-03"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["deal-origination", "screening", "pitch-deck", "mandate-fit"]
relatedContent: ["map-financial-inclusion-ecosystem", "develop-initial-investment-thesis", "assess-country-regulatory-risk"]
sources: []
category: investment
lifecycleStage: deal-origination
relevantRoles: ["investment-team"]
difficulty: beginner
dataClassification: confidential
businessProblem: >
  Analysts receive a high and uneven-quality volume of inbound opportunities — decks, teasers,
  warm introductions — and need a fast, consistent first-pass filter against Abler's mandate
  (geography, sector, ticket size, stage, impact thesis, exclusions) before deciding whether an
  opportunity earns a first call.
whenToUse: >
  Use for every new inbound opportunity, before scheduling a first call, and again whenever a
  company resubmits an updated deck.
requiredInputs:
  - "The company's pitch deck, teaser, or information memorandum"
  - "Abler's current investment criteria / mandate document"
  - "Abler's exclusion list (sectors, practices, sanctions screening criteria)"
recommendedTools:
  - "Claude (with document upload)"
  - "Abler's internal pitch-deck screening checklist or skill, where available"
steps:
  - title: "Ingest the materials"
    detail: "Upload the deck/teaser and any supporting materials received from the company or introducer."
  - title: "Score against each mandate criterion"
    detail: "Run a structured prompt that assesses fit against every individual mandate criterion (geography, sector, stage, ticket size, impact thesis) with a rationale per criterion, rather than a single overall impression."
  - title: "Check the exclusion list explicitly"
    detail: "Separately confirm whether anything in the materials triggers an exclusion-list or sanctions-related concern, and escalate any hit immediately rather than folding it into the general score."
  - title: "Produce a one-page screening summary"
    detail: "Summarize the mandate-fit assessment, flag missing information needed to complete the picture, and state a clear recommendation: proceed to first call, decline, or request more information."
  - title: "Route to the pipeline review"
    detail: "Attach the screening summary and original materials to the opportunity record for discussion at the next pipeline meeting."
prompts: []
syntheticExample: >
  Analyst screens an inbound deck from "Fictional Co", a self-described digital micro-insurance
  platform in a fictional market, against Abler's mandate (non-bank financial services, Series A/B,
  USD 2-10m ticket, financial inclusion impact thesis).
exampleOutput: >
  A one-page summary: geography fit = yes; sector fit = partial (insurance is adjacent, not core,
  to current mandate focus — flagged for senior-team judgment); stage/ticket fit = yes; impact
  thesis = plausible but self-reported impact metrics are unverified; exclusion list = no hits
  identified in materials provided. Recommendation: proceed to first call with specific questions
  on impact measurement methodology.
qaChecklist:
  - "Every mandate criterion is individually assessed with a rationale, not reduced to a single overall score."
  - "The exclusion list and sanctions-related concerns are explicitly checked, not left implicit in the general assessment."
  - "Self-reported financial and impact figures in the deck are labeled as self-reported, not treated as verified."
  - "The recommendation distinguishes 'does not fit mandate' from 'fits mandate but information is currently insufficient to judge.'"
humanJudgmentRequirements: >
  The screening output is a structured first pass only. The decision to proceed, decline, or
  request more information — and any judgment about founder quality, relationship potential, or
  strategic fit beyond the written checklist — remains with the analyst and investment team.
commonMistakes:
  - "Letting a well-written, polished deck create a halo effect that overrides genuine mandate-fit gaps."
  - "Treating company-reported financial or impact figures as verified fact at the screening stage."
  - "Not re-running the screening when a company submits an updated or materially revised deck."
timeSavings:
  estimateLabel: "Cuts first-pass screening time from roughly 45 minutes to 10-15 minutes per opportunity"
  basis: estimated
  note: "Based on comparison with prior manual screening time; not yet measured via a controlled trial."
implementationDifficulty: beginner
---

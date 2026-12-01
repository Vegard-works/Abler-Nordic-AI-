---
id: workflow-002
slug: map-financial-inclusion-ecosystem
title: "Map the financial inclusion ecosystem in a target market"
summary: "Build a structured, verifiable long-list of financial inclusion players (MFIs, digital lenders, PSPs, mobile money operators) in a candidate market to move from macro ecosystem overview to concrete origination targets."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-03"
lastUpdated: "2026-11-03"
lastVerified: "2026-11-03"
version: "1.0"
tags: ["market-mapping", "deal-origination", "financial-inclusion", "sourcing"]
relatedContent: ["research-emerging-market-ecosystem", "screen-companies-against-mandate", "develop-initial-investment-thesis"]
sources: []
category: investment
lifecycleStage: deal-origination
relevantRoles: ["investment-team", "technical-assistance"]
difficulty: intermediate
dataClassification: public
businessProblem: >
  Once a market has been flagged as a sourcing priority, the team needs a concrete list of actual
  companies — not just a macro overview — categorized by business model and scale, to decide whom
  to approach. Manually building this list by trawling registries, news and LinkedIn is slow and
  inconsistent across analysts.
whenToUse: >
  Use after a market has passed an initial ecosystem-level review (e.g. following the
  research-emerging-market-ecosystem workflow) and the team is ready to generate a concrete
  long-list of origination candidates in a specific segment (microfinance, digital lending,
  payments, mobile money, embedded finance).
requiredInputs:
  - "Target country or region and the specific segment(s) in scope"
  - "Abler's current investment mandate (ticket size, stage, sector focus, exclusions)"
  - "Access to a deep-research-capable AI tool with web search"
recommendedTools:
  - "Claude (Deep Research / web search)"
  - "Perplexity (source triangulation)"
  - "Crunchbase or Tracxn (if licensed, for company-level verification)"
  - "LinkedIn Sales Navigator (for team/scale signals)"
steps:
  - title: "Define scope and segment taxonomy"
    detail: "Specify the country/region, the segment(s) in scope, and a simple taxonomy (e.g. licensed MFI, digital-only lender, bank-led program, PSP, mobile money operator) so results can be categorized consistently."
  - title: "Generate a candidate long-list"
    detail: "Run a structured research prompt asking for companies in-scope with basic attributes (founding year, ownership type, approximate scale if disclosed, licensing status), requiring a source citation for every entry."
  - title: "Verify each entity's existence and basic facts"
    detail: "Check each candidate against an independent source — a regulator's licensed-entity registry, company registry, or the company's own website — before it is treated as real and active."
  - title: "Categorize and flag whitespace"
    detail: "Group candidates by business model and estimated stage/scale, and separately note any segment the research surfaced little or no activity in, which may itself be a sourcing signal."
  - title: "Score against the mandate"
    detail: "Flag which candidates plausibly fit Abler's mandate (ticket size, stage, geography, impact thesis) versus which are out of scope, with a one-line rationale each."
  - title: "Log into the pipeline tracker"
    detail: "Enter qualifying candidates into the CRM/pipeline tracker with source citations attached, avoiding duplicate entries for companies already known to the team."
prompts: ["deep-research-country-ecosystem-brief"]
syntheticExample: >
  Analyst maps the digital consumer lending segment in "Northland" (a fictional frontier market)
  following a prior ecosystem-level brief. Scope: COUNTRY=Northland, SEGMENT=digital consumer
  lending and embedded finance, MANDATE=growth-stage non-bank lenders, ticket size USD 2-8m.
exampleOutput: >
  A 14-entity long-list (fictional/synthetic) split into 6 licensed non-bank digital lenders,
  3 bank-led digital lending programs, and 5 early-stage fintechs with pending licenses. Each
  entry carries a source citation to the regulator's licensed-lender registry or the company's
  own disclosures. Two entities initially suggested by the model could not be verified as
  currently active and were dropped. Whitespace flag: no dedicated SME digital lender identified
  in the segment, noted as a possible sourcing hypothesis.
qaChecklist:
  - "Every entity on the final list has been independently verified (registry, official website), not accepted from the AI's output alone."
  - "Duplicates against companies already known to Abler's pipeline are removed before distribution."
  - "Defunct, merged, or no-longer-active entities are flagged and excluded, not left on the list as active."
  - "Each mandate-fit flag includes a one-line rationale, not just a yes/no."
humanJudgmentRequirements: >
  The research produces a candidate list; deciding which companies are worth a warm introduction,
  reading relationship and reputational signals, and setting final outreach priority remain the
  investment team's judgment. AI-generated lists in frontier markets can have real coverage gaps
  for companies with limited online presence, so absence from the list is not evidence of absence.
commonMistakes:
  - "Treating an AI-generated market map as exhaustive, when frontier-market companies with low English-language web presence are often under-covered by web search."
  - "Adding unverified companies directly to the CRM without confirming they currently exist and are licensed/active."
  - "Missing locally well-known players that a generic web search simply does not surface — cross-check with local technical assistance contacts where available."
timeSavings:
  estimateLabel: "Cuts initial market-mapping from roughly a week of manual research to 1-2 days"
  basis: estimated
  note: "Based on comparison with the team's prior manual sourcing process; not yet measured via a controlled trial."
implementationDifficulty: intermediate
---

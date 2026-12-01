---
id: prompt-017
slug: country-regulatory-risk-quick-scan
title: "Country/regulatory risk quick-scan"
summary: "A fast, source-cited first pass on foreign ownership, capital controls, licensing and recent regulatory change for a given country and sector, explicitly flagging what needs local counsel confirmation."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["deep-research", "regulatory-risk", "deal-origination"]
relatedContent: ["deep-research-country-ecosystem-brief", "claude-code-research-agent-instructions"]
sources: []
category: deep_research
department: ["investment-team", "legal-compliance"]
lifecycleStage: deal-origination
difficulty: intermediate
compatibleTools: ["Claude", "Perplexity", "ChatGPT"]
variables: ["COUNTRY", "SECTOR", "REGULATORY_FOCUS_AREAS"]
promptText: |
  Conduct a quick-scan (not exhaustive) regulatory and country-risk review for investing in
  [SECTOR] in [COUNTRY], focused on: [REGULATORY_FOCUS_AREAS].

  Requirements:
  1. Cite a specific, named, dated source for every regulatory claim (law/regulation name,
     regulator, effective date where known). If you are not confident of the current status of a
     regulation, say so explicitly rather than stating it as settled fact — regulatory frameworks
     change and your training data may be outdated.
  2. Cover: foreign ownership restrictions or approval requirements, capital controls/repatriation
     of returns, sector-specific licensing, and any recent (publicly reported) regulatory changes
     relevant to the focus areas.
  3. Separate "established, verifiable regulatory fact" from "general country-risk perception"
     (e.g., political stability commentary) and label each accordingly.
  4. Note explicitly that this is a quick-scan intended to inform a go/no-go on further diligence,
     not a substitute for local legal counsel, and flag the 2-3 items that most need confirmation
     from local counsel before proceeding.
whyItWorks: >
  Requiring the model to flag uncertainty about whether a regulation is still current directly
  addresses the known risk of LLMs presenting outdated regulatory information with high confidence.
  Separating verifiable fact from general risk perception keeps the output useful for an initial
  screen without overstating its reliability for a legal determination.
exampleInput: "COUNTRY=Northland (fictional), SECTOR=digital consumer lending, REGULATORY_FOCUS_AREAS=foreign ownership caps and interest rate ceilings"
exampleOutput: "A four-part scan with dated citations, a labeled fact/perception split, and a flagged list of two items (foreign ownership cap level, rate-cap enforcement history) needing local counsel confirmation."
---

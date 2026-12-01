---
id: prompt-018
slug: competitive-landscape-mapping
title: "Competitive landscape mapping"
summary: "Builds a sourced competitor positioning table and 2x2 map, refusing to add unsourced competitors and flagging where the landscape is genuinely contested or unclear."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-09"
lastUpdated: "2026-11-09"
lastVerified: "2026-11-09"
version: "1.0"
tags: ["competitive-analysis", "due-diligence", "market-mapping"]
relatedContent: ["due-diligence-request-list-generator", "country-regulatory-risk-quick-scan"]
sources: []
category: structured_analytical
department: ["investment-team"]
lifecycleStage: due-diligence
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT", "Perplexity"]
variables: ["TARGET_COMPANY", "SECTOR", "KNOWN_COMPETITORS", "GEOGRAPHY"]
promptText: |
  Build a competitive landscape map for [TARGET_COMPANY] in [SECTOR], [GEOGRAPHY].

  Known competitors to include: [KNOWN_COMPETITORS]. You may add others only if you can name a
  specific, citable public source establishing that they compete in this space — do not add a
  competitor based only on general sector familiarity without a source.

  Produce:
  1. A positioning table: company name, what they offer, target customer segment, known
     differentiator, source for each entry.
  2. A simple 2x2 or similar positioning framework (state the two axes you chose and why they are
     the most relevant axes for this sector) placing each company.
  3. A list of where the competitive landscape is genuinely unclear or contested (e.g., companies
     that claim overlapping but may not actually compete head-to-head) rather than forcing every
     company into a clean category.
  4. 3-5 follow-up questions for the deal team about competitive dynamics that public information
     could not resolve.
whyItWorks: >
  Requiring a citable source before adding a competitor beyond the user-provided list prevents the
  model from populating the map with plausible-sounding but unverified or outdated competitors,
  which is a common issue in fast-moving sectors. Asking it to name why it chose its 2x2 axes forces
  an explicit, checkable analytical choice rather than a default framework applied without judgment.
exampleInput: "TARGET_COMPANY=Northland Pay (fictional), SECTOR=digital remittances, GEOGRAPHY=East Africa corridor, KNOWN_COMPETITORS=Competitor A, Competitor B"
exampleOutput: "A five-row positioning table with sources, a 2x2 map on 'price' vs. 'agent network density', and three follow-up questions on unclear overlap with a fourth competitor."
---

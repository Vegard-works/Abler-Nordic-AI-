---
id: prompt-001
slug: deep-research-country-ecosystem-brief
title: "Deep research: country financial inclusion ecosystem brief"
summary: "Generates a sourced, structured first-pass brief on a country's financial inclusion or fintech ecosystem for deal origination."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-03"
lastUpdated: "2026-11-03"
lastVerified: "2026-11-03"
version: "1.0"
tags: ["deep-research", "deal-origination", "market-sizing"]
relatedContent: ["research-emerging-market-ecosystem"]
sources: []
category: deep_research
department: ["investment-team"]
lifecycleStage: deal-origination
difficulty: intermediate
compatibleTools: ["Claude", "Perplexity", "ChatGPT"]
variables: ["COUNTRY", "INDUSTRY", "ANALYSIS_OBJECTIVE"]
promptText: |
  You are supporting an investment team's early-stage market research. Research the financial
  inclusion / fintech ecosystem in [COUNTRY], focused on [INDUSTRY].

  Objective: [ANALYSIS_OBJECTIVE]

  Requirements:
  1. Use only information you can attribute to a specific, named, dated source. For every factual
     claim (market size, number of players, regulatory detail, penetration rate), include an inline
     citation with the source name and, where possible, a direct link.
  2. Prioritize primary sources: central bank publications, financial regulator data, World Bank/IMF/
     GSMA datasets, and official company disclosures. Treat vendor marketing and blog posts as lower-
     confidence secondary sources and label them as such.
  3. Structure your output as: (a) market size and growth, (b) key players and market structure,
     (c) regulatory environment, (d) distribution/technology infrastructure, (e) 3-5 sourcing
     hypotheses, (f) explicit list of what you could NOT verify or find public data for.
  4. Do not estimate or infer numbers that are not supported by a cited source. If no reliable figure
     exists, say so explicitly rather than producing a plausible-sounding placeholder.
  5. Flag anything that looks contested or inconsistent across sources rather than silently picking one.
whyItWorks: >
  The prompt forces source attribution at the claim level (not just a reference list at the end),
  which is the single biggest lever for catching hallucinated statistics. Explicitly ranking source
  types primes the model to prefer primary data. Requiring an explicit "could not verify" section
  counteracts the model's tendency to fill gaps with plausible-sounding but unsupported figures.
exampleInput: "COUNTRY=Northland (fictional), INDUSTRY=digital consumer lending, ANALYSIS_OBJECTIVE=assess whether to open sourcing activity this quarter"
exampleOutput: "See the synthetic example in the linked workflow: Research a new emerging market using public sources."
---

---
id: workflow-001
slug: research-emerging-market-ecosystem
title: "Research a new emerging market using public sources"
summary: "Build a structured, source-verified overview of a country's financial inclusion and fintech ecosystem before committing scarce analyst time to deeper screening."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-03"
lastUpdated: "2026-11-03"
lastVerified: "2026-11-03"
version: "1.0"
tags: ["market-research", "deal-origination", "financial-inclusion"]
relatedContent: ["map-financial-inclusion-ecosystem", "develop-initial-investment-thesis"]
sources:
  - label: "World Bank Global Findex Database"
    url: "https://www.worldbank.org/en/publication/globalfindex"
    publisher: "World Bank"
    sourceDate: "2025"
    lastVerified: "2026-11-03"
  - label: "IMF Financial Access Survey"
    url: "https://data.imf.org/?sk=E5DCAB7E-A5CA-4892-A6EA-598B5463A34C"
    publisher: "International Monetary Fund"
    sourceDate: "2025"
    lastVerified: "2026-11-03"
category: investment
lifecycleStage: deal-origination
relevantRoles: ["investment-team", "senior-management"]
difficulty: intermediate
dataClassification: public
businessProblem: >
  Before allocating analyst time to a new market, the investment team needs a fast, defensible
  first read on the size, maturity and structure of its financial inclusion ecosystem — without
  spending days manually aggregating public statistics across sources of uneven quality.
whenToUse: >
  Use this workflow when a market has been flagged as a candidate for sourcing activity (by thesis,
  investor mandate or inbound opportunity) and the team needs a structured first assessment within
  a day rather than a week.
requiredInputs:
  - "Country or region name"
  - "Access to a deep-research-capable AI tool (e.g. Claude with web search, Perplexity)"
  - "A list of 3-5 public data sources the team trusts for this market (central bank, World Bank, IMF, GSMA)"
recommendedTools:
  - "Claude (Deep Research / extended thinking with web search)"
  - "Perplexity (for rapid source triangulation)"
  - "NotebookLM (for synthesizing multiple downloaded PDFs)"
steps:
  - title: "Define the research brief"
    detail: "Write one paragraph specifying the country, the ecosystem segment (e.g. microfinance, digital lending, payments), and the decision the research will inform."
  - title: "Run a structured deep-research prompt"
    detail: "Use the reusable prompt below to generate a first-pass ecosystem overview, explicitly requiring the model to cite sources for every factual claim."
  - title: "Cross-check headline statistics against primary sources"
    detail: "For any number that would influence a go/no-go decision (market size, penetration rate, number of licensed institutions), open the cited source directly and confirm it says what the model claims."
  - title: "Identify gaps and contradictions"
    detail: "Ask the model explicitly: 'What is uncertain, contested, or not covered by the sources you used?' Document these as open questions rather than letting them disappear."
  - title: "Structure the findings into a one-page ecosystem brief"
    detail: "Convert validated findings into a standard format: market size, key players, regulatory environment, distribution channels, and 3-5 sourcing hypotheses."
  - title: "Route to the deal team for a go/no-go discussion"
    detail: "Attach the brief and the source list to the opportunity record in the pipeline tracker for discussion at the next pipeline review."
prompts: ["deep-research-country-ecosystem-brief"]
syntheticExample: >
  Analyst is evaluating "Northland" (a fictional frontier market) for digital lending exposure.
  They run the deep-research prompt with COUNTRY=Northland, SEGMENT=digital consumer lending,
  OBJECTIVE=assess whether to open sourcing activity this quarter.
exampleOutput: >
  A structured brief reporting (fictional/synthetic figures): estimated digital lending market of
  USD 180-240m in outstanding balances across 6 licensed non-bank lenders and 2 bank-led programs;
  regulatory cap on effective interest rates introduced in 2024; mobile penetration of 71%; two
  sourcing hypotheses (consolidation play among sub-scale lenders; underserved SME segment). Every
  figure carries an inline citation to the specific report and page/section it came from, and the
  brief flags that SME-segment default-rate data was not available from any public source checked.
qaChecklist:
  - "Every quantitative claim has a traceable source citation, not just a general reference."
  - "At least one source is a primary/official source (central bank, regulator, multilateral), not only secondary commentary."
  - "The brief explicitly states what it could NOT verify or find, rather than omitting gaps silently."
  - "No confidential or non-public deal information was used as input."
humanJudgmentRequirements: >
  AI-assisted research accelerates aggregation and first-pass synthesis. The sourcing decision itself —
  whether the market fits strategic mandate, risk appetite and portfolio construction — remains an
  investment professional's judgment call, informed by this brief but not delegated to it.
commonMistakes:
  - "Accepting a single aggregate statistic (e.g. 'the market is worth $X') without checking which year, currency and definition it uses."
  - "Treating vendor or fintech-company blog claims as equivalent in reliability to central bank or multilateral data."
  - "Skipping the explicit 'what's uncertain' step, which is where the most important risk flags usually surface."
timeSavings:
  estimateLabel: "Reduces a 2-3 day manual aggregation exercise to a half-day structured review"
  basis: estimated
  note: "Based on comparison with the team's prior manual market-scoping process; not yet measured via a controlled trial."
implementationDifficulty: intermediate
---

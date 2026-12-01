---
id: tool-003
slug: perplexity
title: "Perplexity (Perplexity AI)"
summary: "AI-powered answer engine built around real-time web search with inline citations, useful for quick research questions and fast fact-finding with source links attached."
status: published
authoringAgent: agent-03-tool-evaluation
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["research", "web-search", "citations"]
relatedContent: ["claude", "chatgpt"]
sources:
  - label: "Perplexity AI homepage"
    url: "https://www.perplexity.ai"
    publisher: "Perplexity AI"
    sourceDate: "2026"
    lastVerified: "2026-11-05"
provider: "Perplexity AI"
website: "https://www.perplexity.ai"
bestUseCases:
  - "Quick research questions that need current, citable web sources (market news, regulatory updates, company facts)"
  - "Country/sector quick-scans where inline source links speed up verification"
  - "Comparing a small number of named entities using publicly available web information"
relevantFunctions: ["investment-team", "impact-esg", "legal-compliance", "investor-relations"]
pricing:
  summary: "Free tier with limited searches; paid Pro tier with higher usage limits and access to additional models. Exact limits and pricing change periodically — verify current pricing before budgeting."
  verifiedDate: "2026-11-05"
integrations: ["API access (Sonar)", "Browser extension", "Mobile apps"]
strengths:
  - "Inline citations with links are a core, built-in feature rather than something that must be prompted for"
  - "Fast for quick, source-grounded factual questions compared to general chat assistants without live search"
  - "Useful first pass for surfacing recent news or regulatory changes on a named topic"
limitations:
  - "Citation presence does not guarantee the citation is read correctly or that the source itself is reliable — source quality still requires human judgment"
  - "Less suited than a general assistant to long, structured multi-step drafting or deep analysis of an uploaded document"
  - "Search coverage and recency depend on what is indexed and publicly crawlable; paywalled or very recent sources may be missed or misrepresented"
learningDifficulty: beginner
dataHandling: >
  Query and data handling terms differ between free and paid tiers and change over time. Verify
  current terms directly from Perplexity's privacy policy before entering anything beyond public
  information, and be aware that web-search-based tools may surface or echo content from
  low-quality or unreliable sites alongside credible ones.
enterpriseSecurity: >
  Enterprise/Pro-tier admin and data controls should be confirmed directly from current vendor
  documentation; no Abler Nordic review has yet assessed this tool for internal use.
approvalStatus: not_assessed
alternatives: ["chatgpt", "claude"]
practicalExamples:
  - "Running a country regulatory quick-scan prompt and manually verifying the top 2-3 cited sources before using any figure"
  - "Checking for recent news on a named company ahead of a screening call"
testedBy: documentation_based
---

---
id: prompt-025
slug: exit-readiness-assessment
title: "Exit readiness assessment"
summary: "Assesses a portfolio company's readiness across operational and financial dimensions for specific exit options, tying each assessment to the company's actual stated specifics rather than generic exit-options commentary."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-10"
lastUpdated: "2026-11-10"
lastVerified: "2026-11-10"
version: "1.0"
tags: ["exit-realization", "portfolio-management", "valuation"]
relatedContent: ["pre-mortem-investment-decision", "compare-financial-institution-metrics"]
sources: []
category: structured_analytical
department: ["portfolio-management", "investment-team"]
lifecycleStage: exit-realization
difficulty: advanced
compatibleTools: ["Claude", "ChatGPT"]
variables: ["PORTFOLIO_COMPANY_NAME", "CURRENT_PERFORMANCE_SUMMARY", "HOLD_PERIOD_TO_DATE", "EXIT_OPTIONS_UNDER_CONSIDERATION"]
promptText: |
  Assess exit readiness for [PORTFOLIO_COMPANY_NAME], held for [HOLD_PERIOD_TO_DATE].

  Current performance summary (use only this as your factual basis):
  [CURRENT_PERFORMANCE_SUMMARY]

  Exit options under consideration: [EXIT_OPTIONS_UNDER_CONSIDERATION]

  Produce an assessment covering:
  1. Operational readiness: based on the performance summary, what would a buyer/acquirer typically
     want to see cleaned up or demonstrated before a sale process (e.g., management team depth,
     customer concentration, audited financials, systems) — note explicitly where the summary does
     not give enough information to judge a given readiness factor.
  2. Financial readiness: trends in the summary that would support or undermine a valuation
     narrative, and what additional data (not in the summary) would be needed to build a credible
     valuation case.
  3. For each exit option listed, a short assessment of fit given the company's current profile
     (not a generic pros/cons of IPO vs. trade sale vs. secondary — tie it to this company's
     specifics as described).
  4. A timeline-sensitivity view: what would need to be true in the next 6-12 months for each exit
     option to remain realistic, and the single biggest readiness gap to close first.
  5. Explicitly state any area where you do not have enough information in the provided summary to
     make a reasonable assessment, rather than filling the gap with sector-typical assumptions
     presented as specific to this company.
whyItWorks: >
  Requiring the assessment of each exit option to tie back to the company's actual stated specifics
  (rather than a generic exit-options primer) is what makes this usable for a real portfolio review
  rather than a textbook answer. The explicit instruction to flag insufficient information prevents
  the model from substituting sector-typical assumptions for company-specific facts it was not
  given.
exampleInput: "PORTFOLIO_COMPANY_NAME=Example Microfinance Ltd, HOLD_PERIOD_TO_DATE=5 years, CURRENT_PERFORMANCE_SUMMARY=[steady loan book growth, one key-person dependency on the CEO, audited financials up to date], EXIT_OPTIONS_UNDER_CONSIDERATION=trade sale to a regional bank, secondary sale to another impact fund"
exampleOutput: "An assessment flagging CEO succession planning as the single biggest readiness gap, with the trade-sale option rated as more timeline-sensitive to that gap than the secondary sale option."
---

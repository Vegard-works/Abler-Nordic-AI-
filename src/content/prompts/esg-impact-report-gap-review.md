---
id: prompt-011
slug: esg-impact-report-gap-review
title: "Review an ESG/impact report for gaps"
summary: "Maps a portfolio company's ESG or impact report against a chosen framework, distinguishing output metrics from outcome claims and flagging methodology gaps."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
lastVerified: "2026-11-07"
version: "1.0"
tags: ["impact-esg", "document-analysis", "reporting"]
relatedContent: ["gender-lens-financial-inclusion-thesis", "due-diligence-request-list-generator"]
sources: []
category: document_analysis
department: ["impact-esg"]
lifecycleStage: portfolio-management
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["REPORT_NAME", "IMPACT_FRAMEWORK", "REPORTING_PERIOD"]
promptText: |
  Review the attached/pasted ESG or impact report, [REPORT_NAME], covering [REPORTING_PERIOD],
  against the [IMPACT_FRAMEWORK] framework (e.g., IRIS+, SDG alignment, a specific internal impact
  thesis).

  Base your review only on the content of the report provided — do not assume data exists elsewhere
  that is not in the document.

  Produce:
  1. A mapping of which framework categories the report addresses, with the specific section/page
     cited for each.
  2. A list of framework categories NOT addressed, or addressed only qualitatively where a
     quantitative metric would normally be expected.
  3. Any metric presented without a clear definition, baseline, or methodology — flag these as
     "needs methodology clarification" rather than assuming a standard definition was used.
  4. Any claim in the report that reads as an outcome claim (e.g., "improved financial resilience
     for X beneficiaries") but is only supported by an output metric (e.g., "X loans disbursed") in
     the underlying data — this output/outcome conflation is a common impact-reporting gap.
  5. A short prioritized list (3-5 items) of what to request from the portfolio company before the
     next reporting cycle to close the most important gaps.
whyItWorks: >
  Explicitly asking the model to distinguish output metrics from outcome claims targets one of the
  most common and consequential gaps in impact reporting, which is easy for both humans and models
  to gloss over. Grounding the review strictly in the provided document (rather than general ESG
  knowledge) keeps the gap analysis specific to this report rather than a generic ESG checklist.
exampleInput: "REPORT_NAME=Example Microfinance FY2025 Impact Report, IMPACT_FRAMEWORK=IRIS+ financial inclusion metrics, REPORTING_PERIOD=FY2025"
exampleOutput: "A framework mapping table plus a flagged list of three output/outcome conflations and a four-item priority request list for next cycle."
---

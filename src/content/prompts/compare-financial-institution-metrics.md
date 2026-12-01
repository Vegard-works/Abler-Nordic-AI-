---
id: prompt-010
slug: compare-financial-institution-metrics
title: "Compare financial institution performance metrics"
summary: "Builds a comparison table and narrative across named financial institutions strictly from user-supplied data, flagging outliers that may signal definitional differences."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
lastVerified: "2026-11-07"
version: "1.0"
tags: ["portfolio-management", "benchmarking", "financial-institutions"]
relatedContent: ["exit-readiness-assessment"]
sources: []
category: structured_analytical
department: ["portfolio-management", "finance"]
lifecycleStage: portfolio-management
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT", "Perplexity"]
variables: ["INSTITUTION_NAMES", "METRICS_OF_INTEREST", "DATA_PROVIDED", "TIME_PERIOD"]
promptText: |
  Compare the following financial institutions: [INSTITUTION_NAMES], on these metrics:
  [METRICS_OF_INTEREST], over [TIME_PERIOD].

  Use only the data provided below. Do not look up or estimate figures that are not included here,
  and do not fill gaps with industry-average assumptions presented as if they were specific to
  these institutions.

  Data provided:
  [DATA_PROVIDED]

  Output:
  1. A comparison table with institutions as columns and metrics as rows, using "not provided" for
     any cell you cannot fill from the data given.
  2. A short narrative (150-250 words) on what the comparison suggests, including any metric where
     one institution is a clear outlier and might warrant a follow-up question about data quality or
     definitional differences (e.g., different accounting standards, different NPL definitions).
  3. A list of follow-up data points that would most improve the reliability of this comparison.
whyItWorks: >
  Explicitly forbidding estimated or looked-up figures prevents the model from blending genuine
  portfolio data with plausible-sounding but unverified benchmark numbers, which is especially risky
  when comparing financial institutions across jurisdictions with different reporting standards. The
  outlier-flagging instruction directs attention to definitional risk rather than assuming all
  metrics are directly comparable.
exampleInput: "INSTITUTION_NAMES=Bank A, Bank B, Bank C (fictional), METRICS_OF_INTEREST=NPL ratio, cost-to-income ratio, ROE, TIME_PERIOD=FY2024-FY2025, DATA_PROVIDED=[pasted table from portfolio reporting]"
exampleOutput: "A three-column comparison table plus a narrative flagging Bank C's NPL ratio as a likely outlier worth confirming against its reporting methodology."
---

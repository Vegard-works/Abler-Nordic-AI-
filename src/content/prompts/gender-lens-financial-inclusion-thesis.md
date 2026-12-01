---
id: prompt-022
slug: gender-lens-financial-inclusion-thesis
title: "Gender-lens / financial inclusion impact thesis builder"
summary: "Develops a gender-lens impact thesis that traces a specific theory-of-change mechanism and explicitly flags missing gender-disaggregated evidence, guarding against impact-washing."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-10"
lastUpdated: "2026-11-10"
lastVerified: "2026-11-10"
version: "1.0"
tags: ["impact-esg", "gender-lens", "financial-inclusion"]
relatedContent: ["esg-impact-report-gap-review"]
sources: []
category: structured_analytical
department: ["impact-esg", "investment-team"]
lifecycleStage: preliminary-screening
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT", "Perplexity"]
variables: ["COMPANY_OR_OPPORTUNITY", "COUNTRY", "AVAILABLE_DATA"]
promptText: |
  Develop a gender-lens / financial inclusion impact thesis for [COMPANY_OR_OPPORTUNITY] in
  [COUNTRY], using only the data provided: [AVAILABLE_DATA]

  Structure the output as:
  1. Baseline problem statement: what specific financial inclusion gap (by gender, where data
     supports it) exists in this market/segment, citing the source for any prevalence or gap
     statistic used.
  2. Theory of change: how this company's product/model specifically addresses that gap (not a
     generic "financial inclusion is good" statement) — trace the mechanism from product feature to
     intended outcome.
  3. What the provided data can and cannot currently demonstrate about reach to women/underserved
     customers specifically (e.g., if gender-disaggregated data is not in what was provided, say so
     explicitly rather than assuming parity or any particular split).
  4. Risk of impact-washing: identify anything in the available materials that reads as an impact
     claim not yet backed by gender-disaggregated or outcome-level evidence.
  5. The 3-5 most important data points to request to properly evaluate this thesis (e.g., % of
     customers who are women, average loan size by gender, repayment/outcome data disaggregated
     where possible).
whyItWorks: >
  Requiring the theory of change to trace a specific mechanism (not a generic inclusion statement)
  and explicitly calling out missing gender-disaggregated data pushes back against the common
  pattern of impact theses that assert impact without demonstrating the underlying mechanism or
  evidence. Naming the impact-washing risk directly asks the model to critique the thesis's own
  evidentiary basis rather than simply restate it favorably.
exampleInput: "COMPANY_OR_OPPORTUNITY=Northland Pay (fictional), COUNTRY=Northland, AVAILABLE_DATA=[pitch deck claiming '40% of users are women', no further breakdown]"
exampleOutput: "A five-part thesis that flags the 40% figure as lacking a cited source and lists gender-disaggregated repayment data as the top follow-up request."
---

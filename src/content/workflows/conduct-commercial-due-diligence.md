---
id: workflow-006
slug: conduct-commercial-due-diligence
title: "Conduct AI-assisted commercial due diligence synthesis"
summary: "Synthesize customer/expert interviews, competitor data and market sizing into a coherent, source-attributed view of growth durability and competitive moat during commercial due diligence."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["due-diligence", "commercial-due-diligence", "market-analysis"]
relatedContent: ["synthesize-management-interview-notes", "review-esg-impact-considerations", "draft-investment-committee-memo"]
sources: []
category: investment
lifecycleStage: due-diligence
relevantRoles: ["investment-team"]
difficulty: advanced
dataClassification: confidential
businessProblem: >
  Commercial due diligence requires synthesizing many customer and expert interviews, company KPIs,
  and competitor data into a coherent view of growth durability, pricing power and competitive
  moat — typically a multi-week effort prone to inconsistent documentation and lost nuance across
  team members.
whenToUse: >
  Use during the due diligence phase once customer/expert interviews and competitor research are
  substantially complete, to synthesize findings for the commercial section of the due diligence
  output and the investment committee memo.
requiredInputs:
  - "Customer and expert call notes or transcripts"
  - "Company-provided KPIs and commercial data room materials"
  - "The competitive set and any available market sizing data"
recommendedTools:
  - "Claude (large context window, document upload)"
  - "NotebookLM (for synthesizing multiple source documents)"
steps:
  - title: "Compile all commercial inputs"
    detail: "Gather interview notes, company-provided KPIs, and competitor materials into a single working set, tagged by source."
  - title: "Extract recurring themes with attribution"
    detail: "Use a structured prompt to identify recurring positive and negative signals across interviews, with each theme attributed to the specific interview(s) it came from."
  - title: "Cross-reference claims against company metrics"
    detail: "Check whether interview-derived claims (e.g. churn, satisfaction, pricing sensitivity) are consistent with the company's own reported KPIs, and flag any divergence."
  - title: "Build the competitive positioning summary"
    detail: "Summarize the competitive set's relative positioning on price, product, and distribution, citing the specific sources each claim is based on."
  - title: "Draft the findings with confidence levels"
    detail: "Write the commercial due diligence findings section, tagging each finding's confidence level based on the strength and independence of its supporting evidence."
  - title: "Senior review before inclusion in IC materials"
    detail: "Have the senior deal lead review the draft findings against the underlying source material before they are incorporated into investment committee materials."
prompts: []
syntheticExample: >
  Deal team synthesizes 10 customer interviews and 2 industry expert calls conducted for
  "Fictional Co", a B2B invoice financing platform in a fictional emerging market, alongside the
  company's own reported default and renewal rates.
exampleOutput: >
  A findings summary (fictional/synthetic) noting that 7 of 10 customer interviewees cited faster
  disbursement speed as the primary reason for choosing the platform over banks, that 2 of 3
  company-selected reference customers described pricing as "comparable to informal lenders" which
  is inconsistent with the company's stated premium-pricing strategy, and that the sample was
  entirely company-selected references, flagged as a material limitation on how representative the
  findings are.
qaChecklist:
  - "Every finding is attributed to a specific interview or source, not presented as an unattributed aggregate."
  - "Contradictions between interviewees are explicitly surfaced, not smoothed into a falsely consistent narrative."
  - "The interview sample's size and selection bias (e.g. company-selected references) is stated plainly alongside the findings."
  - "No non-public counterparty information leaves the approved deal team's distribution list."
humanJudgmentRequirements: >
  Assessing the credibility and incentives of interviewees — especially company-selected
  references versus independently sourced contacts — and judging the durability of any competitive
  moat are investment professional judgment calls. AI synthesizes and organizes the evidence; it
  does not judge the trustworthiness of human sources.
commonMistakes:
  - "Treating company-selected reference calls as representative of the full customer base without flagging the selection bias."
  - "Letting AI-generated synthesis smooth over contradictory interview feedback into an artificially consistent story."
  - "Pasting raw interview transcripts containing counterparty personal information into tools without first checking data handling policy."
timeSavings:
  estimateLabel: "Cuts interview synthesis time from roughly 2-3 days to 4-6 hours for a typical 8-12 interview set"
  basis: estimated
  note: "Based on comparison with prior manual synthesis time; not yet measured via a controlled trial."
implementationDifficulty: advanced
---

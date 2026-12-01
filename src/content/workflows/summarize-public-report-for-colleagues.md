---
id: workflow-018
slug: summarize-public-report-for-colleagues
title: "Summarize a public report for colleagues"
summary: "Turn a long public report into a short, source-linked summary tailored to a specific audience and purpose, with key claims spot-checked against the original before sharing."
status: published
authoringAgent: agent-04-use-case-innovation
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["research-synthesis", "knowledge-sharing", "all-functions"]
relatedContent: ["map-financial-inclusion-ecosystem", "improve-internal-training-documentation"]
sources: []
category: productivity
lifecycleStage: not-applicable
relevantRoles: ["all-functions"]
difficulty: beginner
dataClassification: public
businessProblem: >
  Staff across functions regularly need to extract and circulate the relevant takeaways from long
  public reports — central bank reports, multilateral publications, industry reports, competitor
  disclosures — without reading the full document or losing important nuance in the process.
whenToUse: >
  Use whenever a colleague needs the practical implications of a long public document faster than
  reading it in full would allow, for a specific stated purpose or audience.
requiredInputs:
  - "The public report (PDF or link)"
  - "The specific question or audience the summary is for"
recommendedTools:
  - "Claude (document upload / long-context summarization)"
  - "NotebookLM"
steps:
  - title: "Upload the full report"
    detail: "Provide the model with the complete report rather than an excerpt, so it has full context."
  - title: "Specify audience and purpose"
    detail: "State who the summary is for and what decision or question it needs to support, rather than asking for a generic abstract."
  - title: "Generate the summary with citations"
    detail: "Require the model to cite the specific section or page behind each key claim in the summary."
  - title: "Spot-check the most important claims"
    detail: "Open the source document directly and verify 2-3 of the most consequential claims before the summary is shared."
  - title: "Share with the source attached"
    detail: "Distribute the summary with a link to the original report, so colleagues can go deeper on any point if needed."
prompts: []
syntheticExample: >
  Analyst summarizes a fictional 52-page multilateral report on digital lending regulation trends
  for the investment team, focused on implications for Abler's financial inclusion thesis.
exampleOutput: >
  A two-paragraph summary citing specific report sections for each claim, noting that the report's
  headline statistic on regional credit growth uses 2023 data (verified by opening the cited page
  directly), and flagging that the report's methodology section notes the data excludes informal
  lending, which is relevant context for how the figure should be read.
qaChecklist:
  - "The summary states clearly that it is a summary and links to the original source."
  - "Key figures or claims are spot-checked against the source document before distribution."
  - "The summary is tailored to the stated audience and purpose rather than a generic abstract."
  - "Any internal commentary added to the summary is clearly labeled as the summarizer's own view, not attributed to the report."
humanJudgmentRequirements: >
  Deciding what is actually relevant or material to flag for a given audience, and adding internal
  context or implications, remains the summarizer's responsibility. The AI-produced summary is a
  starting draft, not a finished analytical judgment.
commonMistakes:
  - "Circulating an AI summary without ever opening the source report."
  - "Losing important caveats or methodology notes that change how a headline figure should be read."
  - "Summarizing an outdated version of a report that has since been revised."
timeSavings:
  estimateLabel: "Cuts a 40-60 page report down to a shareable summary in 15-20 minutes versus 1-2 hours of manual reading and summarizing"
  basis: estimated
  note: "Based on comparison with prior manual reading/summarizing time; not yet measured via a controlled trial."
implementationDifficulty: beginner
---

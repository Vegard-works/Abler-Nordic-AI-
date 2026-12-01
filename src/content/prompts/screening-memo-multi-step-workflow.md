---
id: prompt-013
slug: screening-memo-multi-step-workflow
title: "Multi-step workflow: from company name to screening memo"
summary: "A three-stage, checkpointed workflow that takes a company name through public-information gathering, screening questions, and a final memo without letting the model fabricate answers it was not given."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
lastVerified: "2026-11-07"
version: "1.0"
tags: ["multi-step-workflow", "screening-memo", "deal-origination"]
relatedContent: ["draft-investment-screening-memo", "due-diligence-request-list-generator"]
sources: []
category: multi_step_workflow
department: ["investment-team"]
lifecycleStage: preliminary-screening
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT", "Perplexity"]
variables: ["COMPANY_NAME", "SECTOR", "COUNTRY", "PUBLICLY_AVAILABLE_MATERIALS"]
promptText: |
  We are going to build a preliminary screening memo for [COMPANY_NAME] ([SECTOR], [COUNTRY]) in
  stages. Work through each step and pause for my confirmation before moving to the next one.

  Step 1 — Public information gather: Using only the materials I provide here (do not assume
  access to the live internet unless told otherwise): [PUBLICLY_AVAILABLE_MATERIALS]. Summarize
  what is known about the business model, stated traction, and team, with a source citation for
  each point. List what is notably missing (e.g., no financials, no customer references).

  Step 2 (after I confirm Step 1): Draft a set of 8-10 screening questions that would most
  efficiently determine whether this is a fit for Abler Nordic's mandate, prioritized by which
  would most quickly disqualify or qualify the opportunity.

  Step 3 (after I confirm Step 2): Using my answers to the Step 2 questions (which I will provide),
  draft the preliminary screening memo in Abler Nordic's standard format: overview, thesis
  hypothesis, fit with mandate, key risks, recommendation (proceed to first call / request more
  information / pass).

  Do not skip ahead to Step 3 content in your Step 1 or Step 2 responses, and do not fabricate my
  answers to the screening questions — wait for me to supply them.
whyItWorks: >
  Breaking the task into explicit, confirmed stages prevents the common failure mode where a model
  jumps ahead and fabricates plausible answers to questions it has not actually been given, which is
  especially risky for investment screening where invented traction data could mislead a reviewer.
  The checkpoint structure also mirrors how a human associate would actually work the problem,
  making each stage easy to sanity-check before committing more effort.
exampleInput: "COMPANY_NAME=Northland Pay (fictional), SECTOR=digital remittances, COUNTRY=Northland, PUBLICLY_AVAILABLE_MATERIALS=[company website text, one press article]"
exampleOutput: "Step 1 summary with citations and a 'notably missing' list; Step 2's ten prioritized questions; Step 3's final memo once answers are supplied."
---

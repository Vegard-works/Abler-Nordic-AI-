---
id: workflow-004
slug: develop-initial-investment-thesis
title: "Develop an initial investment thesis for a screened opportunity"
summary: "Draft a structured first-pass investment thesis — market, business model, moat, risks, impact case — once an opportunity has passed mandate screening and before committing full due diligence resources."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["preliminary-screening", "investment-thesis", "pre-due-diligence"]
relatedContent: ["screen-companies-against-mandate", "develop-investment-thesis-pre-mortem", "draft-investment-committee-memo"]
sources: []
category: investment
lifecycleStage: preliminary-screening
relevantRoles: ["investment-team", "portfolio-management"]
difficulty: intermediate
dataClassification: confidential
businessProblem: >
  After an opportunity clears mandate screening, the team needs a structured first-draft thesis to
  decide whether it merits full due diligence resources, rather than proceeding on momentum or an
  unstructured sense that "this looks promising."
whenToUse: >
  Use once an opportunity has passed initial screening and before committing a full due diligence
  team and budget, typically ahead of a preliminary-screening committee discussion.
requiredInputs:
  - "The screening summary and company-provided materials"
  - "Any market research brief already completed for the country/segment"
  - "Abler's standard investment thesis template"
recommendedTools:
  - "Claude (drafting and structuring)"
  - "Abler's internal thesis template"
steps:
  - title: "Synthesize available inputs"
    detail: "Pull together the screening summary, company materials, and any existing market research into a single working set of facts, clearly separating what is verified from what is assumed."
  - title: "Draft the thesis in the standard structure"
    detail: "Problem/solution, business model, market size and dynamics, competitive position, financial snapshot, impact thesis, key risks, and why-now/why-Abler — using the standard template so theses are comparable across deals."
  - title: "Stress-test the thesis"
    detail: "Explicitly prompt for the strongest counter-arguments and alternative explanations for the company's traction, rather than only reinforcing the initial narrative."
  - title: "List open questions for due diligence"
    detail: "Convert identified gaps and unverified assumptions into a concrete, prioritized list of questions the due diligence workstreams need to answer."
  - title: "Circulate for peer review"
    detail: "Share the draft thesis with at least one peer investment professional not involved in origination, to catch anchoring or narrative bias before it goes further."
prompts: []
syntheticExample: >
  Analyst drafts an initial thesis for "Northland Microfinance Ltd" (fictional), a digital-first
  microfinance institution serving smallholder farmers in a fictional frontier market, following a
  positive mandate screen.
exampleOutput: >
  A two-page thesis stating the core bet (underserved smallholder segment, mobile-first
  distribution reduces cost-to-serve), noting that reported 90%+ repayment rates are company-
  provided and unverified, flagging regulatory interest-rate-cap risk as the top open question,
  and listing five specific due diligence questions on credit methodology, portfolio quality, and
  funding structure.
qaChecklist:
  - "The thesis explicitly separates verified facts, company-reported claims, and analyst assumptions."
  - "Every quantitative claim is traceable to a specific source."
  - "The risk section is specific to this deal's actual facts, not generic boilerplate."
  - "The open-questions list is concrete and assignable to specific due diligence workstreams."
humanJudgmentRequirements: >
  Thesis conviction, risk appetite calibration, and the decision to commit due diligence resources
  are investment professional judgment calls informed by this draft, never delegated to it. A
  peer reviewer's human challenge to the thesis remains an essential check that AI drafting cannot
  replace.
commonMistakes:
  - "Writing a thesis that mirrors the company's own pitch narrative rather than independently testing it."
  - "Omitting an explicit 'why could this thesis be wrong' section."
  - "Overweighting company-provided financial projections as if they were verified historicals."
timeSavings:
  estimateLabel: "Cuts initial thesis drafting from roughly a full day to 2-3 hours"
  basis: estimated
  note: "Based on comparison with prior manual drafting time; not yet measured via a controlled trial."
implementationDifficulty: intermediate
---

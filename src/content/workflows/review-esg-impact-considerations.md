---
id: workflow-008
slug: review-esg-impact-considerations
title: "Review ESG and impact considerations during due diligence"
summary: "Map a target company's E&S practices and impact evidence against recognized frameworks (IFC Performance Standards, IRIS+) to produce a deal-specific, evidence-graded ESG and impact due diligence section."
status: published
authoringAgent: agent-05-investment-intelligence
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["due-diligence", "esg", "impact-measurement", "responsible-investing"]
relatedContent: ["conduct-commercial-due-diligence", "draft-investment-committee-memo", "develop-investment-thesis-pre-mortem"]
sources:
  - label: "IFC Performance Standards on Environmental and Social Sustainability"
    url: "https://www.ifc.org/en/insights-reports/2012/ifc-performance-standards"
    publisher: "International Finance Corporation"
    sourceDate: "2012"
    lastVerified: "2026-11-06"
  - label: "IRIS+ System"
    url: "https://iris.thegiin.org/"
    publisher: "Global Impact Investing Network (GIIN)"
    sourceDate: "2025"
    lastVerified: "2026-11-06"
  - label: "Operating Principles for Impact Management"
    url: "https://www.impactprinciples.org/"
    publisher: "Operating Principles for Impact Management Secretariat"
    sourceDate: "2025"
    lastVerified: "2026-11-06"
category: investment
lifecycleStage: due-diligence
relevantRoles: ["impact-esg", "investment-team"]
difficulty: intermediate
dataClassification: confidential
businessProblem: >
  Abler's mandate requires a credible impact and ESG case alongside financial return. Due
  diligence teams need a structured, framework-aligned way to assess environmental and social
  risks and the evidentiary quality of impact claims, without reducing the review to a generic
  box-ticking exercise.
whenToUse: >
  Use during due diligence once the company's ESG/impact data room materials are available, to
  produce the ESG and impact section of the due diligence output ahead of the investment committee
  memo.
requiredInputs:
  - "Company ESG and impact data room materials"
  - "IFC Performance Standards (or the applicable local E&S framework)"
  - "Abler's impact thesis / theory of change for this deal"
  - "IRIS+ or Abler's existing impact metrics taxonomy"
recommendedTools:
  - "Claude"
  - "Abler's internal ESG due diligence checklist template"
steps:
  - title: "Map current practices against the framework"
    detail: "Assess the company's current environmental and social practices against each relevant IFC Performance Standards category (or the applicable local equivalent)."
  - title: "Grade the evidentiary quality of impact claims"
    detail: "For each impact claim, assess whether it is supported by data the company collects directly, by a credible third party, or is anecdotal/marketing in nature."
  - title: "Identify E&S risks requiring an action plan"
    detail: "Flag specific risks that would need a documented E&S action plan as a condition of investment, distinct from risks that are already adequately managed."
  - title: "Align proposed impact KPIs to a recognized taxonomy"
    detail: "Map the company's proposed or existing impact metrics to IRIS+ or Abler's internal metrics taxonomy, noting any metric that has no clear equivalent and needs to be defined."
  - title: "Draft the ESG/impact DD section"
    detail: "Write the section with an explicit risk rating and clearly separated recommendations: conditions precedent to closing versus post-close monitoring covenants."
prompts: []
syntheticExample: >
  ESG/impact reviewer assesses "Northland Microfinance Ltd" (fictional), a microfinance
  institution serving smallholder farmers, against IFC Performance Standards 1 (E&S management
  systems) and 2 (labor), and maps its reported "households reached" metric to IRIS+.
exampleOutput: >
  A findings section (fictional/synthetic) rating labor practices as moderate risk due to an
  absence of a documented grievance mechanism for loan officers (Performance Standard 2 gap,
  recommended as a condition subsequent), rating the "households reached" impact metric as output-
  level only with no outcome data currently collected (e.g. no measurement of income or resilience
  change), and recommending a post-close covenant to begin collecting an agreed outcome-level
  metric aligned to IRIS+ within 12 months.
qaChecklist:
  - "Each E&S risk rating is supported by specific evidence, not just the name of the framework category."
  - "Impact metrics are explicitly classified as output-level or outcome-level data, not conflated."
  - "Any framework area with no available evidence is flagged as a data gap, not assumed to be compliant."
  - "Recommendations clearly separate condition-precedent items from post-close monitoring covenants."
humanJudgmentRequirements: >
  Assigning the final E&S risk category and judging whether findings are deal-breaking or
  manageable with an action plan requires experienced ESG/impact professional judgment informed
  by site-specific context that AI research cannot independently verify. This workflow structures
  the review; it does not make the risk-acceptance decision.
commonMistakes:
  - "Treating company self-assessment questionnaires as verified fact rather than one input requiring corroboration."
  - "Applying a generic ESG framework without adapting it to sector-specific risks (e.g. labor practices in agriculture versus data privacy in digital lending)."
  - "Conflating marketing-style impact claims with measured outcome data."
timeSavings:
  estimateLabel: "Structures ESG due diligence review from roughly 3-4 days of manual framework mapping to 1-1.5 days"
  basis: estimated
  note: "Based on comparison with prior manual review time; not yet measured via a controlled trial."
implementationDifficulty: intermediate
---

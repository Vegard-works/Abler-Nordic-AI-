---
id: prompt-007
slug: due-diligence-request-list-generator
title: "Generate a due diligence request list"
summary: "Produces a categorized, prioritized due diligence request list tailored to a specific deal type and known risk areas, including ESG/impact data requests."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["due-diligence", "checklist", "template"]
relatedContent: ["competitive-landscape-mapping", "esg-impact-report-gap-review"]
sources: []
category: template
department: ["investment-team", "legal-compliance"]
lifecycleStage: due-diligence
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["COMPANY_NAME", "SECTOR", "DEAL_TYPE", "KNOWN_RISK_AREAS"]
promptText: |
  Draft a due diligence request list for [COMPANY_NAME], a [SECTOR] company, for a proposed
  [DEAL_TYPE] (e.g., minority growth equity, majority buyout, private credit facility).

  Known or suspected risk areas to probe in particular: [KNOWN_RISK_AREAS]

  Organize the request list into standard categories:
  1. Corporate and legal (cap table, constitutional documents, material contracts, litigation)
  2. Financial (audited/management accounts, management reporting pack, budget vs. actual history,
     debt schedules)
  3. Commercial (customer concentration, contract terms, pipeline, churn)
  4. Operational / technology
  5. HR and key-person dependency
  6. Regulatory and compliance (sector-specific, and jurisdiction-specific where relevant)
  7. ESG / impact (relevant given Abler Nordic's impact mandate — include data needed to assess
     impact thesis and any safeguarding/E&S risk)

  Within each category, list specific documents/data requested (not vague categories) and mark
  which items are most time-sensitive to request first given the known risk areas above. Flag any
  item on the list that is unusual to request for this deal type so the deal lead can decide
  whether to include it.
whyItWorks: >
  Providing a fixed category structure plus asking for specificity ("not vague categories") pushes
  the model away from generic boilerplate request lists toward ones tailored to the actual flagged
  risk areas. Asking it to flag unusual requests keeps a human in the loop on judgment calls rather
  than silently including non-standard asks.
exampleInput: "COMPANY_NAME=Example Microfinance Ltd, SECTOR=microfinance, DEAL_TYPE=majority buyout, KNOWN_RISK_AREAS=loan book quality and branch-level fraud controls"
exampleOutput: "A seven-category list with loan-book aging reports and branch audit records flagged as highest priority given the known risk areas."
---

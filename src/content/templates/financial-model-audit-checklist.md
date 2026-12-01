---
id: template-005
slug: financial-model-audit-checklist
title: "AI-assisted financial model audit checklist"
summary: "A checklist for auditing a financial model that was built or significantly edited with AI assistance before it is relied on for a decision."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["checklist", "financial-modeling", "quality-assurance"]
relatedContent: ["verifying-ai-outputs", "investment-memo-review-checklist"]
sources: []
type: checklist
items:
  - "All hard-coded inputs have been traced back to a source document, and none have been left as an unverified AI-suggested placeholder."
  - "Every formula touched by AI assistance has been opened and read, not just spot-checked against its output, to confirm the logic matches the stated assumption."
  - "Key outputs (IRR, MOIC, valuation, unit economics) have been independently recomputed by hand or in a separate calculation, not only trusted from the model's own summary."
  - "Date and period logic (fiscal year alignment, compounding frequency, day-count conventions) has been checked explicitly, since these are a common source of silent AI-introduced errors."
  - "Currency and unit consistency has been checked across every tab and formula, especially where the AI may have mixed local currency and USD figures."
  - "Circular references, broken links, and #REF/#DIV errors have been checked for and resolved, not hidden by a wrapper formula."
  - "Sensitivity or scenario analysis has been stress-tested with at least one extreme input to confirm the model behaves sensibly, not just at the base case."
  - "A second reviewer, not the original preparer, has independently recomputed at least the headline output figures."
  - "Any AI-generated commentary or narrative describing the model's results has been checked against the actual numbers in the model, not accepted as an accurate paraphrase."
  - "The model's confidentiality classification has been respected throughout — it was only edited in an approved tool if confidential deal data was involved."
---

---
id: prompt-019
slug: spreadsheet-formula-consistency-review
title: "Review a spreadsheet for formula inconsistencies"
summary: "Checks a financial model extract for broken formula patterns, reference errors, circularity, and unit mismatches, reporting findings as a specific, evidence-based table."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-09"
lastUpdated: "2026-11-09"
lastVerified: "2026-11-09"
version: "1.0"
tags: ["quality-assurance", "excel", "financial-modeling"]
relatedContent: ["debt-amortization-schedule-formulas", "dcf-sensitivity-table-builder"]
sources: []
category: quality_assurance
department: ["finance", "investment-team"]
lifecycleStage: financial-modeling-valuation
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["SPREADSHEET_DESCRIPTION_OR_EXTRACT", "SHEET_PURPOSE"]
promptText: |
  You are reviewing a financial model/spreadsheet for formula inconsistencies. The sheet's purpose
  is: [SHEET_PURPOSE].

  Spreadsheet content/formulas provided (as text extract, screenshot description, or pasted
  formulas):
  [SPREADSHEET_DESCRIPTION_OR_EXTRACT]

  Check specifically for:
  1. Rows or columns where most cells use a consistent formula pattern but one or more cells break
     the pattern (e.g., a hardcoded value where every adjacent cell has a formula, or a formula
     referencing the wrong row/column).
  2. Inconsistent absolute/relative referencing that would break if the formula were dragged/copied.
  3. Circular reference risk.
  4. Unit mismatches (e.g., a formula that appears to mix a percentage and a whole-number input, or
     mixes currencies without a conversion step).
  5. Any formula that silently fails to error-check its result (e.g., a check-sum/balance-check row
     with no flag if the row does not actually tie out).

  Output as a table: Location (cell/row description) | Issue found | Why it's a concern | Suggested
  fix. If you find no evidence of a particular issue type from what was provided, say so rather than
  inventing a finding to seem thorough.
whyItWorks: >
  Explicitly listing the specific error patterns to search for (broken pattern cells, reference
  errors, circularity, unit mismatches) gives the model a concrete checklist rather than a vague
  "review this spreadsheet" instruction, which produces more actionable and specific findings. The
  instruction not to invent findings for completeness addresses a known failure mode where models
  manufacture minor issues to appear thorough.
exampleInput: "SHEET_PURPOSE=5-year revenue build, SPREADSHEET_DESCRIPTION_OR_EXTRACT=[pasted formula text from columns C through H, rows 10-40]"
exampleOutput: "A four-row findings table flagging one hardcoded cell in row 27 and one relative-reference error in column G, with a note that no circularity or unit-mismatch evidence was found."
---

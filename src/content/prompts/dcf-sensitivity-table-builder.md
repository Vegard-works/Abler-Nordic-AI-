---
id: prompt-004
slug: dcf-sensitivity-table-builder
title: "Build a DCF sensitivity table structure (Excel or Python)"
summary: "Generates the structural setup for a multi-variable DCF sensitivity table in Excel's Data Table feature or Python, without fabricating numeric outputs."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["financial-modeling", "dcf", "excel", "python"]
relatedContent: ["debt-amortization-schedule-formulas", "spreadsheet-formula-consistency-review"]
sources: []
category: financial_modeling
department: ["investment-team", "finance"]
lifecycleStage: financial-modeling-valuation
difficulty: advanced
compatibleTools: ["Claude", "ChatGPT"]
variables: ["BASE_CASE_ASSUMPTIONS", "SENSITIVITY_VARIABLES", "OUTPUT_TOOL"]
promptText: |
  You are helping build the structure (not the final numbers) for a DCF sensitivity table in
  [OUTPUT_TOOL] (Excel or Python).

  Base case assumptions:
  [BASE_CASE_ASSUMPTIONS]

  Variables to sensitize, with the ranges to test for each:
  [SENSITIVITY_VARIABLES]

  Produce:
  1. A two-way (or N-way, if more than two variables) sensitivity table layout, specifying exactly
     which cells/variables sit on which axis.
  2. If Excel: the specific Data Table (what-if analysis) setup, including which cell holds the
     output formula being sensitized (e.g., NPV or implied share price) and which input cells
     correspond to the row/column headers. Write this as step-by-step instructions, not a finished
     workbook.
  3. If Python: a function signature and loop/vectorized structure (e.g., using numpy) that
     produces an equivalent matrix, plus a note on how to visualize it (heatmap).
  4. A checklist of common DCF sensitivity-table errors to check for afterward (e.g., circular
     references, hardcoded values that should be formulas, terminal value dominating all scenarios).
  5. Do not output a finished numeric sensitivity table from assumptions you were not given full
     historicals for — this is a structure-building exercise, not a substitute for the underlying
     model.
whyItWorks: >
  Separating "build the structure" from "generate the numbers" keeps the model from fabricating a
  plausible-looking DCF output when it has not actually been given the full underlying model — a
  common failure mode in financial-modeling prompts. The explicit error checklist reuses the
  model's own pattern-matching ability as a review step rather than only a generation step.
exampleInput: "BASE_CASE_ASSUMPTIONS=[5-year FCF projection, 9% WACC, 2% terminal growth], SENSITIVITY_VARIABLES=WACC 7-11%, terminal growth 1-3%, OUTPUT_TOOL=Excel"
exampleOutput: "Step-by-step Data Table instructions naming the NPV output cell and the WACC/terminal-growth input cells, plus a five-item error checklist."
---

---
id: prompt-005
slug: debt-amortization-schedule-formulas
title: "Write Excel formulas for a debt amortization schedule"
summary: "Produces explained, pasteable Excel formulas for a debt amortization schedule across common structures (annuity, bullet, floating-rate, PIK) without inventing numeric output."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["financial-modeling", "excel", "debt", "formulas"]
relatedContent: ["dcf-sensitivity-table-builder", "spreadsheet-formula-consistency-review"]
sources: []
category: financial_modeling
department: ["finance", "investment-team"]
lifecycleStage: financial-modeling-valuation
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["LOAN_AMOUNT", "INTEREST_RATE_STRUCTURE", "TERM", "REPAYMENT_FREQUENCY", "AMORTIZATION_TYPE"]
promptText: |
  Write the Excel formulas (not a filled-in table of numbers) for a debt amortization schedule with
  the following terms:

  - Principal: [LOAN_AMOUNT]
  - Interest rate structure: [INTEREST_RATE_STRUCTURE] (e.g., fixed, or floating with a reference
    rate plus spread)
  - Term: [TERM]
  - Repayment frequency: [REPAYMENT_FREQUENCY]
  - Amortization type: [AMORTIZATION_TYPE] (e.g., straight-line, equal installment/annuity-style,
    bullet with interest-only periods, PIK toggle)

  For each column of the schedule (opening balance, interest expense, scheduled principal
  repayment, any prepayment logic, closing balance), provide:
  1. The exact Excel formula, written using relative/absolute cell references (e.g., $B$2) with a
     one-line explanation of each reference.
  2. Call out any circularity risk (e.g., interest calculated on an average balance that depends on
     repayment in the same period) and how to structure the sheet to avoid an unintended circular
     reference.
  3. If the structure includes a floating rate, show how to link the periodic rate to a
     reference-rate input cell rather than hardcoding it.
  4. A short list of sanity checks (e.g., closing balance in the final period equals zero for a
     fully amortizing loan).

  Do not output a populated numeric schedule — only the formula logic and structure, since exact
  figures depend on the live reference rate and deal-specific inputs.
whyItWorks: >
  Asking for formulas with explained cell references, rather than a finished numeric table, produces
  an output the user can directly paste into their own model with their own real inputs — avoiding
  the risk of a plausible-looking but wrong set of invented numbers. Explicitly flagging circular-
  reference risk addresses the most common technical error in amortization schedules with
  average-balance interest calculations.
exampleInput: "LOAN_AMOUNT=EUR 10,000,000, INTEREST_RATE_STRUCTURE=floating EURIBOR+450bps, TERM=5 years, REPAYMENT_FREQUENCY=quarterly, AMORTIZATION_TYPE=equal installment with 2-year bullet tail"
exampleOutput: "Column-by-column formulas (e.g., opening balance ='PriorPeriod'!F10) with circularity and floating-rate linkage notes, and a five-item sanity-check list."
---

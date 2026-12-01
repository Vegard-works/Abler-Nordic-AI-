---
id: prompt-003
slug: draft-investment-screening-memo
title: "Draft an investment screening memo from research notes"
summary: "Turns raw research notes into a structured first-pass screening memo, including evidence both for and against the working thesis."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["screening-memo", "investment-thesis", "structured-drafting"]
relatedContent: ["screening-memo-multi-step-workflow", "red-team-investment-thesis"]
sources: []
category: structured_analytical
department: ["investment-team"]
lifecycleStage: preliminary-screening
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["COMPANY_NAME", "SECTOR", "RESEARCH_NOTES", "INVESTMENT_THESIS_HYPOTHESIS"]
promptText: |
  You are a research associate drafting a first-pass investment screening memo for [COMPANY_NAME],
  operating in [SECTOR].

  Use ONLY the research notes provided below as your factual source. Do not invent financial
  figures, customer counts, or market data that are not present in the notes.

  Research notes:
  [RESEARCH_NOTES]

  Working thesis to test: [INVESTMENT_THESIS_HYPOTHESIS]

  Produce a screening memo with these sections:
  1. Company overview (2-3 sentences)
  2. Business model and revenue streams
  3. Market and competitive position (note explicitly where the notes are thin)
  4. Evidence for the thesis
  5. Evidence against the thesis / key risks
  6. Open questions that should be resolved before a first call or deeper diligence
  7. Recommendation: proceed / proceed with conditions / pass, with one-sentence justification

  Where the notes do not support a claim, write "not established in notes provided" instead of
  filling the gap with a plausible-sounding number.
whyItWorks: >
  Constraining the model to the supplied notes (rather than letting it draw on general training
  knowledge about the sector) is the key safeguard against fabricated financials in a screening
  context. Asking for both supporting and opposing evidence in parallel reduces one-sided,
  thesis-confirming output.
exampleInput: "COMPANY_NAME=Northland Pay (fictional), SECTOR=digital remittances, RESEARCH_NOTES=[call notes + pitch deck excerpts], INVESTMENT_THESIS_HYPOTHESIS=can become the default remittance rail for migrant corridor X"
exampleOutput: "A seven-section memo ending in 'proceed with conditions: confirm regulatory licensing status and unit economics before first call.'"
---

---
id: prompt-002
slug: summarize-public-report-with-citations
title: "Summarize a public report with mandatory source citations"
summary: "Produces a citation-anchored summary of a long public report (annual report, regulator publication, market study) so every claim can be spot-checked against the source."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["document-analysis", "citations", "hallucination-prevention"]
relatedContent: ["qa-pass-hallucinated-citations", "claude"]
sources: []
category: document_analysis
department: ["investment-team", "finance"]
lifecycleStage: due-diligence
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT", "NotebookLM"]
variables: ["DOCUMENT_NAME", "FOCUS_AREAS", "OUTPUT_FORMAT"]
promptText: |
  You are summarizing [DOCUMENT_NAME], a public report, for an investment team member who has not
  read it.

  Requirements:
  1. Summarize only what is stated in the document provided; do not supplement with outside
     knowledge or assumptions.
  2. For every factual claim, figure, or quote in your summary, include an inline citation
     referencing the page number or section of the source document.
  3. Focus your summary on: [FOCUS_AREAS].
  4. Structure the output as: [OUTPUT_FORMAT].
  5. If a figure or claim relevant to the focus areas is mentioned but unclear, ambiguous, or
     contradicted elsewhere in the document, flag it explicitly rather than resolving the
     ambiguity yourself.
  6. End with a short list of questions a reader should follow up on with primary sources, given
     what the document does not cover.
whyItWorks: >
  Anchoring every claim to a page/section citation makes it easy for a human reviewer to spot-check
  the summary against the source in seconds, which is the fastest practical defense against
  hallucination in document summarization. Restricting the model to only the provided document
  (rather than general knowledge) prevents it from blending in unverified outside facts.
exampleInput: "DOCUMENT_NAME=Fictional Holdings PLC FY2025 Annual Report, FOCUS_AREAS=revenue growth drivers and liquidity risk, OUTPUT_FORMAT=five bullet points plus a risks table"
exampleOutput: "Bullet summary with citations such as (p.12, Liquidity section), followed by a risks table and a 'follow up on primary sources' question list."
---

---
id: prompt-014
slug: qa-pass-hallucinated-citations
title: "Quality-assurance pass to catch hallucinated citations"
summary: "A dedicated verification prompt that checks a drafted document claim-by-claim against its source materials, separate from the drafting task itself."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["quality-assurance", "citations", "hallucination-prevention"]
relatedContent: ["summarize-public-report-with-citations", "claude-code-research-agent-instructions"]
sources: []
category: quality_assurance
department: ["investment-team", "legal-compliance"]
lifecycleStage: due-diligence
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["DRAFT_DOCUMENT", "ORIGINAL_SOURCE_MATERIALS"]
promptText: |
  You are doing a quality-assurance pass on the draft document below, checking specifically for
  hallucinated or unsupported citations and figures. Do not rewrite the document or improve its
  prose — your only job in this pass is verification.

  Draft document to check:
  [DRAFT_DOCUMENT]

  Original source materials it should be based on:
  [ORIGINAL_SOURCE_MATERIALS]

  For each factual claim, statistic, or citation in the draft:
  1. State whether it is directly supported by the source materials provided (quote the supporting
     passage), partially supported (explain the gap), or not found in the sources at all.
  2. For any claim marked "not found," do not assume it is simply true from general knowledge —
     flag it as requiring the author to either cite its real source or remove it.
  3. Check that any named source (report title, organization, person) actually appears in the
     source materials rather than being a plausible-sounding but unverified attribution.
  4. Produce your output as a claim-by-claim table: Claim | Status (Supported/Partial/Not Found) |
     Evidence or Gap.
  5. End with a count: X of Y claims fully supported, flagged separately from the rest.
whyItWorks: >
  Separating the QA pass from the drafting task (a dedicated verification prompt rather than
  "double-check your own work") reduces the model's tendency to rubber-stamp its own prior output.
  The claim-by-claim table format makes it fast for a human reviewer to triage which specific claims
  need attention rather than re-reading the whole document.
exampleInput: "DRAFT_DOCUMENT=[draft screening memo], ORIGINAL_SOURCE_MATERIALS=[call notes and pitch deck it was based on]"
exampleOutput: "A table of 14 claims, 11 marked Supported, 2 Partial with the gap explained, and 1 Not Found flagged for removal or sourcing."
---

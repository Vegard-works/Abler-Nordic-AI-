---
id: rai-005
slug: verifying-ai-outputs
title: "Verifying AI-generated factual claims and financial calculations"
summary: "Draft guidance on the specific, practical steps for checking factual statements and numerical outputs from AI tools before they inform investment work."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["hallucination", "verification", "financial-accuracy", "draft-policy"]
relatedContent: ["reviewing-citations-and-recognizing-hallucinations", "ai-output-verification-checklist", "when-human-approval-is-required"]
sources: []
category: hallucination_verification
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This proposes a
> practical verification discipline, not a mandated procedure. It has not been formally reviewed by
> legal/compliance.

## Why verification is a separate skill from prompting

AI language models are fluent by design — they generate confident, well-formed sentences whether or
not the underlying claim is accurate. Fluency is not evidence of accuracy. In investment work, the
cost of an unverified error is rarely trivial: a wrong growth rate, a mis-stated covenant, or an
incorrectly compounded return can change a recommendation materially. Verification is therefore not
an optional extra step — it is part of the deliverable.

## Two different categories to verify differently

**Factual claims** (what a market, company, or regulation is or did) need source tracing: can you
find an independent, citable, dated source that actually states this? AI tools can summarize
sources accurately, paraphrase them with subtle but important distortion, or — particularly when
asked about a narrow or low-coverage topic — generate a plausible-sounding claim with no real source
behind it at all.

**Calculations** (IRRs, MOICs, valuation multiples, ratios, unit conversions, date-math) need
independent recomputation, not just source tracing. A language model can make arithmetic or
logical errors even while citing correct inputs, especially over multi-step calculations, and these
errors do not always "look wrong" in the output.

## Practical steps for factual claims

- Ask the tool directly to cite its source for each material claim, and then open that source
  yourself — do not treat a citation as verified until you have read it.
- Distinguish between a specific, checkable source (a named report, filing, or article you can
  open) and a vague appeal to general knowledge ("it is widely reported that...") — treat the
  latter as unverified until you find a specific source.
- For numbers that matter to a decision (market size, growth rate, headcount, funding raised),
  cross-check against at least one source independent of the one the AI first offered, where
  practical.
- Re-run ambiguous or high-stakes questions with a different phrasing or a different tool and see
  if the answer is stable; inconsistency is a signal to dig deeper, not a problem to be prompt-
  engineered away.

## Practical steps for calculations

- Recompute every number that feeds a decision in a spreadsheet or calculator you control, using
  the AI's stated inputs and formula, rather than only sanity-checking the final figure.
- Have the AI show its work (intermediate steps), not just the final answer, so an error can be
  located rather than only suspected.
- Watch especially for compounding period mismatches, rounding carried through multiple steps,
  currency or unit inconsistencies, and off-by-one errors in date ranges — these are common failure
  modes in model-generated financial arithmetic.
- Treat a complex multi-step calculation from an AI tool as a draft to be independently rebuilt, not
  a final answer to be spot-checked.

## When the stakes are higher, verify more, not differently

The verification process does not change fundamentally for high-stakes decisions — it simply needs
to be more thorough and more independently corroborated. See "When human approval is required" for
guidance on which categories of decision should never rest on AI output alone, however well
verified it appears.

## Use the standing checklist

The published "AI output verification checklist" template operationalizes this guidance into a
short, repeatable list suitable for use before any AI-assisted analysis is relied upon in
investment work.

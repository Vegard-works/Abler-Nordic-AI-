---
id: rai-003
slug: working-with-synthetic-data
title: "Working safely with synthetic data in AI tools"
summary: "Draft guidance on building and using fictional, representative examples so AI tools can be explored and tested without exposing real confidential information."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["confidentiality", "synthetic-data", "draft-policy"]
relatedContent: ["what-never-to-enter-into-unapproved-tools", "anonymization-is-not-enough", "data-classification-framework"]
sources: []
category: confidentiality
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This is a proposed
> practice, not a verified or mandated one. It has not been reviewed by legal/compliance. Use your
> own judgment and escalate uncertainty rather than treating any example here as pre-cleared.

## What synthetic data is — and is not

Synthetic data is information that is entirely fabricated to resemble a real scenario in structure
and statistical shape, without being derived from, or traceable back to, any real deal, company, or
person. It is useful for testing prompts, building training examples, demoing a workflow, or
exploring a new AI tool's capabilities before committing real confidential information to it.

Synthetic data is **not** the same as anonymized data. Anonymization starts from something real and
tries to strip identifying detail; synthetic data never starts from something real at all. As the
companion article on anonymization explains, removing names from real data is often not enough to
protect it — which is exactly why fully fictional synthetic examples are the safer default for
testing and exploration.

## Why it matters for an investment firm

Analysts frequently want to test how an AI tool handles a financial model, a due diligence
checklist, or a research brief before trusting it with a live deal. Doing that testing with real
deal data in an unapproved or unfamiliar tool creates exactly the kind of exposure this platform's
confidentiality guidance is designed to prevent. A well-built synthetic example lets you learn a
tool's behavior, strengths, and failure modes risk-free.

## Proposed principles for building synthetic examples

- **Invent the company and context fully.** Use a fictional name, fictional geography composite
  (e.g., "a mid-sized agribusiness in an unspecified frontier market" rather than a real named
  country with real sector specifics that map to an actual portfolio company), and invented
  financials that are plausible but not copied or lightly modified from a real target.
- **Avoid "thinly veiled" fictionalization.** Changing a real company's name while keeping its exact
  revenue figures, founding year, and sector niche does not make it synthetic — it may still be
  identifiable. Vary multiple dimensions, not just the name.
- **Make the synthetic nature obvious in your own files.** Label synthetic examples clearly (e.g.,
  in a filename or header) so they are never later mistaken for real deal material or accidentally
  escalated as if they were.
- **Keep scale realistic but round.** Use representative ranges (for example, "USD 2-4 million
  revenue") rather than oddly specific numbers that might coincidentally match a real situation.
- **Do not reverse-engineer realism from a real deal.** If you find yourself adjusting a synthetic
  example specifically so it "still works" for a real situation you have in mind, you have likely
  drifted back into using real deal logic — stop and reconsider.

## Where to find synthetic examples already on this platform

Several published workflows and prompts include a `syntheticExample` field specifically so analysts
have a ready-made, pre-vetted fictional scenario to practice with, rather than needing to invent one
from scratch each time. Prefer reusing these where they fit your task.

## When synthetic data is not a substitute

Synthetic data is for learning, testing, and demonstration — not for producing a deliverable someone
will rely on. Any real analysis, memo, or recommendation must ultimately be grounded in verified real
data, handled according to the data classification framework, not synthetic placeholders.

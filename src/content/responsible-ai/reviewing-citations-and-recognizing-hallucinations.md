---
id: rai-006
slug: reviewing-citations-and-recognizing-hallucinations
title: "Reviewing citations and recognizing hallucinations"
summary: "Draft guidance on how AI-generated citations fail in practice, and the specific warning signs that an AI output may contain a fabricated fact, source, or quote."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["hallucination", "citations", "draft-policy"]
relatedContent: ["verifying-ai-outputs", "ai-output-verification-checklist"]
sources: []
category: hallucination_verification
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This describes a
> general, well-known limitation of current AI language models and proposes practical responses. It
> has not been formally reviewed by legal/compliance.

## What a hallucination actually is

A hallucination is an AI output that states something false or unsupported with the same confident,
fluent tone as a true statement. It is not a glitch the model "knows" is wrong — the model has no
built-in signal distinguishing a well-formed guess from a well-formed fact. This is why
hallucinations are often most dangerous in exactly the cases that feel most trustworthy: a precise
figure, a specific citation, a direct quote.

## How citations fail in practice

- **Fabricated sources.** The AI invents a plausible-sounding report, article, or filing title,
  author, and date that does not exist at all.
- **Real source, wrong claim.** The cited document is real, but it does not actually say what the
  AI claims it says — often because the AI over-generalized from something adjacent in the source.
- **Real source, right general topic, wrong specific number.** A figure is attributed to a real
  report, but the actual number in that report differs, perhaps from a different year, region, or
  methodology than stated.
- **Correct at the time, since changed.** The cited fact was once accurate but the underlying
  situation (a regulation, a company's ownership, a market size) has since changed, and the AI's
  training data or search results did not reflect the update.
- **Real quote, altered wording.** A quotation is attributed to a real person or document but has
  been paraphrased or subtly altered in a way that changes its meaning.

## Warning signs worth treating as a prompt to check further

- A citation with no working link, or a link that leads somewhere other than the claimed source.
- Suspiciously precise figures (e.g., "exactly 3,482 microfinance institutions") in domains where
  such precision is implausible or not something you would expect to be publicly tracked.
- A claim that fits the narrative you were hoping for a little too neatly.
- Confident statements about recent events, given that any AI tool's knowledge has a cutoff and may
  not reflect what has happened since, even when it has browsed the web for part of an answer.
- Round, suspiciously clean statistics with no stated source or methodology.
- A source that exists but is from a low-credibility or unclear-provenance outlet, presented with
  the same confidence as a primary, authoritative source.

## A practical review process

1. List every factual claim and citation in the AI output that could affect a conclusion.
2. For each, open the cited source directly and confirm it exists, is accessible, and actually
   supports the specific claim made — not just the general topic.
3. Where no citation is given for a material claim, treat it as unverified and either find an
   independent source yourself or explicitly flag it as unverified in your own work product.
4. Note the publication or "as of" date of each source and consider whether the underlying fact
   could plausibly have changed since.
5. Where a claim cannot be verified and is material to the conclusion, do not include it, or include
   it with an explicit caveat that it is unverified.

## A healthy default posture

Treat every unverified AI-generated citation as a hypothesis to check, not a fact to cite. This is
not a sign the tools are unreliable in general — it reflects a known, well-documented limitation of
current AI systems, and verification is the appropriate professional response, not a reason to avoid
using these tools for first-draft research.

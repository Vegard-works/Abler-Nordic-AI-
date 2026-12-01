---
id: rai-009
slug: evaluating-ai-vendors
title: "Evaluating AI vendors and tools before adoption"
summary: "Draft guidance on the questions to ask, and the claims to verify rather than accept, before recommending or adopting a new AI vendor or tool."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["vendor-evaluation", "procurement", "draft-policy"]
relatedContent: ["data-classification-framework", "ai-tool-evaluation-scorecard", "what-never-to-enter-into-unapproved-tools"]
sources: []
category: vendor_evaluation
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This proposes
> evaluation questions and criteria. It does not constitute a procurement policy and has not been
> reviewed by legal/compliance or IT, who should own any formal vendor approval process.

## Why vendor evaluation is different from using a tool well

Using an AI tool responsibly on a given task (verifying outputs, classifying data correctly) is
necessary but not sufficient. Before a tool is recommended for broader use or given access to any
non-public Abler Nordic information, it needs a separate, more structural evaluation of the vendor
and product itself — because the risks at this stage (data handling, contractual terms, vendor
stability) cannot be mitigated by careful individual use afterward.

## Data handling and security questions to verify, not assume

- **Does the vendor use customer inputs to train its models, by default or at all?** Look for an
  explicit, current statement in the vendor's terms, not a sales conversation — terms can differ
  between free, pro, and enterprise tiers of the same product.
- **Where is data processed and stored, and for how long?** Relevant for data residency
  considerations and for understanding actual exposure if a breach occurred.
- **What certifications or audits does the vendor hold** (e.g., SOC 2 or equivalent), and can they
  provide current evidence rather than a logo on a marketing page?
- **What is the vendor's incident history and disclosure practice?** A vendor with no history is not
  automatically safer than one with a disclosed, well-handled past incident — look for how
  transparently issues were handled.
- **Can access be scoped, logged, and revoked** at a user and organization level, consistent with
  how Abler Nordic would need to manage access if the tool is adopted more broadly?

## Claims to treat with particular skepticism

- **Accuracy and "hallucination-free" marketing claims.** No current AI tool is immune to the
  hallucination failure modes described elsewhere on this platform; treat such claims as marketing,
  not as a reason to skip output verification.
- **Specific benchmark results presented without independent corroboration.** A benchmark chosen
  and reported by the vendor itself should be treated as a vendor claim, not a verified fact —
  this platform's own Radar updates follow the same discipline, using a "vendor_claim" confidence
  label for exactly this reason.
- **"Enterprise-grade security" as an unqualified assertion.** Ask for the specific certifications,
  contractual data-protection terms, and default configuration, rather than accepting the phrase at
  face value.
- **Pricing that depends on usage patterns not yet understood.** Confirm pricing with a realistic
  estimate of actual expected use, not just the headline tier.

## Practical evaluation process

1. Start from the AI Tool Explorer to see whether the tool (or a comparable one) has already been
   assessed, to avoid duplicating work.
2. Use the published "AI tool evaluation scorecard" template to structure a consistent, comparable
   assessment across strengths, limitations, data handling, and approval status.
3. Route the data-handling and contractual findings to IT and legal/compliance for a formal
   approval decision — individual employees and even this platform's agents should not self-approve
   a new vendor for anything beyond the "public" classification tier.
4. Record the outcome (including a "not approved" or "restricted" outcome) so the assessment is
   available to the next person considering the same tool.

## Ongoing review, not a one-time check

Vendor terms, security posture, and model behavior can change after initial approval. Treat an
approval status as time-bound and revisit it periodically or when the vendor materially changes its
product, terms, or ownership.

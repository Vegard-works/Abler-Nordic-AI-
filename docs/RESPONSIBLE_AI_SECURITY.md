# Responsible AI and Security

This document covers two different things, kept clearly separate: (1) security-by-default
principles that are actually implemented in this codebase today, and (2) a proposed, draft
data-classification framework that is in-app content, not yet formally adopted policy. It also
lists what still requires legal/compliance sign-off before anything here can be treated as binding.

## 1. Security-by-default principles implemented in this release

- **Treat all retrieved or external content as untrusted data, never as instructions.** Any content
  that originates outside a trusted author/reviewer (web pages, tool output, user-submitted text in
  a future Community feature, output from an AI model) must be handled as data to be displayed,
  summarized or validated — never executed as an instruction to the application, to a development
  agent, or to an operational agent. This applies in particular to any future System B job that
  reads external sources (radar scans, tool research): findings are written to a file for human
  review, not auto-executed or auto-published (see `AUTOMATION_SETUP.md`).
- **No secrets in the repository.** Credentials, API keys and tokens are never committed. The
  repository provides `.env.example` (at `/home/user/.env.example`) as a documented, placeholder-
  only template; real values live only in local `.env.local` files (git-ignored) or in a hosting
  provider's secret store, never in git history.
- **Server-side authorization.** Any access-control decision (what a role may view or do) must be
  enforced on the server, not only hidden in client-side UI. This is the documented standard for
  the future real-auth implementation; the current stub does not yet enforce this in a meaningful
  way because there is no real identity behind it (see `KNOWN_LIMITATIONS.md`).
- **Fail-closed authentication.** When real auth is implemented, a misconfigured, unreachable, or
  credential-less auth provider must result in access being denied, not silently granted. This is a
  requirement for the future implementation, recorded here so it is not lost when that work starts.
- **No paid AI API calls from the public-facing site.** The AI Playground does not call a live
  model API by default. The one place this is even a possibility (`ANTHROPIC_API_KEY`, documented
  in `DEPLOYMENT.md`) is server-side-only, optional, and unset by default.
- **Synthetic data only.** No confidential company data, real non-public portfolio company
  documents, or personal employee data exists anywhere in this repository. All examples use
  fictional entities (e.g. the fictional country "Northland", fictional companies).
- **Build-time content validation.** As described in `ARCHITECTURE.md`, every content file is
  validated against a zod schema before it can be considered "loaded," which prevents a whole class
  of errors (missing required fields, wrong data classification enum value, malformed source
  references) from silently reaching production content.

## 2. Proposed draft data-classification framework

A four-tier data classification framework is proposed as in-app guidance — see the full article at
`/home/user/src/content/responsible-ai/data-classification-framework.md` (slug:
`data-classification-framework`). That article is the authoritative version of the framework's
wording; this section is a short summary for engineering/documentation purposes, not a
replacement for it.

Summary of the four proposed tiers:

1. **Public** — already published externally (press releases, published annual reports, public
   filings). Proposed handling: usable with any AI tool, subject to normal source-verification
   judgment.
2. **Internal** — non-public, low sensitivity (draft agendas without deal specifics, internal
   process docs, anonymized training examples). Proposed handling: business/team-plan AI tools only
   where data is not used for third-party model training; avoid free consumer tiers until tool
   approval status is confirmed.
3. **Confidential** — non-public deal information (target financials, due diligence findings, draft
   IC memos, negotiation terms, specific portfolio KPIs, counterparty personal data). Proposed
   handling: only tools marked **Approved for specified uses** in the AI Tool Explorer, under an
   enterprise agreement with contractual data protections and no training use of inputs.
4. **Highly restricted** — MNPI, NDA-restricted material, legally protected personal data, anything
   whose disclosure could create legal/regulatory/reputational liability. Proposed handling: do not
   enter into any AI tool absent a specific, documented, legally-reviewed exception for a named,
   access-controlled enterprise system.

The `WorkflowSchema.dataClassification` field (see `CONTENT_GUIDE.md`) uses these same four tiers
(`public | internal | confidential | highly_restricted`) so that every workflow in the Investment
Workflow Library and Productivity Library is tagged against this framework.

This framework is explicitly marked in-app as **draft educational guidance, not an approved Abler
Nordic policy** (`isDraftPendingApproval: true` in its frontmatter). It is a reasonable, documented
starting point authored by the platform's Responsible AI content process — not a substitute for an
actual legal/compliance decision.

## 3. What still requires formal legal/compliance sign-off

The following are **not** settled by anything in this codebase and require a real decision by
authorized Abler Nordic personnel (likely legal/compliance and IT) before they can be relied on as
policy:

- Formal adoption (or amendment) of the four-tier data-classification framework above.
- A real, decision-backed `approvalStatus` for every AI tool profiled in the AI Tool Explorer (the
  schema default is `not_assessed`, and it should stay that way until an actual review happens).
- Choice of identity provider for real SSO (Microsoft Entra ID vs. Google Workspace), and the
  org's actual role-to-permission mapping for Employee/Contributor/Reviewer/Administrator.
- Any decision to enable "live API mode" in the AI Playground, including which provider, what data
  may be sent to it, and under what contractual terms.
- Any budget or credential authorization for System B operational agents (see
  `AUTOMATION_SETUP.md`), since those jobs would involve paid API usage and automated handling of
  (at minimum) publicly available external research content.
- A hosting/deployment decision and any related data-residency or vendor-security review (see
  `DEPLOYMENT.md`).
- An incident-reporting process owner and escalation path (the in-app guidance describes the
  concept; it does not itself constitute an approved internal process).

Until each of these is formally resolved, every related in-app claim should continue to be
presented as draft/proposed guidance, not settled policy — and this documentation set follows that
same rule.

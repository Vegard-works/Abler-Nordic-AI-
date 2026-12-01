# Deployment

Status: **nothing in this section beyond "local run" has been executed.** There is no public
deployment, no production credentials, and no spend has been authorized. This document describes
how to run the app locally today, and documents deployment options neutrally for a future decision
— it is not a record of something already live.

## 1. Local run instructions

Prerequisites: Node.js >= 18.18 (per `package.json`'s `engines` field).

```bash
npm install
npm run dev
```

This starts the Next.js dev server (default `http://localhost:3000`). Other useful scripts (see
`package.json`):

```bash
npm run build         # production build — also where content validation failures surface
npm run start          # run a production build locally
npm run lint            # eslint
npm run typecheck       # tsc --noEmit
npm run test             # vitest run
npm run test:watch      # vitest in watch mode
npm run index:search    # tsx scripts/build-search-index.ts — precompute the Fuse.js search index
```

## 2. Environment variables

Copy the template and fill in only what you actually need locally:

```bash
cp .env.example .env.local
```

`.env.example` lives at `/home/user/.env.example` and documents every variable with inline
comments. Summary:

| Variable | Status | Purpose |
|---|---|---|
| `NEXTAUTH_URL` | used in local dev | Base URL for auth callbacks / absolute URLs |
| `NEXTAUTH_SECRET` | future | Session encryption secret for real auth (unused by the current stub) |
| `AUTH_PROVIDER` | future | `entra` \| `google` \| `none` — selects the future real-auth provider; `none` keeps the MVP stub active |
| `AZURE_AD_*` / `GOOGLE_*` | future | IdP credentials, pending an organization decision on provider |
| `DATABASE_URL` | future phase, not used | Reserved for the documented future PostgreSQL upgrade; no code reads it today |
| `ANTHROPIC_API_KEY` | future, optional, disabled by default | Only relevant if/when AI Playground "live API mode" is explicitly authorized; must stay server-side only and must never be set in any environment without a prior budget/credential decision |
| `OPERATIONAL_AGENTS_*` | future, not configured | Reserved for System B once a scheduler, credentials and budget cap are authorized (see `AUTOMATION_SETUP.md`) |

`.env.local` is git-ignored; never commit real values. `.env.example` must only ever contain
placeholders and comments.

## 3. Deployment option trade-offs (documented, not decided)

No option below has been chosen. Each is listed neutrally so a decision can be made deliberately,
with the right approvals, rather than by default.

### Option A — Vercel
- Pros: lowest setup effort for a Next.js app, built-in preview deployments per PR (pairs well with
  the git-review-as-approval content pipeline), minimal ops burden.
- Cons: data/hosting resides outside the organization's existing cloud footprint; would need its
  own security/vendor review, SSO integration path, and cost approval for anything beyond a small
  pilot.
- Needs before use: an organization decision to use a third-party PaaS for internal tooling, a
  Vercel account/org setup, environment variables configured in Vercel's dashboard (never
  committed), and a decision on custom domain/SSO fronting if required.
- **Repo is deploy-ready for this option**: `vercel.json` and `.vercelignore` are already in the
  repo (framework auto-detected as Next.js; build tracing was manually verified to correctly bundle
  every `src/content/**/*.md` file into the serverless functions that read them at request time —
  `/api/search`, `/academy`, `/workflows`, `/prompts`). No further repo changes are needed to deploy.

#### Concrete steps for a small pilot on Vercel

1. Push this repo to GitHub (if not already) under whichever account/org will own the deployment.
2. In Vercel, "Add New Project" → import the GitHub repo. Framework, build command and install
   command are auto-detected (and pinned in `vercel.json`) — no configuration needed.
3. No environment variables are required for this MVP to run (see `.env.example` — everything
   listed there is for a *future* phase). Leave Vercel's environment variables empty for now.
4. Deploy. Vercel gives you a `*.vercel.app` URL within a couple of minutes.
5. **Access control for the pilot**: this release has no application-level login (see
   `KNOWN_LIMITATIONS.md`). Before sharing the link with anyone, turn on Vercel's own
   **Deployment Protection** (Project Settings → Deployment Protection → "Vercel Authentication" or
   "Password Protection", depending on your Vercel plan) — this puts a login/password in front of
   the whole site at the platform level, with no code changes required. Do not share the raw
   `*.vercel.app` URL publicly without this on.
6. Every subsequent push to the connected branch redeploys automatically; every other branch/PR
   gets its own preview URL, which is a convenient way to review a content change before it reaches
   the pilot group.

### Option B — The organization's existing cloud infrastructure (Azure / AWS / GCP)
- Pros: consistent with existing IT/security posture, easier to integrate with an
  organization-approved identity provider (especially if already Entra ID), likely easier
  procurement/compliance story.
- Cons: more setup effort (container build, hosting service config, CI/CD pipeline) than a
  PaaS like Vercel; requires whoever owns that infrastructure to provision it.
- Needs before use: IT involvement to provision a hosting target (e.g. a container app service, a
  static-hosting + serverless functions combination, or a VM), CI/CD pipeline setup, and the same
  environment variable / secret management considerations as any other option.

### Option C — Internal/private hosting
- Pros: maximum control over data residency and network exposure; can be fully internal-network-
  only if desired, which may suit a "no public deployment" requirement especially well while real
  SSO and classification sign-off are pending.
- Cons: requires internal infrastructure/ops ownership, patching and uptime responsibility that a
  managed platform would otherwise absorb.
- Needs before use: a designated internal host, a decision on network exposure (internal-only vs.
  internet-facing with VPN/SSO in front), and the same secret-management discipline.

### Common prerequisites across all options
- A decision on real authentication (provider, role mapping) — see `RESPONSIBLE_AI_SECURITY.md`.
- Confirmation that no confidential data has entered the repository (it hasn't, as of this
  release — see `RESPONSIBLE_AI_SECURITY.md` and `KNOWN_LIMITATIONS.md`).
- A named owner for the deployment (who holds credentials, who gets paged, who approves changes).
- An explicit go/no-go on whether "live API mode" stays disabled at launch (recommended: yes, until
  a budget and credential authorization exists — see `OPERATING_COST_MODEL.md`).

## 4. Credentials/approvals required before any public deployment

- Approval of a hosting option (Section 3) by whoever owns infrastructure decisions.
- A real-auth decision and configuration (identity provider choice, NextAuth secret, role mapping)
  — until this exists, a public deployment should not be made, since the current access model is a
  stub.
- Sign-off that the data-classification framework and tool approval statuses are in an acceptable
  state for the intended audience (see `RESPONSIBLE_AI_SECURITY.md`).
- If "live API mode" is to be enabled: an approved budget, an API credential, and confirmation the
  credential is wired server-side-only (see `.env.example` and `OPERATING_COST_MODEL.md`).
- Standard IT/security review appropriate to however Abler Nordic normally reviews new internal
  tools before they go live, even for an internal-only audience.

## 5. Rollback approach

Because content is file-based and git-tracked, and the application itself has no database to
migrate, rollback is simple: **`git revert`** the offending commit(s) (or redeploy a prior known-
good commit/tag), then rebuild/redeploy. There is no data migration to reverse, since there is no
database in this release. If a deployment platform's own prior-deployment rollback feature is
available (e.g. Vercel's instant rollback to a previous deployment), that is an equally valid and
often faster option, but the git-level rollback is what works regardless of which hosting option is
chosen.

# Abler AI Hub

Internal AI-enablement platform for Abler Nordic. Practical AI workflows, learning content,
prompts and tools for an impact-oriented investment manager working in private equity, private
credit and financial inclusion across emerging markets.

> Everything in this repository uses synthetic or clearly fictional example data. No confidential
> Abler Nordic information is stored here.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What this is

See `CLAUDE.md` for the orientation a contributor (human or AI) needs before making changes, and
`docs/` for the full documentation set:

- `docs/PRD.md` — product requirements
- `docs/ARCHITECTURE.md` — stack and repo layout
- `docs/CONTENT_GUIDE.md` — how to author each content type
- `docs/RESPONSIBLE_AI_SECURITY.md` — security principles and the draft data classification framework
- `docs/DEPLOYMENT.md` — environment variables, deployment options, required approvals
- `docs/ADMIN_GUIDE.md`, `docs/ONBOARDING_GUIDE.md`, `docs/TESTING_GUIDE.md`
- `docs/AUTOMATION_SETUP.md`, `docs/OPERATING_COST_MODEL.md` — the (not-yet-running) operational agent system
- `docs/ROADMAP.md`, `docs/CHANGELOG.md`, `docs/KNOWN_LIMITATIONS.md`
- `docs/LAUNCH_PACKAGE.md` — internal launch materials (demo script, draft announcement, workshop outline)

## Commands

```bash
npm run dev         # local dev server
npm run build       # production build
npm run start       # run the production build
npm run test        # unit tests (schema validation, finance calculations, search)
npm run typecheck   # TypeScript check
```

## Project structure

```
src/app/            Next.js routes
src/components/      Shared UI, content renderers, the IRR/MOIC calculator, playground demos
src/content/         Content schemas (schemas.ts), loader (loader.ts), and every content file
src/lib/             Finance math, search
.claude/agents/      16 development-time Claude Code subagent definitions
docs/                Full documentation set
tests/               Vitest unit tests
```

## Status

MVP baseline: 10 AI Academy lessons, 4 learning paths, 20 workflows (15 investment + 5
productivity), 25 prompts, 6 tool profiles, 2 tool comparisons, 5 AI Radar updates, 10 Responsible
AI articles, 11 toolkit templates, 10 opportunity backlog items, and 1 working interactive
analytical application (IRR/MOIC calculator) plus 2 AI Playground demos. No real authentication,
no live AI API calls, no deployment yet — see `docs/KNOWN_LIMITATIONS.md`.

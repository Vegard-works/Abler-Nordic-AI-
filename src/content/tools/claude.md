---
id: tool-001
slug: claude
title: "Claude (Anthropic)"
summary: "General-purpose AI assistant well suited to document analysis, structured drafting, research synthesis and coding, with a large context window and strong instruction-following."
status: published
authoringAgent: agent-03-tool-evaluation
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-04"
lastUpdated: "2026-11-04"
lastVerified: "2026-11-04"
version: "1.0"
tags: ["general-assistant", "document-analysis", "coding"]
relatedContent: ["chatgpt", "notebooklm"]
sources:
  - label: "Claude Docs — models overview"
    url: "https://docs.claude.com/en/docs/about-claude/models/overview"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-04"
provider: "Anthropic"
website: "https://claude.ai"
bestUseCases:
  - "Analyzing long documents (annual reports, data room files, contracts) pasted or uploaded directly"
  - "Structured drafting: memos, summaries, comparison tables"
  - "Code-assisted analysis and lightweight application building (via Claude Code)"
relevantFunctions: ["investment-team", "portfolio-management", "impact-esg", "finance", "legal-compliance"]
pricing:
  summary: "Free tier with usage limits; paid individual plans; team/enterprise plans with admin controls. Exact tiers and limits change periodically — verify current pricing on the official site before budgeting."
  verifiedDate: "2026-11-04"
integrations: ["API access", "Google Workspace (where enabled)", "Model Context Protocol (MCP) connectors", "Claude Code (CLI/IDE)"]
strengths:
  - "Strong adherence to detailed instructions and output-format constraints"
  - "Large context window suitable for pasting full annual reports or data room excerpts"
  - "Claude Code extends the same model into a scriptable coding/automation agent"
limitations:
  - "No inherent access to Abler Nordic's internal systems unless an approved connector is configured"
  - "Like all LLMs, can produce confident but incorrect output on unverified factual recall — outputs require verification per the Responsible AI Center"
  - "Team/enterprise admin controls and data-handling terms should be reviewed by IT/legal before any confidential use"
learningDifficulty: beginner
dataHandling: >
  Data handling terms (training use, retention) differ between consumer and business/enterprise
  tiers and change over time — verify current terms directly from Anthropic's privacy and
  commercial terms pages before entering anything beyond public information.
enterpriseSecurity: >
  Enterprise/Team plans offer admin controls and different data-retention commitments than the
  free consumer product. Internal approval status below reflects that no Abler Nordic review has
  yet confirmed which tier, if any, is approved for internal use.
approvalStatus: not_assessed
alternatives: ["chatgpt", "gemini"]
practicalExamples:
  - "Pasting a public annual report and generating a structured risk-factor summary (see AI Academy lesson: What AI actually is)"
  - "Using Claude Code to build the IRR/MOIC calculator featured in this platform's Application Lab"
testedBy: hands_on_tested
---

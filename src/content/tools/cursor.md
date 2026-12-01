---
id: tool-006
slug: cursor
title: "Cursor (Anysphere)"
summary: "AI-native code editor (a fork of VS Code) built around in-editor AI code generation, multi-file editing and codebase-aware chat, aimed at developers building and maintaining software."
status: published
authoringAgent: agent-03-tool-evaluation
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["coding", "developer-tools", "ide"]
relatedContent: ["claude"]
sources:
  - label: "Cursor homepage"
    url: "https://cursor.com"
    publisher: "Anysphere"
    sourceDate: "2026"
    lastVerified: "2026-11-08"
provider: "Anysphere"
website: "https://cursor.com"
bestUseCases:
  - "Building and maintaining internal tools, scripts and small applications (e.g., Application Lab-style internal tools)"
  - "Multi-file refactoring and codebase-aware Q&A for an existing repository"
  - "Accelerating prototyping of data pipelines or automation scripts"
relevantFunctions: ["operations-it", "investment-team"]
pricing:
  summary: "Free tier with limited AI usage; paid individual and business/enterprise plans with higher usage limits and admin controls. Exact pricing, included models and usage limits change frequently — verify current pricing before budgeting."
  verifiedDate: "2026-11-08"
integrations: ["Git/GitHub", "Model selection across multiple underlying AI providers (varies by plan/configuration)", "VS Code extension compatibility (as a VS Code fork)"]
strengths:
  - "Codebase-aware chat and multi-file edit features go beyond a plain chat-window coding assistant for active development work"
  - "Familiar VS Code-based interface lowers the learning curve for anyone already using VS Code"
  - "Fast iteration loop for prototyping scripts, small tools and internal dashboards"
limitations:
  - "This is a coding tool, not a general business-document assistant — not the right tool for memo drafting, investor communications, or non-technical analysis"
  - "Like other AI coding tools, generated code requires human review before use in anything production-facing or touching real data, especially anything handling confidential deal or portfolio information"
  - "Business/enterprise data-handling and code-retention terms should be confirmed from current documentation before use on proprietary or confidential codebases"
learningDifficulty: intermediate
dataHandling: >
  Code and prompt handling (e.g., whether code is used for model training, what is retained) varies
  by plan and has changed over time as the product has evolved. Verify current terms directly from
  Anysphere's documentation before using it on any proprietary or confidential codebase.
enterpriseSecurity: >
  Business/enterprise tiers are marketed with admin controls and different data-retention terms
  than the free individual tier; no Abler Nordic review has yet confirmed approval for internal use
  on any proprietary code or scripts touching confidential data.
approvalStatus: not_assessed
alternatives: ["claude"]
practicalExamples:
  - "Prototyping the structure for an internal KPI dashboard script before productionizing it"
  - "Refactoring an existing internal automation script across multiple files with codebase-aware chat"
testedBy: untested_recommendation
---

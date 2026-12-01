---
id: tool-005
slug: microsoft-copilot
title: "Microsoft Copilot"
summary: "Microsoft's AI assistant integrated across Microsoft 365 (Word, Excel, Outlook, Teams) and available as a standalone chat product, positioned to work directly inside existing office documents and workflows."
status: published
authoringAgent: agent-03-tool-evaluation
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
lastVerified: "2026-11-07"
version: "1.0"
tags: ["microsoft-365", "productivity", "office-integration"]
relatedContent: ["chatgpt", "claude"]
sources:
  - label: "Microsoft 365 Copilot overview"
    url: "https://www.microsoft.com/en-us/microsoft-365/copilot"
    publisher: "Microsoft"
    sourceDate: "2026"
    lastVerified: "2026-11-07"
provider: "Microsoft"
website: "https://copilot.microsoft.com"
bestUseCases:
  - "Drafting and editing directly inside Word/Outlook using existing organizational documents and email context (where enabled)"
  - "Summarizing Teams meetings and generating follow-up notes (where enabled)"
  - "Formula help and data exploration inside Excel"
relevantFunctions: ["senior-management", "finance", "operations-it", "hr-admin", "all-functions"]
pricing:
  summary: "A free, web-based chat experience exists; the Microsoft 365 Copilot add-on for integrated in-app use (Word, Excel, Outlook, Teams) is a separate paid license layered on top of a Microsoft 365 subscription. Exact pricing, licensing model and included features change periodically — verify current terms before budgeting."
  verifiedDate: "2026-11-07"
integrations: ["Microsoft 365 apps (Word, Excel, PowerPoint, Outlook, Teams)", "SharePoint/OneDrive content grounding (where licensed and enabled)", "Microsoft Graph"]
strengths:
  - "Deep integration into the Microsoft 365 apps many staff already use daily, reducing context-switching"
  - "Can ground responses in an organization's own SharePoint/Outlook/Teams content where the enterprise license and permissions are configured for it"
  - "Useful as a lighter-weight assistant for formula help, email drafting and meeting summarization within familiar tools"
limitations:
  - "Full in-app grounding and premium features generally require the separate paid Microsoft 365 Copilot license, distinct from a basic Microsoft 365 subscription"
  - "Quality and behavior of in-app features vary by app and have changed significantly across product updates — verify current behavior rather than relying on older documentation"
  - "Like all LLMs, can produce confident but incorrect output; organizational-content grounding also means output quality depends heavily on the quality and permissions hygiene of the underlying SharePoint/Outlook content"
learningDifficulty: beginner
dataHandling: >
  Data handling for the enterprise-licensed, Microsoft 365-integrated product is governed by
  Microsoft's commercial data protection commitments, which differ from the free consumer chat
  product. Verify current terms and which license, if any, Abler Nordic has deployed before
  grounding any query in internal content.
enterpriseSecurity: >
  Enterprise licensing is positioned around existing Microsoft 365 compliance and permissions
  boundaries (i.e., Copilot should only surface content the user already has access to), but this
  depends entirely on correct configuration and has not yet been reviewed or approved internally.
approvalStatus: not_assessed
alternatives: ["chatgpt", "claude"]
practicalExamples:
  - "Asking Copilot in Excel for help structuring a formula for a debt schedule"
  - "Drafting a first pass of a Teams meeting summary (to be reviewed before circulation)"
testedBy: untested_recommendation
---

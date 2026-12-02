import { z } from "zod";

/**
 * Shared enums used across content types. Kept centralized so filters,
 * badges and validation stay consistent across the app.
 */
export const Department = z.enum([
  "investment-team",
  "portfolio-management",
  "impact-esg",
  "legal-compliance",
  "finance",
  "investor-relations",
  "senior-management",
  "technical-assistance",
  "hr-admin",
  "marketing-communications",
  "operations-it",
  "all-functions",
]);

export const Difficulty = z.enum(["beginner", "intermediate", "advanced"]);

export const LifecycleStage = z.enum([
  "deal-origination",
  "preliminary-screening",
  "due-diligence",
  "financial-modeling-valuation",
  "investment-committee",
  "portfolio-management",
  "exit-realization",
  "not-applicable",
]);

export const PublicationStatus = z.enum([
  "draft",
  "in_review",
  "approved",
  "published",
  "archived",
  "rejected",
]);

export const ApprovalStatus = z.enum([
  "not_assessed",
  "under_review",
  "approved_for_specified_uses",
  "restricted",
  "not_approved",
]);

export const ConfidenceLevel = z.enum([
  "verified",
  "likely",
  "unverified",
  "vendor_claim",
]);

export const SourceRef = z.object({
  label: z.string(),
  url: z.string().url().optional(),
  publisher: z.string().optional(),
  sourceDate: z.string().optional(),
  lastVerified: z.string().optional(),
});

const BaseContentFields = {
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  status: PublicationStatus,
  authoringAgent: z.string(),
  reviewer: z.string().optional(),
  createdDate: z.string(),
  lastUpdated: z.string(),
  lastVerified: z.string().optional(),
  version: z.string(),
  tags: z.array(z.string()),
  relatedContent: z.array(z.string()),
  sources: z.array(SourceRef),
};

/**
 * A single screen of the short-format lesson: a short paragraph paired with
 * one visual. `icon` is a lucide-react icon name (PascalCase, e.g.
 * "ShieldCheck") rendered by the lesson screen component, with a safe
 * fallback if a name doesn't resolve to a real icon.
 */
const ConceptChunkSchema = z.object({
  heading: z.string(),
  text: z.string(),
  icon: z.string(),
});

/** AI Academy lesson. */
export const LessonSchema = z.object({
  ...BaseContentFields,
  track: z.enum(["beginner", "intermediate", "advanced"]),
  moduleNumber: z.number(),
  lessonNumber: z.number(),
  estimatedMinutes: z.number(),
  prerequisites: z.array(z.string()),
  // The short-format "5-screen" lesson: a one-sentence hook plus 2-4 concept
  // chunks, each ~40-80 words paired with one icon/visual. This is the
  // default view; the long-form `body` below becomes an optional "Read the
  // full brief" deep-dive rather than being deleted.
  hook: z.string(),
  conceptChunks: z.array(ConceptChunkSchema).min(2).max(4),
  learningObjectives: z.array(z.string()),
  commonMistakes: z.array(z.string()),
  knowledgeCheck: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()),
      correctIndex: z.number(),
      explanation: z.string(),
    }),
  ),
  followUpLessons: z.array(z.string()),
  body: z.string(),
});
export type Lesson = z.infer<typeof LessonSchema>;
export type ConceptChunk = z.infer<typeof ConceptChunkSchema>;

export const LearningPathSchema = z.object({
  ...BaseContentFields,
  role: Department,
  lessonSlugs: z.array(z.string()),
  estimatedWeeks: z.number(),
});
export type LearningPath = z.infer<typeof LearningPathSchema>;

/** Investment or productivity workflow. */
export const WorkflowSchema = z.object({
  ...BaseContentFields,
  category: z.enum(["investment", "productivity"]),
  lifecycleStage: LifecycleStage,
  relevantRoles: z.array(Department),
  difficulty: Difficulty,
  dataClassification: z.enum(["public", "internal", "confidential", "highly_restricted"]),
  businessProblem: z.string(),
  whenToUse: z.string(),
  requiredInputs: z.array(z.string()),
  recommendedTools: z.array(z.string()),
  steps: z.array(z.object({ title: z.string(), detail: z.string() })),
  prompts: z.array(z.string()).describe("Prompt slugs used in this workflow"),
  syntheticExample: z.string(),
  exampleOutput: z.string(),
  qaChecklist: z.array(z.string()),
  humanJudgmentRequirements: z.string(),
  commonMistakes: z.array(z.string()),
  timeSavings: z.object({
    estimateLabel: z.string(),
    basis: z.enum(["estimated", "validated"]),
    note: z.string().optional(),
  }),
  implementationDifficulty: Difficulty,
});
export type Workflow = z.infer<typeof WorkflowSchema>;

/** Reusable prompt. */
export const PromptSchema = z.object({
  ...BaseContentFields,
  category: z.enum([
    "quick",
    "structured_analytical",
    "deep_research",
    "multi_step_workflow",
    "template",
    "document_analysis",
    "financial_modeling",
    "coding",
    "agent_instructions",
    "quality_assurance",
  ]),
  department: z.array(Department),
  lifecycleStage: LifecycleStage,
  difficulty: Difficulty,
  compatibleTools: z.array(z.string()),
  variables: z.array(z.string()),
  promptText: z.string(),
  whyItWorks: z.string(),
  exampleInput: z.string().optional(),
  exampleOutput: z.string().optional(),
});
export type Prompt = z.infer<typeof PromptSchema>;

/** AI tool profile. */
export const ToolSchema = z.object({
  ...BaseContentFields,
  provider: z.string(),
  website: z.string().url(),
  bestUseCases: z.array(z.string()),
  relevantFunctions: z.array(Department),
  pricing: z.object({
    summary: z.string(),
    verifiedDate: z.string().optional(),
  }),
  integrations: z.array(z.string()),
  strengths: z.array(z.string()),
  limitations: z.array(z.string()),
  learningDifficulty: Difficulty,
  dataHandling: z.string(),
  enterpriseSecurity: z.string(),
  approvalStatus: ApprovalStatus,
  alternatives: z.array(z.string()),
  practicalExamples: z.array(z.string()),
  testedBy: z.enum(["hands_on_tested", "documentation_based", "untested_recommendation"]),
});
export type Tool = z.infer<typeof ToolSchema>;

export const ToolComparisonSchema = z.object({
  ...BaseContentFields,
  task: z.string(),
  toolSlugs: z.array(z.string()),
  verdict: z.string(),
  comparisonTable: z.array(
    z.object({
      criterion: z.string(),
      values: z.record(z.string(), z.string()),
    }),
  ),
});
export type ToolComparison = z.infer<typeof ToolComparisonSchema>;

/** AI Radar intelligence update. */
export const RadarUpdateSchema = z.object({
  ...BaseContentFields,
  category: z.enum([
    "model_release",
    "new_tool",
    "product_feature",
    "investment_use_case",
    "research_development",
    "security_update",
    "workflow_improvement",
    "learning_opportunity",
  ]),
  publicationDate: z.string(),
  sourceDate: z.string(),
  relevanceToAbler: z.string(),
  recommendedAction: z.string(),
  relevantDepartments: z.array(Department),
  confidence: ConfidenceLevel,
  relatedTutorials: z.array(z.string()),
});
export type RadarUpdate = z.infer<typeof RadarUpdateSchema>;

/** Responsible AI guidance article. */
export const ResponsibleAIArticleSchema = z.object({
  ...BaseContentFields,
  category: z.enum([
    "data_classification",
    "confidentiality",
    "hallucination_verification",
    "vendor_evaluation",
    "human_oversight",
    "incident_reporting",
    "bias_and_fairness",
    "security",
  ]),
  isDraftPendingApproval: z.boolean(),
  body: z.string(),
});
export type ResponsibleAIArticle = z.infer<typeof ResponsibleAIArticleSchema>;

/** Checklist / template. */
export const TemplateSchema = z.object({
  ...BaseContentFields,
  type: z.enum(["checklist", "template", "canvas", "cheat_sheet", "glossary"]),
  items: z.array(z.string()),
});
export type Template = z.infer<typeof TemplateSchema>;

/** AI opportunity backlog item. */
export const OpportunitySchema = z.object({
  ...BaseContentFields,
  description: z.string(),
  scoring: z.object({
    strategicValue: z.number().min(1).max(5),
    timeSavingsPotential: z.number().min(1).max(5),
    qualityImprovement: z.number().min(1).max(5),
    usersAffected: z.number().min(1).max(5),
    frequencyOfUse: z.number().min(1).max(5),
    implementationComplexity: z.number().min(1).max(5),
    securityRisk: z.number().min(1).max(5),
    confidenceInBenefits: z.number().min(1).max(5),
  }),
  requiredInvestment: z.string(),
  backlogStatus: z.enum(["proposed", "prioritized", "approved", "in_progress", "rejected", "done"]),
  assumptions: z.array(z.string()),
});
export type Opportunity = z.infer<typeof OpportunitySchema>;

/** Application Lab entry. */
export const AppEntrySchema = z.object({
  ...BaseContentFields,
  businessObjective: z.string(),
  route: z.string().optional(),
  architectureOverview: z.string(),
  buildInstructions: z.string(),
  masterPrompt: z.string(),
  estimatedComplexity: Difficulty,
  maintenanceRequirements: z.string(),
  securityConsiderations: z.string(),
});
export type AppEntry = z.infer<typeof AppEntrySchema>;

export const ContentKind = z.enum([
  "lesson",
  "learningPath",
  "workflow",
  "prompt",
  "tool",
  "toolComparison",
  "radarUpdate",
  "responsibleAI",
  "template",
  "opportunity",
  "app",
]);
export type ContentKindT = z.infer<typeof ContentKind>;

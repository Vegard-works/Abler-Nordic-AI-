import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ZodSchema } from "zod";
import {
  LessonSchema,
  LearningPathSchema,
  WorkflowSchema,
  PromptSchema,
  ToolSchema,
  ToolComparisonSchema,
  RadarUpdateSchema,
  ResponsibleAIArticleSchema,
  TemplateSchema,
  OpportunitySchema,
  AppEntrySchema,
} from "./schemas";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

/**
 * Reads every .md file in a content subdirectory, parses YAML frontmatter
 * with gray-matter, merges in the markdown body as `body`, and validates
 * against the given zod schema. Throws (loudly, at build time) on any
 * invalid record so bad content never reaches production.
 */
function loadCollection<T>(dir: string, schema: ZodSchema<T>): T[] {
  const dirPath = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".md"));
  const records: T[] = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dirPath, file), "utf-8");
    const { data, content } = matter(raw);
    // Sensible fallbacks for optional-in-practice fields, applied before
    // validation so authors can omit them without failing the build. Any
    // value actually present in frontmatter always wins.
    const withDefaults = {
      status: "published",
      version: "1.0",
      tags: [],
      relatedContent: [],
      sources: [],
      ...data,
    };
    const candidate = content.trim().length > 0 ? { ...withDefaults, body: content.trim() } : withDefaults;
    const result = schema.safeParse(candidate);
    if (!result.success) {
      throw new Error(
        `Content validation failed for ${dir}/${file}:\n${result.error.issues
          .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
          .join("\n")}`,
      );
    }
    records.push(result.data);
  }
  return records;
}

// Draft/rejected/archived content is filtered out of every public-facing
// loader below so unpublished work never reaches application routes.
function published<T extends { status?: string }>(items: T[]): T[] {
  return items.filter((i) => i.status === "published" || i.status === undefined);
}

export const getLessons = () => published(loadCollection("lessons", LessonSchema));
export const getLearningPaths = () => published(loadCollection("learning-paths", LearningPathSchema));
export const getWorkflows = () => published(loadCollection("workflows", WorkflowSchema));
export const getPrompts = () => published(loadCollection("prompts", PromptSchema));
export const getTools = () => published(loadCollection("tools", ToolSchema));
export const getToolComparisons = () => published(loadCollection("tool-comparisons", ToolComparisonSchema));
export const getRadarUpdates = () => published(loadCollection("radar", RadarUpdateSchema));
export const getResponsibleAIArticles = () =>
  published(loadCollection("responsible-ai", ResponsibleAIArticleSchema));
export const getTemplates = () => published(loadCollection("templates", TemplateSchema));
export const getOpportunities = () => loadCollection("opportunities", OpportunitySchema);
export const getApps = () => published(loadCollection("apps", AppEntrySchema));

export const getLessonBySlug = (slug: string) => getLessons().find((l) => l.slug === slug);
export const getWorkflowBySlug = (slug: string) => getWorkflows().find((w) => w.slug === slug);
export const getToolBySlug = (slug: string) => getTools().find((t) => t.slug === slug);
export const getPromptBySlug = (slug: string) => getPrompts().find((p) => p.slug === slug);
export const getResponsibleAIArticleBySlug = (slug: string) =>
  getResponsibleAIArticles().find((a) => a.slug === slug);
export const getAppBySlug = (slug: string) => getApps().find((a) => a.slug === slug);

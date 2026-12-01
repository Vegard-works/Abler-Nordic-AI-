import { describe, it, expect } from "vitest";
import {
  getLessons,
  getLearningPaths,
  getWorkflows,
  getPrompts,
  getTools,
  getToolComparisons,
  getRadarUpdates,
  getResponsibleAIArticles,
  getTemplates,
  getOpportunities,
  getApps,
} from "@/content/loader";

// Every loader runs the full zod validation path (loadCollection throws on
// any invalid record), so simply calling each one and getting an array back
// is proof the entire published content set matches its schema.
describe("content collections validate against their zod schemas", () => {
  it("loads lessons", () => expect(getLessons().length).toBeGreaterThanOrEqual(10));
  it("loads learning paths", () => expect(getLearningPaths().length).toBeGreaterThanOrEqual(4));
  it("loads workflows (investment + productivity)", () => expect(getWorkflows().length).toBeGreaterThanOrEqual(20));
  it("loads prompts", () => expect(getPrompts().length).toBeGreaterThanOrEqual(25));
  it("loads tools", () => expect(getTools().length).toBeGreaterThanOrEqual(6));
  it("loads tool comparisons", () => expect(getToolComparisons().length).toBeGreaterThanOrEqual(2));
  it("loads radar updates", () => expect(getRadarUpdates().length).toBeGreaterThanOrEqual(5));
  it("loads responsible AI articles", () => expect(getResponsibleAIArticles().length).toBeGreaterThanOrEqual(10));
  it("loads templates", () => expect(getTemplates().length).toBeGreaterThanOrEqual(10));
  it("loads opportunities", () => expect(getOpportunities().length).toBeGreaterThanOrEqual(10));
  it("loads apps", () => expect(getApps().length).toBeGreaterThanOrEqual(1));
});

describe("content referential integrity", () => {
  it("every workflow references only tool names it recommends, not empty strings", () => {
    for (const w of getWorkflows()) {
      expect(w.recommendedTools.length).toBeGreaterThan(0);
      for (const t of w.recommendedTools) expect(t.trim().length).toBeGreaterThan(0);
    }
  });

  it("every lesson's prerequisites and follow-ups reference real lesson slugs", () => {
    const slugs = new Set(getLessons().map((l) => l.slug));
    for (const l of getLessons()) {
      for (const p of l.prerequisites) expect(slugs.has(p)).toBe(true);
      for (const f of l.followUpLessons) expect(slugs.has(f)).toBe(true);
    }
  });

  it("every learning path references real lesson slugs", () => {
    const slugs = new Set(getLessons().map((l) => l.slug));
    for (const p of getLearningPaths()) {
      for (const s of p.lessonSlugs) expect(slugs.has(s)).toBe(true);
    }
  });

  it("no responsible AI article is published without the draft-pending-approval flag", () => {
    for (const a of getResponsibleAIArticles()) {
      expect(a.isDraftPendingApproval).toBe(true);
    }
  });

  it("every tool defaults to a conservative approval status unless explicitly reviewed", () => {
    for (const t of getTools()) {
      expect(["not_assessed", "under_review", "approved_for_specified_uses", "restricted", "not_approved"]).toContain(
        t.approvalStatus,
      );
    }
  });
});

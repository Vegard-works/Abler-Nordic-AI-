import Fuse from "fuse.js";
import {
  getLessons,
  getWorkflows,
  getPrompts,
  getTools,
  getRadarUpdates,
  getResponsibleAIArticles,
  getApps,
  getTemplates,
} from "@/content/loader";

export type SearchResult = {
  kind: string;
  slug: string;
  title: string;
  summary: string;
  href: string;
  tags: string[];
};

/** Builds a flat, searchable index across every public content collection. */
export function buildSearchIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  for (const l of getLessons()) {
    items.push({ kind: "Lesson", slug: l.slug, title: l.title, summary: l.summary, href: `/academy/${l.slug}`, tags: l.tags });
  }
  for (const w of getWorkflows()) {
    const base = w.category === "investment" ? "/workflows" : "/productivity";
    items.push({ kind: "Workflow", slug: w.slug, title: w.title, summary: w.summary, href: `${base}/${w.slug}`, tags: w.tags });
  }
  for (const p of getPrompts()) {
    items.push({ kind: "Prompt", slug: p.slug, title: p.title, summary: p.summary, href: `/prompts#${p.slug}`, tags: p.tags });
  }
  for (const t of getTools()) {
    items.push({ kind: "Tool", slug: t.slug, title: t.title, summary: t.summary, href: `/tools/${t.slug}`, tags: t.tags });
  }
  for (const r of getRadarUpdates()) {
    items.push({ kind: "AI Radar", slug: r.slug, title: r.title, summary: r.summary, href: `/radar#${r.slug}`, tags: r.tags });
  }
  for (const a of getResponsibleAIArticles()) {
    items.push({ kind: "Responsible AI", slug: a.slug, title: a.title, summary: a.summary, href: `/responsible-ai#${a.slug}`, tags: a.tags });
  }
  for (const a of getApps()) {
    items.push({ kind: "Application", slug: a.slug, title: a.title, summary: a.summary, href: a.route ?? `/apps#${a.slug}`, tags: a.tags });
  }
  for (const t of getTemplates()) {
    items.push({ kind: "Toolkit", slug: t.slug, title: t.title, summary: t.summary, href: `/toolkit#${t.slug}`, tags: t.tags });
  }

  return items;
}

const FUSE_OPTIONS: ConstructorParameters<typeof Fuse<SearchResult>>[1] = {
  keys: [
    { name: "title", weight: 0.5 },
    { name: "summary", weight: 0.3 },
    { name: "tags", weight: 0.2 },
  ],
  threshold: 0.3,
  minMatchCharLength: 2,
  ignoreLocation: true,
};

export function search(query: string, items: SearchResult[], limit = 20): SearchResult[] {
  if (!query.trim()) return [];
  const fuse = new Fuse(items, FUSE_OPTIONS);
  return fuse
    .search(query)
    .slice(0, limit)
    .map((r) => r.item);
}

import { describe, it, expect } from "vitest";
import { search, type SearchResult } from "@/lib/search";

const FIXTURE: SearchResult[] = [
  { kind: "Lesson", slug: "writing-good-prompts", title: "Writing a good prompt", summary: "How to structure prompts for reliable output.", href: "/academy/writing-good-prompts", tags: ["prompting", "fundamentals"] },
  { kind: "Workflow", slug: "research-market", title: "Research a new emerging market", summary: "Build a sourced ecosystem brief.", href: "/workflows/research-market", tags: ["deal-origination"] },
  { kind: "Tool", slug: "claude", title: "Claude", summary: "General-purpose AI assistant for document analysis.", href: "/tools/claude", tags: ["general-assistant"] },
];

describe("search", () => {
  it("returns no results for an empty query", () => {
    expect(search("", FIXTURE)).toEqual([]);
  });

  it("finds an exact title match", () => {
    const results = search("Claude", FIXTURE);
    expect(results.some((r) => r.slug === "claude")).toBe(true);
  });

  it("matches on tags as well as titles", () => {
    const results = search("fundamentals", FIXTURE);
    expect(results.some((r) => r.slug === "writing-good-prompts")).toBe(true);
  });

  it("is reasonably tolerant of a minor typo (fuzzy match)", () => {
    const results = search("promt", FIXTURE);
    expect(results.some((r) => r.slug === "writing-good-prompts")).toBe(true);
  });

  it("respects the result limit", () => {
    const results = search("a", FIXTURE, 1);
    expect(results.length).toBeLessThanOrEqual(1);
  });
});

import { NextRequest, NextResponse } from "next/server";
import { buildSearchIndex, search } from "@/lib/search";

// Content is filesystem-based and small; rebuilding the index per request
// keeps this route simple and always fresh. Revisit with caching if the
// content set grows large enough for this to matter.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const index = buildSearchIndex();
  const results = search(q, index);
  return NextResponse.json({ results });
}

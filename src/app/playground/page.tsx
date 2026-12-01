import { Badge } from "@/components/ui/Badge";
import { WeakVsStructuredDemo } from "@/components/playground/WeakVsStructuredDemo";
import { HallucinationSpotter } from "@/components/playground/HallucinationSpotter";

export const metadata = { title: "AI Playground" };

export default function PlaygroundPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">AI Playground</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Explore how prompting choices change outcomes — without uploading anything confidential.
        </p>
        <Badge tone="warning" className="mt-3">
          Live API mode disabled — pending budget and credential authorization
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeakVsStructuredDemo />
        <HallucinationSpotter />
      </div>

      <div className="rounded-xl border border-dashed border-ink-200 p-5 text-sm text-ink-500">
        More interactive demonstrations (building an investment screening prompt, exploring
        valuation assumptions, designing an AI agent) are planned for Phase 2 — see{" "}
        <code>docs/ROADMAP.md</code>. Each will ship as either a pre-generated demonstration or a
        local deterministic simulation until live API mode is explicitly authorized and configured.
      </div>
    </div>
  );
}

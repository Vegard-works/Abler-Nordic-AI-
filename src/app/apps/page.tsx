import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getApps } from "@/content/loader";

export const metadata = { title: "Application Lab" };

export default function AppsPage() {
  const apps = getApps();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Application Lab</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          What investment employees can build with AI assistance — working examples, not just
          slideware. Each entry includes the master prompt used to build it.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {apps.map((a) => (
          <Card key={a.slug}>
            <Badge tone="forest" className="mb-2">
              {a.estimatedComplexity}
            </Badge>
            <h2 className="text-base font-semibold text-ink-900">{a.title}</h2>
            <p className="mt-1 text-sm text-ink-600">{a.summary}</p>
            {a.route ? (
              <Link href={a.route} className="focus-ring mt-3 inline-block text-sm font-medium text-forest-700 hover:text-forest-900">
                Open interactive demo →
              </Link>
            ) : (
              <p className="mt-3 text-xs text-ink-400">Interactive demo not yet deployed — see build instructions below.</p>
            )}
            <details className="mt-3 text-xs text-ink-600">
              <summary className="cursor-pointer font-medium text-ink-700">Build instructions &amp; master prompt</summary>
              <p className="mt-2">{a.architectureOverview}</p>
              <p className="mt-2 whitespace-pre-wrap rounded-lg bg-ink-900 p-3 text-sand-50">{a.masterPrompt}</p>
            </details>
          </Card>
        ))}
        {apps.length === 0 && (
          <p className="col-span-2 rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No applications published yet.
          </p>
        )}
      </div>
    </div>
  );
}

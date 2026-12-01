import { Badge } from "@/components/ui/Badge";
import { LinkCard } from "@/components/ui/Card";
import { getWorkflows } from "@/content/loader";

export const metadata = { title: "Productivity Workflows" };

export default function ProductivityPage() {
  const workflows = getWorkflows().filter((w) => w.category === "productivity");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink-900">Organizational Productivity Library</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink-600">
        Practical AI-assisted workflows for every function — not just the investment team.
      </p>

      <p className="my-4 text-xs text-ink-400">{workflows.length} workflows</p>

      {workflows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
          No productivity workflows published yet.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {workflows.map((w) => (
            <LinkCard key={w.slug} href={`/productivity/${w.slug}`}>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {w.relevantRoles.slice(0, 2).map((r) => (
                  <Badge key={r} tone="sage">
                    {r.replace(/-/g, " ")}
                  </Badge>
                ))}
              </div>
              <p className="text-sm font-semibold text-ink-900">{w.title}</p>
              <p className="mt-1 line-clamp-2 text-xs text-ink-500">{w.summary}</p>
            </LinkCard>
          ))}
        </div>
      )}
    </div>
  );
}

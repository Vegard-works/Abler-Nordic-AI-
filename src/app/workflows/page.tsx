import { AutoSubmitSelect } from "@/components/ui/AutoSubmitSelect";
import { Badge } from "@/components/ui/Badge";
import { LinkCard } from "@/components/ui/Card";
import { LifecycleDiagram } from "@/components/content/LifecycleDiagram";
import { getWorkflows } from "@/content/loader";

export const metadata = { title: "Investment Workflow Library" };

const STAGES = [
  "deal-origination",
  "preliminary-screening",
  "due-diligence",
  "financial-modeling-valuation",
  "investment-committee",
  "portfolio-management",
  "exit-realization",
].map((v) => ({ value: v, label: v.replace(/-/g, " ") }));

const DIFFICULTIES = ["beginner", "intermediate", "advanced"].map((v) => ({ value: v, label: v }));

export default function WorkflowsPage({ searchParams }: { searchParams: { stage?: string; difficulty?: string } }) {
  let workflows = getWorkflows().filter((w) => w.category === "investment");
  if (searchParams.stage) workflows = workflows.filter((w) => w.lifecycleStage === searchParams.stage);
  if (searchParams.difficulty) workflows = workflows.filter((w) => w.difficulty === searchParams.difficulty);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink-900">Investment Workflow Library</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink-600">
        Structured, source-referenced workflows across the investment lifecycle — from deal
        origination to exit — each with copyable prompts and a human-judgment checkpoint.
      </p>

      <div className="my-5">
        <LifecycleDiagram activeStage={searchParams.stage} />
      </div>

      <form className="mb-5 flex flex-wrap gap-3">
        <AutoSubmitSelect name="stage" label="Lifecycle stage" defaultValue={searchParams.stage} options={STAGES} />
        <AutoSubmitSelect name="difficulty" label="Difficulty" defaultValue={searchParams.difficulty} options={DIFFICULTIES} />
      </form>

      <p className="mb-4 text-xs text-ink-400">{workflows.length} workflows</p>

      {workflows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
          No workflows match this filter yet.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {workflows.map((w) => (
            <LinkCard key={w.slug} href={`/workflows/${w.slug}`}>
              <div className="mb-2 flex flex-wrap gap-1.5">
                <Badge tone="forest">{w.lifecycleStage.replace(/-/g, " ")}</Badge>
                <Badge tone="sage">{w.difficulty}</Badge>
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

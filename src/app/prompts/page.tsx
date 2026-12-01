import { AutoSubmitSelect } from "@/components/ui/AutoSubmitSelect";
import { PromptCard } from "@/components/content/PromptCard";
import { getPrompts } from "@/content/loader";

export const metadata = { title: "Prompt Library" };

const CATEGORIES = [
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
].map((v) => ({ value: v, label: v.replace(/_/g, " ") }));

const DIFFICULTIES = ["beginner", "intermediate", "advanced"].map((v) => ({ value: v, label: v }));

export default function PromptsPage({ searchParams }: { searchParams: { category?: string; difficulty?: string } }) {
  let prompts = getPrompts();
  if (searchParams.category) prompts = prompts.filter((p) => p.category === searchParams.category);
  if (searchParams.difficulty) prompts = prompts.filter((p) => p.difficulty === searchParams.difficulty);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink-900">Prompt Library</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink-600">
        Reusable, tested prompts. Fill in variables locally — nothing you type here is sent to any
        external service — then copy the finished prompt into your AI tool of choice.
      </p>

      <form className="my-5 flex flex-wrap gap-3">
        <AutoSubmitSelect name="category" label="Category" defaultValue={searchParams.category} options={CATEGORIES} />
        <AutoSubmitSelect name="difficulty" label="Difficulty" defaultValue={searchParams.difficulty} options={DIFFICULTIES} />
      </form>

      <p className="mb-4 text-xs text-ink-400">{prompts.length} prompts</p>

      <div className="space-y-3">
        {prompts.length === 0 ? (
          <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No prompts match this filter yet.
          </p>
        ) : (
          prompts.map((p) => <PromptCard key={p.slug} prompt={p} />)
        )}
      </div>
    </div>
  );
}

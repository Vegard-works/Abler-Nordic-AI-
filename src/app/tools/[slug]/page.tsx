import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { getTools, getToolBySlug } from "@/content/loader";

export function generateStaticParams() {
  return getTools().map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: getToolBySlug(params.slug)?.title ?? "Tool" };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/tools" className="focus-ring mb-4 flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to AI Tool Explorer
      </Link>

      <div className="mb-3 flex flex-wrap gap-2">
        <Badge tone="forest">{tool.approvalStatus.replace(/_/g, " ")}</Badge>
        <Badge tone="sage">{tool.learningDifficulty}</Badge>
        <Badge>{tool.testedBy.replace(/_/g, " ")}</Badge>
      </div>

      <h1 className="font-serif text-3xl font-semibold text-ink-900">{tool.title}</h1>
      <p className="mt-1 text-sm text-ink-500">
        {tool.provider} ·{" "}
        <a href={tool.website} target="_blank" rel="noreferrer" className="text-forest-700 underline underline-offset-2">
          {tool.website}
        </a>
      </p>
      <p className="mt-3 text-ink-700">{tool.summary}</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field title="Best use cases" items={tool.bestUseCases} />
        <Field title="Relevant functions" items={tool.relevantFunctions.map((f) => f.replace(/-/g, " "))} />
        <Field title="Strengths" items={tool.strengths} />
        <Field title="Limitations" items={tool.limitations} />
      </div>

      <div className="mt-6 rounded-xl border border-ink-100 bg-white p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Pricing</p>
        <p className="text-sm text-ink-700">{tool.pricing.summary}</p>
        {tool.pricing.verifiedDate && <p className="mt-1 text-xs text-ink-400">Verified {tool.pricing.verifiedDate}</p>}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ink-100 bg-white p-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Data handling</p>
          <p className="text-sm text-ink-700">{tool.dataHandling}</p>
        </div>
        <div className="rounded-xl border border-ink-100 bg-white p-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Enterprise security</p>
          <p className="text-sm text-ink-700">{tool.enterpriseSecurity}</p>
        </div>
      </div>

      {tool.practicalExamples.length > 0 && <Field title="Practical examples" items={tool.practicalExamples} className="mt-6" />}
      {tool.alternatives.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Alternatives</p>
          <div className="flex flex-wrap gap-2">
            {tool.alternatives.map((a) => (
              <Link key={a} href={`/tools/${a}`} className="focus-ring rounded-lg border border-ink-200 px-3 py-1.5 text-sm text-ink-700 hover:border-forest-300">
                {a}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-ink-100 pt-4 text-xs text-ink-400">
        Last verified {tool.lastVerified ?? tool.lastUpdated} · v{tool.version}
      </div>
    </article>
  );
}

function Field({ title, items, className }: { title: string; items: string[]; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">{title}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-ink-700">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

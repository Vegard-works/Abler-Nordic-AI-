import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Markdown } from "@/components/content/Markdown";
import { getResponsibleAIArticles } from "@/content/loader";

export const metadata = { title: "Responsible AI Center" };

export default function ResponsibleAIPage() {
  const articles = getResponsibleAIArticles();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Responsible AI Center</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Practical guidance on using AI responsibly, securely and effectively at Abler Nordic.
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700" />
        <p className="text-sm text-amber-900">
          Everything on this page is <span className="font-semibold">draft educational guidance</span>{" "}
          produced by the platform&apos;s Responsible AI agent. It is not yet an approved Abler
          Nordic policy. It must be reviewed and formally adopted by authorized personnel — likely
          legal/compliance and IT — before being treated as binding.
        </p>
      </div>

      <div className="space-y-5">
        {articles.map((a) => (
          <article key={a.slug} id={a.slug} className="scroll-mt-20 rounded-xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="mb-2 flex items-center gap-2">
              <Badge tone="forest">{a.category.replace(/_/g, " ")}</Badge>
              {a.isDraftPendingApproval && <Badge tone="warning">Draft — pending approval</Badge>}
            </div>
            <h2 className="text-base font-semibold text-ink-900">{a.title}</h2>
            <p className="mt-1 text-sm text-ink-500">{a.summary}</p>
            <div className="mt-4">
              <Markdown>{a.body}</Markdown>
            </div>
          </article>
        ))}
        {articles.length === 0 && (
          <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No articles published yet.
          </p>
        )}
      </div>
    </div>
  );
}

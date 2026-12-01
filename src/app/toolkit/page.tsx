import { Download } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CopyButton } from "@/components/ui/CopyButton";
import { getTemplates } from "@/content/loader";

export const metadata = { title: "Employee AI Toolkit" };

export default function ToolkitPage() {
  const templates = getTemplates();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Employee AI Toolkit</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Checklists, templates and references you can copy and use immediately.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {templates.map((t) => (
          <div key={t.slug} id={t.slug} className="scroll-mt-20 rounded-xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="mb-2 flex items-center justify-between gap-2">
              <Badge tone="forest">{t.type.replace(/_/g, " ")}</Badge>
              <CopyButton text={t.items.map((i) => `- ${i}`).join("\n")} label="Copy all" />
            </div>
            <h2 className="text-sm font-semibold text-ink-900">{t.title}</h2>
            <p className="mt-1 text-xs text-ink-500">{t.summary}</p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-700">
              {t.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {templates.length === 0 && (
          <p className="col-span-2 flex items-center gap-2 rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            <Download size={14} /> No templates published yet.
          </p>
        )}
      </div>
    </div>
  );
}

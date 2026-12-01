import { AlertTriangle, Megaphone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export const metadata = { title: "Community" };

const SUBMISSION_TYPES = [
  "A successful prompt",
  "A new use case",
  "A tool recommendation",
  "An automation opportunity",
  "A lesson learned",
  "An internal application idea",
  "A request for training",
  "Feedback on existing content",
];

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Community</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Share what&apos;s working. Submissions are reviewed by the Editorial and QA agents before
          they become visible to other employees.
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700" />
        <p className="text-sm text-amber-900">
          Never submit confidential deal information, non-public portfolio company data, or
          personal information about colleagues or counterparties. See the{" "}
          <a href="/responsible-ai" className="underline underline-offset-2">
            Responsible AI Center
          </a>{" "}
          before submitting.
        </p>
      </div>

      <div className="rounded-xl border border-ink-100 bg-white p-6 shadow-card">
        <div className="mb-4 flex items-center gap-2">
          <Megaphone size={18} className="text-forest-700" />
          <h2 className="text-base font-semibold text-ink-900">Submit something</h2>
        </div>
        <p className="mb-4 text-sm text-ink-600">
          This form is a product interface placeholder: submissions require a reviewed intake
          backend (owned by the Editorial &amp; Knowledge Management agent) that is not yet wired up
          in this release. Until then, send submissions to your AI champion or the platform
          administrator directly.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {SUBMISSION_TYPES.map((t) => (
            <Badge key={t} tone="sand" className="justify-center py-1.5">
              {t}
            </Badge>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-forest-100 bg-forest-50 p-6">
        <h2 className="mb-2 text-base font-semibold text-ink-900">Built by Abler</h2>
        <p className="text-sm text-ink-700">
          This page will showcase employee-created AI solutions once they have been approved for
          internal publication. No submissions have been approved yet — check back after the
          platform&apos;s pilot phase.
        </p>
      </div>
    </div>
  );
}

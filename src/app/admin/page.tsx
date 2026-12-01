import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  getLessons,
  getWorkflows,
  getPrompts,
  getTools,
  getOpportunities,
  getRadarUpdates,
} from "@/content/loader";

export const metadata = { title: "Admin" };

const OPERATIONAL_AGENTS = [
  "Chief AI Officer / Orchestrator",
  "AI Technology Intelligence",
  "AI Tool Evaluation & Benchmarking",
  "AI Use Case Innovation",
  "Investment Intelligence",
  "Financial Modeling & Analytics",
  "Impact, ESG & Financial Inclusion",
  "Learning & Curriculum Design",
  "Prompt Engineering & Workflow",
  "AI Application Engineering",
  "UX, Product & Design",
  "Responsible AI, Security & Compliance",
  "QA & Critical Review",
  "Editorial & Knowledge Management",
  "AI Adoption & Change Management",
  "Platform Maintenance & Reliability",
];

export default function AdminPage() {
  const stats = [
    { label: "Lessons", value: getLessons().length },
    { label: "Workflows", value: getWorkflows().length },
    { label: "Prompts", value: getPrompts().length },
    { label: "Tools", value: getTools().length },
    { label: "Radar updates", value: getRadarUpdates().length },
    { label: "Opportunities", value: getOpportunities().length },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Administrator area</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Development-mode preview. In production this route must be protected by server-side
          authorization checked against an authenticated Administrator role — see{" "}
          <code>docs/ARCHITECTURE.md</code> and <code>docs/DEPLOYMENT.md</code>.
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700" />
        <p className="text-sm text-amber-900">
          No authentication is wired up in this MVP. Do not deploy this route publicly until
          server-side role checks are implemented and verified to fail closed.
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-base font-semibold text-ink-900">Content overview</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <Card key={s.label} className="text-center">
              <p className="text-2xl font-semibold text-forest-800">{s.value}</p>
              <p className="text-xs text-ink-500">{s.label}</p>
            </Card>
          ))}
        </div>
        <Link href="/opportunities" className="focus-ring mt-3 inline-block text-sm font-medium text-forest-700 hover:text-forest-900">
          Review the AI opportunity backlog →
        </Link>
      </section>

      <section>
        <h2 className="mb-1 text-base font-semibold text-ink-900">Operational agent monitoring</h2>
        <p className="mb-3 text-sm text-ink-500">
          Honest state: no operational (System B) agent jobs are scheduled or running. This is by
          design until a scheduler, credentials and a budget cap are explicitly configured — see{" "}
          <code>docs/AUTOMATION_SETUP.md</code>.
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {OPERATIONAL_AGENTS.map((a) => (
            <div key={a} className="flex items-center justify-between rounded-lg border border-ink-100 bg-white px-3 py-2">
              <span className="text-xs font-medium text-ink-700">{a}</span>
              <Badge tone="sand">Not configured</Badge>
            </div>
          ))}
        </div>
        <button
          disabled
          className="mt-4 cursor-not-allowed rounded-lg border border-ink-200 bg-ink-50 px-4 py-2 text-sm font-medium text-ink-400"
        >
          Run research scan (disabled — no backend configured)
        </button>
      </section>

      <section>
        <h2 className="mb-3 text-base font-semibold text-ink-900">Budget &amp; execution controls</h2>
        <p className="mb-3 text-sm text-ink-500">
          Configurable caps for any future operational agent execution (not yet active).
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Monthly API budget", "Not set"],
            ["Max cost per job", "Not set"],
            ["Max concurrent jobs", "Not set"],
            ["Research frequency", "Not scheduled"],
          ].map(([label, value]) => (
            <Card key={label}>
              <p className="text-xs text-ink-500">{label}</p>
              <p className="text-sm font-semibold text-ink-800">{value}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

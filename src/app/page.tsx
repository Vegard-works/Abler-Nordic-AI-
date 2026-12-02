import Link from "next/link";
import {
  Building2,
  Globe2,
  FileSpreadsheet,
  FileText,
  FileSearch,
  Swords,
  Presentation,
  Workflow,
  CalendarClock,
  GraduationCap,
  Code2,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { SearchBox } from "@/components/nav/SearchBox";
import { Card, LinkCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ExploreTabs } from "@/components/content/ExploreTabs";
import { DemoVideo } from "@/components/content/DemoVideo";
import { WHY_AI_HIGHLIGHTS } from "@/content/why-ai-highlights";
import {
  getWorkflows,
  getTools,
  getRadarUpdates,
  getPrompts,
  getLessons,
} from "@/content/loader";

const QUICK_ACTIONS = [
  { label: "Analyze a company", icon: Building2, href: "/workflows?stage=due-diligence" },
  { label: "Research a new market", icon: Globe2, href: "/workflows?stage=deal-origination" },
  { label: "Improve an Excel model", icon: FileSpreadsheet, href: "/workflows?stage=financial-modeling-valuation" },
  { label: "Prepare an investment memo", icon: FileText, href: "/workflows?stage=investment-committee" },
  { label: "Summarize a document", icon: FileSearch, href: "/prompts?category=document_analysis" },
  { label: "Challenge an investment thesis", icon: Swords, href: "/workflows?stage=investment-committee" },
  { label: "Build a presentation", icon: Presentation, href: "/productivity" },
  { label: "Automate a recurring task", icon: Workflow, href: "/opportunities" },
  { label: "Prepare for a meeting", icon: CalendarClock, href: "/toolkit" },
  { label: "Learn something new", icon: GraduationCap, href: "/academy" },
  { label: "Build an AI application", icon: Code2, href: "/apps" },
];

export default function HomePage() {
  const workflows = getWorkflows().slice(0, 3);
  const tools = getTools().slice(0, 3);
  const radar = getRadarUpdates().slice(0, 3);
  const prompts = getPrompts().slice(0, 4);
  const lessons = getLessons().slice(0, 3);

  return (
    <div className="space-y-12 pb-10">
      <section className="rounded-2xl border border-forest-100 bg-gradient-to-br from-forest-50 to-sand-50 px-6 py-10 md:px-10 md:py-14">
        <Badge tone="forest" className="mb-4">
          Abler Nordic internal platform
        </Badge>
        <h1 className="max-w-2xl font-serif text-3xl font-semibold leading-tight text-ink-900 md:text-4xl">
          Become an AI-native investment professional.
        </h1>
        <p className="mt-3 max-w-xl text-ink-600">
          Invest smarter. Work better. Create greater impact. Practical AI workflows, learning and
          tools built for financial inclusion, private equity and private credit teams.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBox />
          <Link
            href="/academy"
            className="focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-forest-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-forest-800"
          >
            Start learning <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <DemoVideo />

      <section className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-700">New here? Start with these 3 things</p>
        <div className="grid gap-3 sm:grid-cols-3">
          <LinkCard href="/academy/ai-fundamentals-what-is-ai" className="flex items-start gap-3 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-700 text-xs font-semibold text-white">1</span>
            <span>
              <span className="block text-sm font-semibold text-ink-900">Read a 10-minute lesson</span>
              <span className="block text-xs text-ink-500">What AI actually is</span>
            </span>
          </LinkCard>
          <LinkCard href="/workflows" className="flex items-start gap-3 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-700 text-xs font-semibold text-white">2</span>
            <span>
              <span className="block text-sm font-semibold text-ink-900">Try one workflow</span>
              <span className="block text-xs text-ink-500">Pick anything relevant to your role</span>
            </span>
          </LinkCard>
          <LinkCard href="/responsible-ai" className="flex items-start gap-3 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-700 text-xs font-semibold text-white">3</span>
            <span>
              <span className="block text-sm font-semibold text-ink-900">Read the ground rules</span>
              <span className="block text-xs text-ink-500">What's safe to share with AI tools</span>
            </span>
          </LinkCard>
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg font-semibold text-ink-900">Why this matters</h2>
        <p className="mb-4 text-sm text-ink-500">
          Real, sourced examples — not projections. Every claim below links to its original source.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {WHY_AI_HIGHLIGHTS.map((h) => (
            <a
              key={h.id}
              href={h.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring block rounded-xl border border-ink-100 bg-white p-4 shadow-card transition hover:border-forest-300"
            >
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-forest-700">{h.kicker}</p>
              <p className="text-sm font-semibold text-ink-900">{h.headline}</p>
              <p className="mt-1.5 text-xs text-ink-600">{h.description}</p>
              <p className="mt-2.5 flex items-center gap-1 text-xs text-ink-400">
                <ExternalLink size={11} />
                {h.sourceLabel} · {h.sourceDate}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg font-semibold text-ink-900">What do you want to achieve today?</h2>
        <p className="mb-4 text-sm text-ink-500">
          Start from a task, not a technology. Every action below links to relevant workflows, prompts and lessons.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {QUICK_ACTIONS.map((a) => {
            const Icon = a.icon;
            return (
              <LinkCard key={a.label} href={a.href} className="flex flex-col items-start gap-3 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                  <Icon size={18} />
                </span>
                <span className="text-sm font-medium text-ink-800">{a.label}</span>
              </LinkCard>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-base font-semibold text-ink-900">Explore what&apos;s published</h2>
        <ExploreTabs
          panels={[
            {
              key: "workflows",
              label: "Workflows",
              href: "/workflows",
              emptyText: "Workflows are being published. Check back shortly or visit the Investment Workflow Library.",
              items: workflows.map((w) => (
                <LinkCard key={w.slug} href={`/workflows/${w.slug}`}>
                  <p className="text-sm font-semibold text-ink-900">{w.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-500">{w.summary}</p>
                </LinkCard>
              )),
            },
            {
              key: "tools",
              label: "AI Tools",
              href: "/tools",
              emptyText: "Tool profiles are being published. Visit the AI Tool Explorer for the current list.",
              items: tools.map((t) => (
                <LinkCard key={t.slug} href={`/tools/${t.slug}`}>
                  <p className="text-sm font-semibold text-ink-900">{t.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-500">{t.summary}</p>
                </LinkCard>
              )),
            },
            {
              key: "prompts",
              label: "Prompts",
              href: "/prompts",
              emptyText: "No prompts published yet.",
              items: prompts.map((p) => (
                <LinkCard key={p.slug} href={`/prompts#${p.slug}`}>
                  <p className="text-sm font-semibold text-ink-900">{p.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-500">{p.summary}</p>
                </LinkCard>
              )),
            },
            {
              key: "lessons",
              label: "Lessons",
              href: "/academy",
              emptyText: "No lessons published yet.",
              items: lessons.map((l) => (
                <LinkCard key={l.slug} href={`/academy/${l.slug}`}>
                  <Badge tone="sage" className="mb-2">
                    {l.track}
                  </Badge>
                  <p className="text-sm font-semibold text-ink-900">{l.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-500">{l.summary}</p>
                </LinkCard>
              )),
            },
            {
              key: "radar",
              label: "AI Radar",
              href: "/radar",
              emptyText: "No AI Radar updates published yet.",
              items: radar.map((r) => (
                <Card key={r.slug}>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink-900">{r.title}</p>
                    <Badge tone={r.confidence === "verified" ? "forest" : "sand"}>{r.confidence.replace("_", " ")}</Badge>
                  </div>
                  <p className="line-clamp-2 text-xs text-ink-500">{r.summary}</p>
                </Card>
              )),
            },
          ]}
        />
      </section>

      <section className="rounded-xl border border-forest-100 bg-forest-50 px-6 py-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-forest-700">Responsible AI</p>
        <p className="mb-3 text-sm text-ink-700">
          Before entering any information into an AI tool, review what should never be entered into
          unapproved tools and how data classification applies to your work.
        </p>
        <Link href="/responsible-ai" className="text-sm font-medium text-forest-800 underline underline-offset-2">
          Open the Responsible AI Center →
        </Link>
      </section>
    </div>
  );
}

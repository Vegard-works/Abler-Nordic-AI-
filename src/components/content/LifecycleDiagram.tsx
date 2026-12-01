import Link from "next/link";
import { clsx } from "clsx";
import {
  Compass,
  Filter,
  SearchCheck,
  Calculator,
  Users,
  LineChart,
  LogOut,
  type LucideIcon,
} from "lucide-react";

const STAGES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "deal-origination", label: "Origination", icon: Compass },
  { value: "preliminary-screening", label: "Screening", icon: Filter },
  { value: "due-diligence", label: "Due diligence", icon: SearchCheck },
  { value: "financial-modeling-valuation", label: "Modeling", icon: Calculator },
  { value: "investment-committee", label: "IC", icon: Users },
  { value: "portfolio-management", label: "Portfolio", icon: LineChart },
  { value: "exit-realization", label: "Exit", icon: LogOut },
];

/**
 * A visual map of the investment lifecycle, clickable to filter the
 * workflow library by stage. Exists so the library reads as a process you
 * can see at a glance, not just a flat list behind a dropdown.
 */
export function LifecycleDiagram({ activeStage }: { activeStage?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-100 bg-white p-4 shadow-card">
      <div className="flex min-w-[720px] items-center gap-1 sm:min-w-0">
        {STAGES.map((stage, i) => {
          const Icon = stage.icon;
          const active = activeStage === stage.value;
          return (
            <div key={stage.value} className="flex flex-1 items-center">
              <Link
                href={active ? "/workflows" : `/workflows?stage=${stage.value}`}
                className={clsx(
                  "focus-ring flex flex-1 flex-col items-center gap-1.5 rounded-lg px-2 py-2.5 text-center transition",
                  active ? "bg-forest-700 text-white" : "text-ink-600 hover:bg-forest-50 hover:text-forest-800",
                )}
              >
                <Icon size={18} />
                <span className="text-[11px] font-medium leading-tight">{stage.label}</span>
              </Link>
              {i < STAGES.length - 1 && <span className="px-0.5 text-ink-300">→</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

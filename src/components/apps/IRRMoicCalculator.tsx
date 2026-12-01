"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/Button";
import { irr, moic, cumulative, type CashFlow } from "@/lib/finance";

const DEFAULT_FLOWS: CashFlow[] = [
  { period: 0, amount: -1_000_000 },
  { period: 1, amount: -500_000 },
  { period: 3, amount: 400_000 },
  { period: 5, amount: 2_400_000 },
];

export function IRRMoicCalculator() {
  const [flows, setFlows] = useState<CashFlow[]>(DEFAULT_FLOWS);
  const [error, setError] = useState<string | null>(null);

  const { irrValue, moicValue, chartData } = useMemo(() => {
    try {
      const i = irr(flows);
      setError(null);
      return { irrValue: i, moicValue: moic(flows), chartData: cumulative(flows) };
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not compute IRR for this cash flow series.");
      return { irrValue: null, moicValue: moic(flows), chartData: cumulative(flows) };
    }
  }, [flows]);

  function updateFlow(index: number, patch: Partial<CashFlow>) {
    setFlows((prev) => prev.map((f, i) => (i === index ? { ...f, ...patch } : f)));
  }

  function addFlow() {
    const lastPeriod = flows.length ? Math.max(...flows.map((f) => f.period)) : 0;
    setFlows((prev) => [...prev, { period: lastPeriod + 1, amount: 0 }]);
  }

  function removeFlow(index: number) {
    setFlows((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
        This calculator runs entirely in your browser. No figures you enter are sent anywhere. All
        default values are synthetic/illustrative, not real portfolio data.
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-900">Cash flow schedule</h3>
            <Button variant="secondary" onClick={addFlow} className="text-xs">
              <Plus size={14} /> Add row
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border border-ink-100">
            <table className="w-full text-sm">
              <thead className="bg-ink-50 text-xs text-ink-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Period (years)</th>
                  <th className="px-3 py-2 text-left font-medium">Amount (negative = call, positive = distribution)</th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {flows.map((f, i) => (
                  <tr key={i} className="border-t border-ink-100">
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={f.period}
                        onChange={(e) => updateFlow(i, { period: Number(e.target.value) })}
                        className="focus-ring w-20 rounded-md border border-ink-200 px-2 py-1 text-sm"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={f.amount}
                        onChange={(e) => updateFlow(i, { amount: Number(e.target.value) })}
                        className="focus-ring w-36 rounded-md border border-ink-200 px-2 py-1 text-sm"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <button
                        type="button"
                        aria-label="Remove row"
                        onClick={() => removeFlow(i)}
                        className="focus-ring rounded-md p-1.5 text-ink-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 h-56 rounded-xl border border-ink-100 bg-white p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e8e2" />
                <XAxis dataKey="period" tick={{ fontSize: 11 }} label={{ value: "Period", position: "insideBottom", offset: -3, fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => v.toLocaleString()} />
                <Area type="monotone" dataKey="cumulative" stroke="#395c3d" fill="#dde8dd" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-forest-200 bg-forest-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-forest-700">IRR</p>
            <p className="mt-1 text-3xl font-semibold text-forest-900">
              {irrValue !== null ? `${(irrValue * 100).toFixed(1)}%` : "—"}
            </p>
            {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
          </div>
          <div className="rounded-xl border border-sage-200 bg-sage-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-sage-800">MOIC</p>
            <p className="mt-1 text-3xl font-semibold text-sage-900">{moicValue.toFixed(2)}x</p>
          </div>
          <p className="text-xs text-ink-500">
            IRR is solved by bisection on the NPV function (see <code>src/lib/finance.ts</code>),
            not a black-box library call, so the math is auditable. MOIC is total distributions
            divided by total capital called. Both are unit-tested against hand-computed reference
            cases in <code>tests/finance.test.ts</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

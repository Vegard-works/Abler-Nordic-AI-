import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { IRRMoicCalculator } from "@/components/apps/IRRMoicCalculator";
import { getAppBySlug } from "@/content/loader";

export const metadata = { title: "Private equity return simulator" };

export default function IRRMoicCalculatorPage() {
  const app = getAppBySlug("irr-moic-calculator");

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/apps" className="focus-ring mb-4 flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to Application Lab
      </Link>
      <h1 className="text-2xl font-semibold text-ink-900">Private equity return simulator</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink-600">
        {app?.businessObjective ??
          "Model how capital calls and distributions drive IRR and MOIC, using synthetic cash flows."}
      </p>
      <div className="mt-6">
        <IRRMoicCalculator />
      </div>
    </div>
  );
}

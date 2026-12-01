import { notFound } from "next/navigation";
import { WorkflowDetail } from "@/components/content/WorkflowDetail";
import { getWorkflows, getWorkflowBySlug } from "@/content/loader";

export function generateStaticParams() {
  return getWorkflows()
    .filter((w) => w.category === "productivity")
    .map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: getWorkflowBySlug(params.slug)?.title ?? "Workflow" };
}

export default function ProductivityWorkflowPage({ params }: { params: { slug: string } }) {
  const workflow = getWorkflowBySlug(params.slug);
  if (!workflow || workflow.category !== "productivity") notFound();
  return <WorkflowDetail workflow={workflow} backHref="/productivity" />;
}

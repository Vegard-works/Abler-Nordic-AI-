export function DemoVideo() {
  return (
    <section className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
      <div className="p-5 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-forest-700">60-second tour</p>
        <h2 className="mt-1 text-lg font-semibold text-ink-900">See it in action</h2>
        <p className="mt-1 text-sm text-ink-500">
          A real, unscripted click-through of the platform — no slides, no voiceover.
        </p>
      </div>
      <video
        controls
        preload="metadata"
        poster="/demo/abler-ai-hub-demo-poster.jpg"
        className="block aspect-video w-full bg-ink-900"
      >
        <source src="/demo/abler-ai-hub-demo.mp4" type="video/mp4" />
      </video>
    </section>
  );
}

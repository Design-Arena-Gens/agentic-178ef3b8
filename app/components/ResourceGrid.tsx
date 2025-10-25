const resources = [
  {
    title: "Promptable UX Patterns",
    description: "UI blueprints tailored for agent collaboration, embedded with best-practice guardrails.",
    format: "Figma + JSON schema",
  },
  {
    title: "Compliance Sandbox",
    description: "Red-team scripts, consent trackers, and fallback logic ready to drop into your stack.",
    format: "Playwright + Policy bundles",
  },
  {
    title: "Integration Recipes",
    description: "Webhook and API recipes for routing context between CRM, product analytics, and LLM gateways.",
    format: "TypeScript + Postman",
  },
  {
    title: "Signal Observatory",
    description: "Dashboards and event models tuned for spotting emergent agent behaviors and anomalies.",
    format: "SQL + Observable notebooks",
  },
];

export function ResourceGrid() {
  return (
    <section
      id="resources"
      className="rounded-3xl border border-white/10 bg-white/[0.02] px-6 py-16 sm:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-200">
          Ready-to-use assets
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Resource vault</h2>
        <p className="mt-4 text-base text-slate-300">
          Everything is packaged with versioned updates, so you can drag-and-drop assets directly into your
          design, product, and ops workflows.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {resources.map((resource) => (
          <article
            key={resource.title}
            className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/70 p-7 transition hover:border-white/35"
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/15 via-transparent to-sky-400/10 opacity-0 transition hover:opacity-100" />
            <h3 className="text-xl font-semibold text-white">{resource.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{resource.description}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-indigo-300/40 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-100">
              {resource.format}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

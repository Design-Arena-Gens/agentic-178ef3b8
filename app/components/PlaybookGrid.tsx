const playbooks = [
  {
    title: "Idea Validation Sprint",
    description:
      "Rapidly shape hypotheses, generate agent behaviors, and define measurable outcomes across 48 hours.",
    points: ["Signal-mapped opportunity canvas", "Automated persona storyboards", "Value-risk heatmap"],
  },
  {
    title: "Agentic Onboarding",
    description:
      "Design interactive onboarding agents that adapt to user intent, skill level, and prior context in real time.",
    points: ["Adaptive microcopy generator", "Intent-driven journey planner", "Integration-ready action list"],
  },
  {
    title: "Lifecycle Orchestration",
    description:
      "Coordinate agents across marketing, product, and support to keep every touchpoint cohesive and personalized.",
    points: ["Unified context vault", "Triggerable multi-agent playbooks", "Insights-to-action automations"],
  },
];

export function PlaybookGrid() {
  return (
    <section
      id="playbooks"
      className="rounded-3xl border border-white/10 bg-slate-900/50 px-6 py-16 shadow-[0_0_80px_rgba(34,211,238,0.25)] sm:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-200">
          Curated starter kits
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Field-tested agentic playbooks</h2>
        <p className="mt-4 text-base text-slate-300">
          Every playbook combines strategic framing with ready-to-run automations, so your team can go
          from draft to production with clarity.
        </p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {playbooks.map((playbook) => (
          <article
            key={playbook.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-white/30"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/0 via-indigo-500/5 to-indigo-500/20 opacity-0 transition duration-300 group-hover:opacity-100" />
            <div className="relative space-y-4">
              <h3 className="text-xl font-semibold text-white">{playbook.title}</h3>
              <p className="text-sm text-slate-300">{playbook.description}</p>
              <ul className="space-y-2 text-sm text-slate-200">
                {playbook.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-br from-sky-300 to-indigo-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

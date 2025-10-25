import Link from "next/link";

const navItems = [
  { label: "Playbooks", href: "#playbooks" },
  { label: "Personas", href: "#personas" },
  { label: "Workflows", href: "#workflows" },
  { label: "Resources", href: "#resources" },
];

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-6 py-16 shadow-[0_0_120px_rgba(99,102,241,0.35)] backdrop-blur-md sm:px-12 lg:px-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/20 via-sky-500/10 to-transparent opacity-70" />
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-content-center rounded-full bg-indigo-500/30 text-sm font-semibold uppercase tracking-wide text-indigo-100">
            AL
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-100">
              Agentic Launchpad
            </p>
            <p className="text-sm text-slate-300">Build and ship AI-native products faster.</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-4 sm:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-200 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-indigo-200">
            From idea to launch-ready in a weekend
          </p>
          <h1 className="text-4xl font-bold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Launch agentic experiences that feel magical, not mechanical.
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            Agentic Launchpad gives you curated playbooks, persona-driven prototypes, and AI-ready
            assets so you can validate ideas, orchestrate workflows, and ship experiences that users
            love—without getting lost in the tooling.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#personas"
              className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400"
            >
              Explore blueprints
            </Link>
            <Link
              href="#workflows"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/40 hover:text-white"
            >
              Preview workflows
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-6 pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-12">
            <div>
              <dt className="text-xs uppercase tracking-[0.35em] text-indigo-200">Playbooks</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">18</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.35em] text-indigo-200">Ready-made flows</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">42</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.35em] text-indigo-200">Live teams</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">1.2k</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.35em] text-indigo-200">Time to launch</dt>
              <dd className="mt-1 text-3xl font-semibold text-white">&lt;48h</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-0 -z-10 scale-110 bg-gradient-to-tr from-indigo-500/30 via-sky-400/20 to-transparent blur-3xl" />
          <div className="rounded-2xl border border-white/15 bg-slate-900/80 p-6 shadow-2xl shadow-indigo-950/50">
            <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
              Live momentum radar
            </h2>
            <div className="mt-6 grid gap-4">
              {[
                { label: "User onboarding clarity", value: 92, trend: "+12%" },
                { label: "Automation coverage", value: 84, trend: "+8%" },
                { label: "Persona alignment", value: 96, trend: "+18%" },
                { label: "Workflow resilience", value: 88, trend: "+9%" },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                    <span>{item.label}</span>
                    <span className="text-indigo-300">{item.trend}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-indigo-500"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-4 text-sm text-indigo-100">
              Project Nova: launch-ready scenario design scheduled in <strong>11 hours</strong>. Auto
              hand-off enabled.
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

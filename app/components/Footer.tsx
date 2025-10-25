export function Footer() {
  return (
    <footer className="rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-10 text-sm text-slate-400 sm:px-12 lg:px-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-200">Agentic Launchpad</p>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            Built for teams designing AI-native products that feel intentional, contextual, and alive.
          </p>
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-[0.35em] text-slate-400">
          <a href="#playbooks" className="transition hover:text-white">
            Playbooks
          </a>
          <a href="#personas" className="transition hover:text-white">
            Personas
          </a>
          <a href="#workflows" className="transition hover:text-white">
            Workflows
          </a>
          <a href="#resources" className="transition hover:text-white">
            Resources
          </a>
        </div>
      </div>
      <div className="mt-8 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.35em] text-slate-500">
        © {new Date().getFullYear()} Agentic Launchpad. Built to ship the future faster.
      </div>
    </footer>
  );
}

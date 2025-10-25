import Link from "next/link";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/30 via-sky-500/20 to-transparent px-6 py-16 text-center shadow-[0_0_120px_rgba(99,102,241,0.45)] sm:px-12 lg:px-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.35)_0,rgba(15,23,42,0.9)_60%)]" />
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-100">
        Launch your agentic vision
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
        Spin up your first launch board in minutes
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200">
        Start free, invite your team, and export production-ready workflows. Upgrade when you need more
        seats, data syncs, or multi-region failover.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="#"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-white/40 transition hover:bg-slate-200"
        >
          Get early access
        </Link>
        <Link
          href="#resources"
          className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60"
        >
          Browse resource vault
        </Link>
      </div>
    </section>
  );
}

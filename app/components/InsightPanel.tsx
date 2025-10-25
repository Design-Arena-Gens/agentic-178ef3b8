const testimonials = [
  {
    name: "Maya Patel",
    role: "Head of Agent Experience, Ripplemark",
    quote:
      "Launchpad turned our internal chaos into a single narrative. We shipped a multi-agent concierge in days, not quarters.",
  },
  {
    name: "Andre Morales",
    role: "Founder, Orbiter Labs",
    quote:
      "Investors finally understood the story. The persona boards and scenario simulations made the vision tangible.",
  },
  {
    name: "Kenya Ross",
    role: "Automation Architect, Northwind Energy",
    quote:
      "We de-risked our compliance workflows while keeping agents delightful. Launchpad gave us clarity and momentum.",
  },
];

export function InsightPanel() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-16 sm:px-12 lg:px-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-200">Signal check</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Teams ship faster, users feel the magic
        </h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-left shadow-[0_0_40px_rgba(15,23,42,0.65)]"
          >
            <blockquote className="text-sm leading-relaxed text-slate-200">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span className="block text-sm font-semibold text-white">{testimonial.name}</span>
              <span className="mt-1 block text-[0.7rem] tracking-[0.35em] text-indigo-200">
                {testimonial.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

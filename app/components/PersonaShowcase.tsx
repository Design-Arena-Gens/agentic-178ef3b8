"use client";

import { useState } from "react";

type Persona = {
  id: string;
  label: string;
  headline: string;
  bio: string;
  focus: string[];
  metrics: { label: string; value: string }[];
};

const personas: Persona[] = [
  {
    id: "founder",
    label: "Venture Founder",
    headline: "Validates market pull before writing a single prompt.",
    bio: "Turns fuzzy opportunities into high-signal prototypes and shares them with investors in under 72 hours.",
    focus: ["Narrative-driven pitch boards", "Outcome-based agent KPIs", "Investor-ready traction loops"],
    metrics: [
      { label: "Cycle time", value: "36h" },
      { label: "Pilot partners", value: "7" },
      { label: "Activation lift", value: "3.2x" },
    ],
  },
  {
    id: "pm",
    label: "Product Lead",
    headline: "Turns multi-agent chaos into orchestrated experiences.",
    bio: "Designs shared context stacks, maps ideal journeys, and aligns engineering on what to build next.",
    focus: ["Multi-agent swimlanes", "Shared context contracts", "Insights-to-shipping backlog"],
    metrics: [
      { label: "Persona coverage", value: "95%" },
      { label: "Workflow resilience", value: "92%" },
      { label: "Ops savings", value: "28%" },
    ],
  },
  {
    id: "ops",
    label: "Ops Architect",
    headline: "Automates the gritty coordination work nobody wants to do.",
    bio: "Keeps data clean, handles escalations, and ensures AI copilots stay compliant and human-centered.",
    focus: ["Runbook syncing", "Compliance guardrails", "Escalation simulators"],
    metrics: [
      { label: "Manual handoffs", value: "-68%" },
      { label: "Incident time", value: "4m" },
      { label: "Coverage", value: "24/7" },
    ],
  },
];

export function PersonaShowcase() {
  const [activePersona, setActivePersona] = useState<Persona>(personas[0]);

  return (
    <section
      id="personas"
      className="grid gap-12 rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-16 sm:px-12 lg:grid-cols-[340px_1fr] lg:gap-16 lg:px-16"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-200">
          Personas in motion
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Tailored launch boards for every champion
        </h2>
        <p className="mt-4 text-base text-slate-300">
          Pick a persona to see how Launchpad shapes strategy, actions, and measurable outcomes around
          their goals.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          {personas.map((persona) => {
            const isActive = persona.id === activePersona.id;
            return (
              <button
                key={persona.id}
                onClick={() => setActivePersona(persona)}
                className={`rounded-2xl border px-5 py-4 text-left transition ${
                  isActive
                    ? "border-white/60 bg-white/10 text-white shadow-lg shadow-indigo-500/30"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/30 hover:text-white"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                  {persona.label}
                </p>
                <p className="mt-2 text-sm text-slate-100">{persona.headline}</p>
              </button>
            );
          })}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-[0_0_60px_rgba(99,102,241,0.35)]">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-500/20 via-transparent to-sky-500/20 opacity-80" />
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-100">Primary objective</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{activePersona.headline}</h3>
            </div>
            <p className="text-base text-slate-200">{activePersona.bio}</p>
            <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
                Priority moves
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-100">
                {activePersona.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-br from-sky-300 to-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-none flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-indigo-500/10 p-6 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-100">
              Metrics
            </p>
            <ul className="space-y-4 text-slate-100">
              {activePersona.metrics.map((metric) => (
                <li key={metric.label}>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-300">{metric.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-white">{metric.value}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-indigo-300/30 bg-indigo-500/20 p-4 text-xs text-indigo-100">
              Orbital brief generated • Sync package ready for team export.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

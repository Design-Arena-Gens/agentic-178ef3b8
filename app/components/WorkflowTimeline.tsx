"use client";

import { useEffect, useState } from "react";

type Stage = {
  id: string;
  title: string;
  summary: string;
  artifacts: string[];
  duration: string;
};

const stages: Stage[] = [
  {
    id: "discover",
    title: "Signal Discovery",
    summary:
      "Capture user stories, surface latent intents, and map opportunity spaces with built-in heuristics.",
    artifacts: ["Intent heatmap", "Outcome scorecard", "Narrative snippets"],
    duration: "3 hours",
  },
  {
    id: "compose",
    title: "Experience Composition",
    summary:
      "Orchestrate cross-agent flows while ensuring context, safeguards, and hand-offs line up flawlessly.",
    artifacts: ["Journey orchestration canvas", "Context contract draft", "Guardrail checklist"],
    duration: "6 hours",
  },
  {
    id: "simulate",
    title: "Scenario Simulation",
    summary:
      "Run synthetic user sessions, measure resilience, and auto-generate remediation playbooks for gaps.",
    artifacts: ["Simulation traceboard", "Failure fix queue", "Beta tester briefs"],
    duration: "8 hours",
  },
  {
    id: "launch",
    title: "Launch & Listening",
    summary:
      "Push live with confidence, keep humans in the loop, and broadcast insight loops straight into your stack.",
    artifacts: ["Launch console", "Live signal cockpit", "Auto-postmortem bot"],
    duration: "Continuous",
  },
];

export function WorkflowTimeline() {
  const [activeStage, setActiveStage] = useState<Stage>(stages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((current) => {
        const currentIndex = stages.findIndex((stage) => stage.id === current.id);
        const nextStage = stages[(currentIndex + 1) % stages.length];
        return nextStage;
      });
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="workflows"
      className="rounded-3xl border border-white/10 bg-slate-900/60 px-6 py-16 sm:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-200">
          Operator-grade workflow
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          A guided runway from signal to scale
        </h2>
        <p className="mt-4 text-base text-slate-300">
          Each stage comes with opinionated safeguards, ready-to-use templates, and smart defaults so
          you can iterate with confidence.
        </p>
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
        <ol className="flex flex-col gap-4">
          {stages.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <li key={stage.id}>
                <button
                  onClick={() => setActiveStage(stage)}
                  className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition ${
                    isActive
                      ? "border-white/60 bg-white/15 text-white shadow-lg shadow-indigo-500/30"
                      : "border-white/10 bg-white/[0.02] text-slate-200 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span
                    className={`grid h-10 w-10 place-content-center rounded-full text-sm font-semibold ${
                      isActive
                        ? "bg-gradient-to-br from-sky-400 to-indigo-500 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {stages.indexOf(stage) + 1}
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-300">{stage.duration}</p>
                    <p className="text-sm font-semibold text-current">{stage.title}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-10 shadow-[0_0_60px_rgba(34,211,238,0.25)]">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-400/20 via-transparent to-indigo-500/20" />
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-indigo-100">Activated stage</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{activeStage.title}</h3>
            </div>
            <p className="text-base leading-relaxed text-slate-100">{activeStage.summary}</p>
            <div className="rounded-2xl border border-white/15 bg-slate-900/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-300">
                Key artifacts
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-slate-100 sm:grid-cols-2">
                {activeStage.artifacts.map((artifact) => (
                  <li key={artifact} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-sky-300 to-indigo-400" />
                    <span>{artifact}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-indigo-300/30 bg-indigo-500/10 p-5 text-sm text-indigo-100">
              This stage feeds the next with structured context packets, ensuring no signal is lost between
              teams or tools.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

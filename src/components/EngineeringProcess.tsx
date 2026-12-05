import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Wrench,
} from 'lucide-react';
import { ENGINEERING_PROCESS } from '../data/process';

export function EngineeringProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ENGINEERING_PROCESS[activeIndex];
  const progressPercent = ((activeIndex + 1) / ENGINEERING_PROCESS.length) * 100;

  return (
    <section id="process" className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // Engineering Process · 01 → 09
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              From raw idea to production scale.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-zinc-400">
              Step {current.code} / 09
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous engineering step"
              className="flex h-9 w-9 items-center justify-center border border-white/[0.12] bg-zinc-950 text-zinc-300 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => Math.min(ENGINEERING_PROCESS.length - 1, prev + 1))
              }
              disabled={activeIndex === ENGINEERING_PROCESS.length - 1}
              aria-label="Next engineering step"
              className="flex h-9 w-9 items-center justify-center border border-white/[0.12] bg-zinc-950 text-zinc-300 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Connected 9-Step Interactive Rail */}
        <div className="border-b border-white/[0.08] bg-[#0c0c0f]">
          {/* Animated Progress Bar */}
          <div className="h-0.5 w-full bg-white/[0.06]">
            <div
              className="h-full bg-zinc-100 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-3 divide-x divide-y divide-white/[0.08] sm:grid-cols-5 lg:grid-cols-9 lg:divide-y-0">
            {ENGINEERING_PROCESS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-start px-3.5 py-4 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-50 text-zinc-950'
                      : isCompleted
                        ? 'bg-zinc-900/50 text-zinc-200 hover:bg-zinc-900'
                        : 'bg-transparent text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-zinc-950' : 'text-zinc-500'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive
                          ? 'bg-zinc-950'
                          : isCompleted
                            ? 'bg-emerald-400'
                            : 'bg-zinc-700'
                      }`}
                    />
                  </div>
                  <span className="mt-2 line-clamp-2 text-xs font-semibold leading-snug">
                    {item.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Architectural Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Step Narrative & Key Activities */}
          <div className="border-b border-white/[0.08] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="border border-white/15 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-200">
                STAGE {current.code}
              </span>
              <span className="border border-white/[0.08] bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                {current.phase} Phase
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-zinc-500" />
                {current.duration}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {current.summary}
            </p>

            <div className="mt-7">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                What Happens In This Stage
              </h4>
              <ul className="mt-3.5 space-y-3">
                {current.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-3 border border-white/[0.06] bg-zinc-950/70 px-4 py-3 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Deliverables, Tooling & All-Step Quick Map */}
          <div className="flex flex-col justify-between bg-[#0c0c0f]/50 p-6 sm:p-10 lg:col-span-5">
            <div className="space-y-7">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Client Deliverables</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {current.deliverables.map((deliverable) => (
                    <div
                      key={deliverable}
                      className="flex items-center justify-between border border-white/[0.08] bg-[#09090b] px-4 py-2.5 text-xs font-medium text-zinc-200"
                    >
                      <span>{deliverable}</span>
                      <span className="font-mono text-[10px] text-emerald-400">INCLUDED</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Tooling &amp; Standards</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/[0.1] bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Workflow Cycle Summary */}
            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Workflow Transparency</span>
                <span className="font-mono text-zinc-200">Weekly Milestone Demos</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                Every stage concludes with a staging preview or sign-off checkpoint so you always
                have full visibility before moving to the next phase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

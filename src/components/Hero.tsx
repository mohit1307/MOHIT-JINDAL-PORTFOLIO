import { ArrowRight, CheckCircle2, Code2, FileDown, Sparkles, Terminal } from 'lucide-react';

interface HeroProps {
  onHireClick: () => void;
  onViewProjects: () => void;
  onOpenResume: () => void;
}

const IDENTITY_TAGS = ['Developer', 'Problem Solver', 'AI Enthusiast'];

const PROFILE_METRICS = [
  { label: 'Degree Track', value: 'B.Tech', sub: 'CSE (AI) · 2023–2027' },
  { label: 'Core Focus', value: 'Backend', sub: 'APIs, SQL & Full-Stack' },
  { label: 'Experience', value: '2 Roles', sub: 'TechyCodex & SkillCraft' },
  { label: 'Packages From', value: '$499', sub: 'Transparent USD billing' },
];

export function Hero({ onHireClick, onViewProjects, onOpenResume }: HeroProps) {
  return (
    <section id="top" className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Top Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0c0f] px-5 py-3 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <Terminal className="h-3.5 w-3.5 text-zinc-400" />
              mohit-jindal.dev
            </span>
            <span className="text-zinc-600">/</span>
            <span>Full-Stack Developer · Backend Engineering · AI &amp; Automation</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>B.Tech CSE (AI) · 2023–2027 · India</span>
          </div>
        </div>

        {/* Main 2-Column Architectural Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Mohit Jindal Identity & CTAs */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {IDENTITY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 border border-white/[0.1] bg-zinc-900/70 px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    <Sparkles className="h-3 w-3 text-zinc-400" />
                    {tag}
                  </span>
                ))}
              </div>

              <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Mohit Jindal — Software &amp; AI Systems Builder
              </p>

              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
                Building practical software solutions through clean code, thoughtful engineering,
                and intelligent automation.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                I build practical digital experiences and software applications by combining frontend
                development, backend engineering, and emerging AI technologies. Currently pursuing a{' '}
                <span className="font-medium text-zinc-200">
                  B.Tech in CSE (Artificial Intelligence)
                </span>
                , focused on strong software engineering fundamentals, scalable backends, and
                agentic automation.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="inline-flex items-center gap-2 bg-zinc-50 px-5 py-3 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98] sm:text-sm cursor-pointer"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Explore My Work</span>
                </button>

                <button
                  type="button"
                  onClick={onHireClick}
                  className="inline-flex items-center gap-2 border border-white/15 bg-zinc-950 px-5 py-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:bg-zinc-900 hover:text-white sm:text-sm cursor-pointer"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 border border-white/[0.1] bg-zinc-900/60 px-4 py-3 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white sm:text-sm cursor-pointer"
                >
                  <FileDown className="h-4 w-4 text-zinc-400" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>

            {/* Engineering Grounding Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Software Foundations First
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Backend &amp; Database Focus
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                AI Agents &amp; Workflow Automation
              </span>
            </div>
          </div>

          {/* Right Column: Engineering Profile & Telemetry */}
          <div className="flex flex-col justify-between bg-[#0c0c0f]/60 lg:col-span-5">
            <div className="border-b border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  Engineering Profile
                </span>
                <span className="border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                  ACTIVE BUILDER
                </span>
              </div>

              <div className="mt-5 border border-white/[0.09] bg-[#09090b] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    mohit.profile / roadmap.json
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>University</span>
                    <span className="text-zinc-100">OSGU Hisar (2023–27)</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Frontend Stack</span>
                    <span className="text-zinc-100">HTML5 · CSS3 · JS · React</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Backend (Active)</span>
                    <span className="text-zinc-100">Node · Express · PostgreSQL</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Long-Term Direction</span>
                    <span className="text-emerald-400">AI &amp; Agentic Systems</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2x2 Metric Grid */}
            <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.08]">
              {PROFILE_METRICS.map((metric) => (
                <div key={metric.label} className="p-5 transition-colors hover:bg-white/[0.02]">
                  <div className="font-display text-2xl font-bold text-zinc-50 sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-300">{metric.label}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-500">{metric.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

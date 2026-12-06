import { ArrowRight, Bug, Code2, Cpu, Layers, MessageSquareCode, ShieldCheck } from 'lucide-react';
import { RevealBlock } from './MotionPrimitives';

interface WhyChooseMeSectionProps {
  onHireClick: () => void;
}

const REASONS = [
  {
    code: '01',
    icon: Code2,
    title: 'Software Foundations First',
    tag: 'Architecture & Logic',
    description:
      'Strong focus on core web fundamentals, Data Structures, REST APIs, and database design—solving real problems cleanly instead of stitching fragile templates.',
  },
  {
    code: '02',
    icon: Layers,
    title: 'Clean, Maintainable Codebase',
    tag: 'Modular Engineering',
    description:
      'Readable TypeScript and React components, structured backend routes, and documented schemas so your product remains easy to scale and hand over.',
  },
  {
    code: '03',
    icon: Cpu,
    title: 'Practical AI & Automation',
    tag: 'LLMs & Workflows',
    description:
      'Thoughtful integration of LLMs, tool calling, RAG, and workflow automation where it genuinely reduces manual effort and improves user productivity.',
  },
  {
    code: '04',
    icon: MessageSquareCode,
    title: 'Direct 1-on-1 Collaboration',
    tag: 'Zero Middlemen',
    description:
      'You work directly with the engineer building your software—clear trade-off discussions, transparent progress updates, and fast turnaround.',
  },
  {
    code: '05',
    icon: Bug,
    title: 'Systematic Debugging & QA',
    tag: 'Reliability',
    description:
      'Methodical root-cause debugging across APIs, authentication, databases, and responsive layouts across mobile, tablet, and desktop before launch.',
  },
  {
    code: '06',
    icon: ShieldCheck,
    title: 'Transparent USD Scope & Delivery',
    tag: 'Clear Milestones',
    description:
      'Fixed-scope USD packages or tailored milestone quotations with clear deliverables from requirement analysis through deployment and support.',
  },
];

export function WhyChooseMeSection({ onHireClick }: WhyChooseMeSectionProps) {
  return (
    <section id="why-choose-me" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Architectural Summary & CTA */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-8 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                // Value Proposition
              </span>

              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-zinc-50 sm:text-3xl">
                Why choose me for your next project
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                I combine full-stack web engineering, UI/UX sensibility, and practical AI
                automation with an engineering-first mindset—focused on building software that
                works reliably in the real world.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="border border-white/[0.08] bg-[#0c0c0f] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-400">Working Principle</span>
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    01 → 09 Process
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Understand the problem before writing code, communicate clearly, and ship clean,
                  tested builds on schedule.
                </p>
              </div>

              <button
                type="button"
                onClick={onHireClick}
                className="inline-flex w-full items-center justify-between bg-zinc-50 px-4 py-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: 2-Column Bordered Advantage Cards */}
          <div className="grid grid-cols-1 gap-4 bg-[#09090b] p-6 sm:grid-cols-2 sm:p-8 lg:col-span-8">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <article
                  key={reason.code}
                  className="group flex flex-col justify-between border border-white/[0.09] bg-[#0c0c10] p-5 transition-colors hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-bold text-zinc-500">
                        {reason.code}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-300 transition-colors group-hover:border-white/25 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-zinc-50">
                      {reason.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {reason.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/[0.06] pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {reason.tag}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}

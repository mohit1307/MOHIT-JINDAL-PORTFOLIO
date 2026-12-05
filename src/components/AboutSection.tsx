import { CheckCircle2, Compass, Cpu } from 'lucide-react';
import { ABOUT_INTERESTS, DEVELOPMENT_PHILOSOPHY } from '../data/profile';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // About Me &amp; Engineering Philosophy
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Beyond the UI — systems, logic, and practical software.
            </h2>
          </div>
          <span className="border border-white/[0.1] bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-400">
            Learn · Build · Debug · Iterate
          </span>
        </div>

        {/* 2-Column About + Development Philosophy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Background & Core Interests */}
          <div className="border-b border-white/[0.08] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              <Compass className="h-3.5 w-3.5" />
              <span>Background &amp; Direction</span>
            </div>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              <p>
                I am interested in understanding how software works beyond the user interface—from
                designing responsive layouts to developing backend logic, managing databases,
                building APIs, and integrating intelligent automation.
              </p>
              <p className="text-zinc-400">
                My current focus is backend development, problem-solving, database management, and
                full-stack application development. I am also exploring AI-powered applications and
                agentic systems that can automate real-world workflows.
              </p>
              <p className="text-zinc-400">
                I believe in learning by building, experimenting, debugging, and continuously
                improving my engineering skills.
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Core Technical Interests
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {ABOUT_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="border border-white/[0.09] bg-[#0c0c10] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Development Philosophy */}
          <div className="flex flex-col justify-between bg-[#0c0c0f]/60 p-6 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                <Cpu className="h-3.5 w-3.5" />
                <span>My Development Philosophy</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                I don&apos;t want to build applications just to demonstrate technologies. I want to
                understand real problems, design practical solutions, and develop software that
                people can genuinely use.
              </p>

              <ul className="mt-6 space-y-2.5">
                {DEVELOPMENT_PHILOSOPHY.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-2.5 border border-white/[0.07] bg-[#09090b] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

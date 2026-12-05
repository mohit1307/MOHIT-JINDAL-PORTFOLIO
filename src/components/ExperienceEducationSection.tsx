import { ArrowRight, Award, Briefcase, GraduationCap, Rocket } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  LEARNING_PRIORITIES,
} from '../data/profile';

export function ExperienceEducationSection() {
  return (
    <section id="experience" className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // Experience, Education &amp; Learning Journey
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Grounded foundations &amp; continuous engineering growth.
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            AI Engineering → Agentic Systems → Cloud &amp; Distributed Systems
          </span>
        </div>

        {/* Row 1: Experience (2 Cards) + Education */}
        <div className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-12">
          {/* Experience Column */}
          <div className="border-b border-white/[0.08] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experience &amp; Internships</span>
            </div>

            <div className="mt-5 space-y-4">
              {EXPERIENCE_ITEMS.map((exp) => (
                <article
                  key={exp.id}
                  className="border border-white/[0.09] bg-[#0c0c10] p-5 transition-colors hover:border-white/25"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-zinc-50">
                        {exp.organization}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-zinc-300">{exp.role}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="border border-white/[0.1] bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                        {exp.period}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs text-zinc-300">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Education + Learning Journey */}
          <div className="flex flex-col justify-between bg-[#0c0c0f]/50 lg:col-span-5">
            {/* Education Block */}
            <div className="border-b border-white/[0.08] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>

              <div className="mt-4 border border-white/[0.1] bg-[#09090b] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                    {EDUCATION.period}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">{EDUCATION.location}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-zinc-50">
                  {EDUCATION.university}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-200">{EDUCATION.degree}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {EDUCATION.specialization}
                </p>
              </div>
            </div>

            {/* Current Learning Focus Block */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                <Rocket className="h-3.5 w-3.5" />
                <span>My Current Learning Focus</span>
              </div>

              <ol className="mt-4 space-y-2">
                {LEARNING_PRIORITIES.map((priority, idx) => (
                  <li
                    key={priority}
                    className="flex items-center gap-3 border border-white/[0.07] bg-[#09090b] px-3.5 py-2 text-xs text-zinc-300"
                  >
                    <span className="font-mono text-[11px] font-bold text-zinc-500">
                      0{idx + 1}
                    </span>
                    <span>{priority}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex flex-wrap items-center gap-2 border border-white/[0.09] bg-zinc-950 px-3.5 py-2.5 font-mono text-[11px] text-zinc-300">
                <span className="text-zinc-500">Direction:</span>
                <span>AI Engineering</span>
                <ArrowRight className="h-3 w-3 text-zinc-500" />
                <span>Agentic Systems</span>
                <ArrowRight className="h-3 w-3 text-zinc-500" />
                <span className="text-emerald-400">Cloud &amp; Distributed Systems</span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Achievements Grid */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.code} className="bg-[#09090b] p-5 transition-colors hover:bg-white/[0.02]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-zinc-500">{item.code}</span>
                <Award className="h-4 w-4 text-zinc-400" />
              </div>
              <h4 className="mt-3 font-display text-sm font-bold text-zinc-100">{item.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

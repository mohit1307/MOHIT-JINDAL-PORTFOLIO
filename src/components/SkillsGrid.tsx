import { useState } from 'react';
import { Lock } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';
import { TechIcon } from './TechIcon';

export function SkillsGrid() {
  const [serverOk, setServerOk] = useState(false);

  return (
    <section id="skills" className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Reference 1 Centered SKILLS... Header Row */}
        <div className="flex flex-col items-center justify-between gap-2 border-b border-white/[0.08] px-6 py-6 sm:flex-row sm:px-10">
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            // Technical Skills &amp; Stack
          </span>
          <h2 className="font-display text-xl font-bold tracking-[0.14em] text-zinc-100 uppercase sm:text-2xl">
            SKILLS...
          </h2>
          <div className="flex items-center gap-3 font-mono text-[10px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Demonstrated
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Currently Learning
            </span>
          </div>
        </div>

        {/* Reference 1 Split Bento Grid */}
        <div className="grid grid-cols-1 border-b border-white/[0.08] lg:grid-cols-12">
          {/* Left Panel: "Total control over Full Stack Technologies." + 127.0.0.1 Widget */}
          <div className="flex flex-col items-center justify-center border-b border-white/[0.08] bg-[#0a0a0c] p-8 text-center lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10">
            <h3 className="max-w-[240px] font-display text-lg font-bold leading-snug text-zinc-100">
              Total control over Full Stack Technologies.
            </h3>

            {/* Interactive 127.0.0.1 Mini Browser Graphic */}
            <button
              type="button"
              onClick={() => setServerOk((prev) => !prev)}
              title="Click to toggle localhost status"
              className="group mt-7 w-full max-w-[220px] border border-white/[0.12] bg-[#0d0d11] text-left transition-all hover:border-white/30 cursor-pointer"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1 rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  <Lock className="h-2.5 w-2.5" />
                  <span>127.0.0.1</span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center py-7">
                <span
                  className={`font-display text-2xl font-bold tracking-wider transition-colors ${
                    serverOk ? 'text-emerald-400' : 'text-zinc-200'
                  }`}
                >
                  {serverOk ? '200 OK' : '404'}
                </span>
                <span className="mt-1.5 h-0.5 w-8 bg-zinc-700 transition-colors group-hover:bg-zinc-400" />
                <span className="mt-2 font-mono text-[10px] text-zinc-500">
                  {serverOk ? 'Backend & AI Online' : 'Click to run server'}
                </span>
              </div>
            </button>
          </div>

          {/* Right Panel: 3x5 Bordered Tech Cells */}
          <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.08] sm:grid-cols-3 lg:col-span-8">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="group flex items-center justify-center gap-2.5 px-4 py-6 transition-colors hover:bg-white/[0.03]"
              >
                <TechIcon iconKey={skill.iconKey} />
                <span className="text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
                  {skill.name}
                </span>
                {skill.learning && (
                  <span className="border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-amber-300">
                    Learning
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 6 Detailed Skill Domain Matrices (Demonstrated vs Learning Clearly Separated) */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.id} className="bg-[#09090b] p-6 transition-colors hover:bg-[#0c0c10]">
              <h3 className="font-display text-sm font-bold tracking-tight text-zinc-100">
                {group.title}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] ${
                      item.learning
                        ? 'border-amber-400/25 bg-amber-400/[0.07] text-amber-200'
                        : 'border-white/[0.09] bg-zinc-950 text-zinc-300'
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.learning && (
                      <span className="text-[9px] uppercase tracking-wider text-amber-400">
                        · learning
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

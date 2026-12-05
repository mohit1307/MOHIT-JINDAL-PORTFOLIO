import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Folder } from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { RevealBlock } from './MotionPrimitives';
import { GithubIcon } from './TechIcon';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  categories: string[];
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const STATUS_STYLE: Record<ProjectItem['status'], string> = {
  'In Development': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  Planned: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  Shipped: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
};

export function ProjectShowcase({
  projects,
  categories,
  onOpenCaseStudy,
}: ProjectShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Header Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-b border-white/[0.08] px-6 py-10 sm:px-10 lg:flex-row">
          <div className="text-center lg:text-left">
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // Featured Projects &amp; Planned Builds
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[0.06em] text-zinc-50 uppercase sm:text-3xl">
              PROJECTS
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-center gap-1.5"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                    active
                      ? 'border-zinc-100 bg-zinc-50 font-semibold text-zinc-950'
                      : 'border-white/[0.1] bg-zinc-950 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference 1 + Reference 4 Unified 3-Column Project Grid */}
        <div className="grid grid-cols-1 gap-px bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between bg-[#09090b] p-6 transition-colors hover:bg-[#0d0d11]"
            >
              <div>
                {/* Reference 4 Action Header: Folder + Status + GitHub + Live Demo */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-400">
                    <Folder className="h-4 w-4 text-zinc-300" />
                    <span>{project.index}</span>
                    <span
                      className={`border px-1.5 py-0.5 text-[9px] uppercase tracking-wider ${STATUS_STYLE[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      title="GitHub Repository"
                      className="flex h-8 w-8 items-center justify-center border border-white/[0.08] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      title="Live Demo"
                      className="flex h-8 w-8 items-center justify-center border border-white/[0.08] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Title & Overview */}
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-zinc-50 transition-colors group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-zinc-500">{project.subtitle}</p>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {project.overview}
                </p>

                {/* Reference 1 Embedded Screenshot Preview */}
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="mt-5 block w-full overflow-hidden border border-white/[0.09] bg-zinc-950 text-left transition-all group-hover:border-white/25 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              {/* Bottom Technologies + Case Study Trigger */}
              <div className="mt-5 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/[0.08] bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-white cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-zinc-200"
                    >
                      Demo
                    </a>
                    <span>/</span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-zinc-200"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
}

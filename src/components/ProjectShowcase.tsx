import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Folder, Play } from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { RevealBlock } from './MotionPrimitives';
import { GithubIcon } from './TechIcon';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  categories: string[];
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const STATUS_STYLE: Record<ProjectItem['status'], string> = {
  Live: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'Client Work': 'border-violet-400/30 bg-violet-400/10 text-violet-300',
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
              // Featured Projects &amp; Client Builds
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

        {/* 3-Column Architectural Project Grid */}
        <div className="grid grid-cols-1 gap-px bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isVideo = project.mediaType === 'video' && Boolean(project.videoUrl);
            const isKeepDesign = project.id === 'excel-analytics-platform' || project.id === 'staygrid';

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between bg-[#09090b] p-6 transition-colors hover:bg-[#0d0d11]"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-400">
                      <Folder className="h-4 w-4 text-zinc-300" />
                      <span>{project.index}</span>
                      <span
                        className={`border px-1.5 py-0.5 text-[9px] uppercase tracking-wider ${
                          STATUS_STYLE[project.status] ?? STATUS_STYLE.Shipped
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          title="GitHub Repository"
                          className="flex h-8 w-8 items-center justify-center border border-white/[0.08] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live website`}
                          title={project.primaryCtaLabel ?? 'Visit Live Website'}
                          className="flex h-8 w-8 items-center justify-center border border-white/[0.08] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {isVideo && project.videoUrl && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project)}
                          aria-label={`Watch ${project.title} demo video`}
                          title="Watch Project Demo"
                          className="flex h-8 w-8 items-center justify-center border border-white/[0.08] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </button>
                      )}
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

                  {/* Embedded Screenshot or Video Frame Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    aria-label={
                      isVideo
                        ? `Watch demo video for ${project.title}`
                        : `Inspect ${project.title} details`
                    }
                    className="relative mt-5 block w-full overflow-hidden border border-white/[0.09] bg-zinc-950 text-left transition-all group-hover:border-white/25 cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} preview`}
                      loading="lazy"
                      className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                        <span className="inline-flex items-center gap-1.5 border border-white/25 bg-zinc-950/90 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-100 backdrop-blur-sm">
                          <Play className="h-3 w-3 fill-current" />
                          <span>Video Demo</span>
                        </span>
                      </div>
                    )}
                  </button>
                </div>

                {/* Bottom Technologies + Action Buttons */}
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

                  {isKeepDesign ? (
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
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-zinc-200"
                          >
                            Demo
                          </a>
                        )}
                        {project.liveUrl && project.githubUrl && <span>/</span>}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-zinc-200"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5">
                      {isVideo ? (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project)}
                          className="inline-flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>{project.primaryCtaLabel ?? 'Watch Project Demo'}</span>
                        </button>
                      ) : (
                        project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>{project.primaryCtaLabel ?? 'Live Demo'}</span>
                          </a>
                        )
                      )}

                      <div className="flex items-center gap-2.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-white/[0.12] bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                          >
                            <GithubIcon className="h-3 w-3" />
                            <span>GitHub Repository</span>
                          </a>
                        )}
                        {isVideo && project.videoUrl && (
                          <a
                            href={project.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
                          >
                            <span>YouTube</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </RevealBlock>
    </section>
  );
}

import { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderKanban,
  Play,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { GithubIcon } from './TechIcon';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export function CaseStudyModal({ project, onClose, onInquireSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isVideoModal = project.mediaType === 'video' && Boolean(project.youtubeId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#09090b] text-zinc-100 shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#09090b]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
            <FolderKanban className="h-4 w-4 text-zinc-300" />
            <span>
              {isVideoModal ? 'PROJECT DEMO' : 'PROJECT'} {project.index}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200">{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media Section: Embedded YouTube Player OR Screenshot */}
        <div className="border-b border-white/[0.08] bg-zinc-950 p-4 sm:p-6">
          {isVideoModal && project.youtubeId ? (
            <div className="overflow-hidden border border-white/[0.08] bg-black">
              <div className="aspect-video w-full">
                <iframe
                  title={`${project.title} Demo Video`}
                  src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&playsinline=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="overflow-hidden border border-white/[0.08] bg-zinc-900">
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} interface preview`}
                className="aspect-video w-full object-cover object-top"
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 id="case-study-title" className="font-display text-2xl font-bold text-zinc-50">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{project.primaryCtaLabel ?? 'Live Demo'}</span>
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Open on YouTube</span>
                </a>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.overview}</p>

          {/* Optional Case Study Details (preserved for Projects 3 & 4) */}
          {project.caseStudy && (
            <>
              <div className="mt-6 grid grid-cols-2 divide-x divide-white/[0.08] border border-white/[0.08] bg-[#0c0c0f]">
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Client Profile
                  </span>
                  <p className="mt-1 text-xs font-medium text-zinc-200">
                    {project.caseStudy.clientType}
                  </p>
                </div>
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Delivery Timeline
                  </span>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200">
                    <Clock className="h-3.5 w-3.5 text-zinc-400" />
                    {project.caseStudy.timeline}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 divide-x divide-white/[0.08] border border-white/[0.08]">
                {project.caseStudy.outcomes.map((outcome) => (
                  <div key={outcome.label} className="p-4 text-center">
                    <div className="font-display text-lg font-bold text-zinc-50 sm:text-xl">
                      {outcome.value}
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-400">{outcome.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="border border-white/[0.08] bg-[#0c0c0f] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.challenge}
                  </p>
                </div>
                <div className="border border-white/[0.08] bg-[#0c0c0f] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Engineered Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Architecture Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.architecture.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Verified Project Highlights (for Projects 1, 2, 5, 6) */}
          {!project.caseStudy && project.highlights && project.highlights.length > 0 && (
            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Key Highlights &amp; Features
              </h4>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack + CTA */}
          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/[0.1] bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireSimilar(project.title);
              }}
              className="inline-flex shrink-0 items-center gap-2 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer"
            >
              <span>Inquire About Similar Build</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

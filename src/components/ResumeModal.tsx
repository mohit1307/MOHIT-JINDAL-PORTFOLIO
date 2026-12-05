import { useEffect } from 'react';
import { Download, Mail, MapPin, Printer, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE_ITEMS, LEARNING_PRIORITIES } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTextResume = () => {
    const resumeText = [
      'MOHIT JINDAL',
      'Full-Stack Developer | Backend Engineering | AI & Automation',
      'Location: India | Email: mohitjindal.dev@gmail.com',
      '',
      'EDUCATION',
      `${EDUCATION.degree} — ${EDUCATION.specialization}`,
      `${EDUCATION.university} (${EDUCATION.period})`,
      '',
      'EXPERIENCE',
      ...EXPERIENCE_ITEMS.map(
        (exp) => `- ${exp.organization} | ${exp.role} (${exp.period})\n  ${exp.summary}`,
      ),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) =>
          `- ${cat.title}: ${cat.items
            .map((i) => (i.learning ? `${i.name} (learning)` : i.name))
            .join(', ')}`,
      ),
      '',
      'FEATURED PROJECTS',
      ...PROJECTS.slice(0, 3).map(
        (proj) =>
          `- ${proj.title} [${proj.status}] (${proj.technologies.join(', ')})\n  ${proj.overview}`,
      ),
      '',
      'CURRENT LEARNING FOCUS',
      ...LEARNING_PRIORITIES.map((p, idx) => `${idx + 1}. ${p}`),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mohit-Jindal-Resume.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#09090b] text-zinc-100 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#09090b]/95 px-6 py-4 backdrop-blur-md">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Resume Preview — Mohit Jindal
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-white/[0.12] bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="border-b border-white/[0.08] pb-5">
            <h3 id="resume-modal-title" className="font-display text-2xl font-bold text-zinc-50">
              Mohit Jindal
            </h3>
            <p className="mt-1 text-sm text-zinc-300">
              Full-Stack Developer | Backend Engineering | AI &amp; Automation
            </p>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> mohitjindal.dev@gmail.com
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Education
            </h4>
            <div className="mt-2 border border-white/[0.08] bg-[#0c0c10] p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold text-zinc-100">{EDUCATION.university}</span>
                <span className="font-mono text-xs text-zinc-400">{EDUCATION.period}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-300">
                {EDUCATION.degree} — {EDUCATION.specialization}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Experience
            </h4>
            <div className="mt-2 space-y-3">
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.id} className="border border-white/[0.08] bg-[#0c0c10] p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-zinc-100">
                      {exp.organization} — {exp.role}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Technical Skills
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="border border-white/[0.08] bg-[#0c0c10] p-3.5">
                  <div className="text-xs font-semibold text-zinc-100">{cat.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {cat.items
                      .map((item) => (item.learning ? `${item.name} (learning)` : item.name))
                      .join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon } from './TechIcon';

export function Footer() {
  return (
    <footer className="bg-[#09090b]">
      <div className="mx-auto max-w-6xl border-x border-white/[0.08] px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-white/15 bg-zinc-900 font-mono text-xs font-bold text-zinc-50">
                MJ
              </span>
              <span className="font-display text-base font-bold text-zinc-100">
                Mohit Jindal — Full-Stack Developer &amp; AI Automation
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-zinc-500">
              B.Tech CSE (Artificial Intelligence) · Building practical software solutions through
              clean code, backend engineering, and intelligent automation.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
              <a href="#about" className="transition-colors hover:text-zinc-100">
                About
              </a>
              <a href="#skills" className="transition-colors hover:text-zinc-100">
                Skills
              </a>
              <a href="#projects" className="transition-colors hover:text-zinc-100">
                Projects
              </a>
              <a href="#experience" className="transition-colors hover:text-zinc-100">
                Experience
              </a>
              <a href="#pricing" className="transition-colors hover:text-zinc-100">
                Pricing
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 font-semibold text-zinc-100 hover:underline"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/mohitjindal-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://linkedin.com/in/mohitjindal-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://instagram.com/mohitjindal.dev"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://facebook.com/mohitjindal.dev"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <span>&copy; 2026 Mohit Jindal. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span>India · Full-Stack Engineering · USD Pricing</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

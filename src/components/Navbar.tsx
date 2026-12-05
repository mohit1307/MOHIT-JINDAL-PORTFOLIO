import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onHireClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onHireClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between border-x border-white/[0.08] px-5 sm:px-8">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-zinc-50"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-white/15 bg-zinc-900 font-mono text-xs font-bold text-zinc-50 transition-colors group-hover:border-white/40 group-hover:bg-zinc-50 group-hover:text-zinc-950">
            MJ
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-zinc-50">
              Mohit Jindal
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Full-Stack &amp; AI
            </span>
          </div>
        </a>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-zinc-950/80 p-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 border border-white/[0.08] bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-400 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Work</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onHireClick();
            }}
            className="inline-flex items-center gap-1.5 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98] cursor-pointer"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-300 transition-colors hover:border-white/25 hover:text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090b] md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col divide-y divide-white/[0.06] border-x border-white/[0.08]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between px-6 py-3.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

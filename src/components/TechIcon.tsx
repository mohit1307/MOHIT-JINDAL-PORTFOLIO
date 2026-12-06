interface BrandIconProps {
  className?: string;
}

export function GithubIcon({ className = 'h-4 w-4' }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'h-4 w-4' }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function YoutubeIcon({ className = 'h-4 w-4' }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface TechIconProps {
  iconKey: string;
}

export function TechIcon({ iconKey }: TechIconProps) {
  switch (iconKey) {
    case 'html':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#e34f26]/15 font-mono text-[10px] font-bold text-[#e34f26]">
          5
        </span>
      );
    case 'css':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#1572b6]/15 font-mono text-[10px] font-bold text-[#38bdf8]">
          3
        </span>
      );
    case 'javascript':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#f7df1e] font-mono text-[10px] font-extrabold text-zinc-950">
          JS
        </span>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#61dafb]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-zinc-950 font-display text-[11px] font-bold text-white">
          N
        </span>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#38bdf8]" fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.16 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.16 9.5 12 7 12z" />
        </svg>
      );
    case 'threejs':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-zinc-200" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polygon points="12,3 21,19 3,19" />
          <polygon points="12,9 16,17 8,17" />
        </svg>
      );
    case 'nodejs':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#339933]/20 font-mono text-[10px] font-bold text-[#68d391]">
          JS
        </span>
      );
    case 'express':
      return (
        <span className="flex h-6 w-6 items-center justify-center font-mono text-xs font-bold text-zinc-300">
          ex
        </span>
      );
    case 'socketio':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-zinc-100" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M13 7l-4 5h4l-2 5 5-6h-4l1-4z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'reactnative':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#38bdf8]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#22c55e]" fill="currentColor">
          <path d="M12 2s5 5.3 5 10.7c0 3.7-2.2 6.6-4.4 8.2L12 22l-.6-1.1C9.2 19.3 7 16.4 7 12.7 7 7.3 12 2 12 2z" />
        </svg>
      );
    case 'python':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#3776ab]/20 font-mono text-[10px] font-bold text-[#60a5fa]">
          Py
        </span>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#f05032]" fill="currentColor">
          <path d="M21.6 11.2l-8.8-8.8a1.1 1.1 0 00-1.6 0L9.4 4.2l2.3 2.3a1.3 1.3 0 011.7 1.7l2.2 2.2a1.3 1.3 0 11-.8.8L12.7 9v5.7a1.3 1.3 0 11-1.1 0V8.9a1.3 1.3 0 01-.7-1.7L8.6 5 2.4 11.2a1.1 1.1 0 000 1.6l8.8 8.8a1.1 1.1 0 001.6 0l8.8-8.8a1.1 1.1 0 000-1.6z" />
        </svg>
      );
    case 'mysql':
      return (
        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#00758f]/20 font-mono text-[9px] font-bold text-[#38bdf8]">
          SQL
        </span>
      );
    default:
      return <span className="h-4 w-4 rounded-full bg-zinc-500" />;
  }
}

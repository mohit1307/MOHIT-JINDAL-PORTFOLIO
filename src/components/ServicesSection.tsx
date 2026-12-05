import { ArrowRight, Check, Code2, Cpu, Globe, Layers } from 'lucide-react';
import type { ServiceItem } from '../data/types';
import { RevealBlock } from './MotionPrimitives';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS: Record<string, typeof Code2> = {
  '01': Code2,
  '02': Globe,
  '03': Layers,
  '04': Cpu,
};

export function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // What I Do · Agency &amp; Engineering Services
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Tailored web solutions built for growth.
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Whether launching a startup MVP, refreshing a company website, or automating backend
            workflows with AI, every build prioritizes clean architecture and reliability.
          </p>
        </div>

        {/* 4-Column Architectural Service Grid */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.index] ?? Code2;

            return (
              <div
                key={service.id}
                className={`group flex flex-col justify-between p-6 transition-colors sm:p-7 ${
                  service.featured
                    ? 'bg-zinc-900/70 hover:bg-zinc-900'
                    : 'bg-[#09090b] hover:bg-white/[0.02]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-zinc-500">
                      {service.index}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                        service.featured
                          ? 'border-zinc-100 bg-zinc-50 text-zinc-950'
                          : 'border-white/[0.1] bg-zinc-900 text-zinc-300 group-hover:border-white/25 group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-6">
                    {service.featured && (
                      <span className="mb-2 inline-block border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                        Most Requested
                      </span>
                    )}
                    <h3 className="font-display text-lg font-bold text-zinc-50">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500">{service.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`mt-7 inline-flex w-full items-center justify-between border px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    service.featured
                      ? 'border-zinc-50 bg-zinc-50 text-zinc-950 hover:bg-zinc-200'
                      : 'border-white/[0.12] bg-zinc-950 text-zinc-200 hover:border-white/30 hover:bg-zinc-900'
                  }`}
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </RevealBlock>
    </section>
  );
}

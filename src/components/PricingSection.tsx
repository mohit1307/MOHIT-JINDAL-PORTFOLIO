import { ArrowRight, Check, Clock, Zap } from 'lucide-react';
import type { PricingTier } from '../data/types';
import { RevealBlock } from './MotionPrimitives';

interface PricingSectionProps {
  pricingPlans: PricingTier[];
  hourlyRateUsd?: number;
  onSelectPackage: (tier: PricingTier, budgetRange: string) => void;
}

export function PricingSection({
  pricingPlans,
  hourlyRateUsd = 35,
  onSelectPackage,
}: PricingSectionProps) {
  const mapTierToBudget = (tier: PricingTier) => {
    if (tier.priceUsd.includes('499')) return '$400 – $800';
    if (tier.priceUsd.includes('1,299')) return '$800 – $1,500';
    return '$2,500+';
  };

  return (
    <section id="pricing" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-10 sm:flex-row sm:items-end sm:px-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              // Website Development Pricing (USD)
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Clear packages. Zero hidden fees.
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Fixed-scope pricing in USD for fast launches, or custom milestone quotations for
            full-stack engineering.
          </p>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {pricingPlans.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between p-7 sm:p-8 ${
                tier.popular ? 'bg-zinc-900/75' : 'bg-[#09090b]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-zinc-50">{tier.name}</h3>
                  {tier.badge && (
                    <span className="border border-zinc-100/25 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-950">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-zinc-50">
                    {tier.priceUsd}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">USD</span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-500">
                  <span>{tier.billingNote}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <Clock className="h-3 w-3" />
                    {tier.deliveryTime}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{tier.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-6">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier, mapTierToBudget(tier))}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 border px-5 py-3 text-xs font-semibold transition-all cursor-pointer ${
                  tier.popular
                    ? 'border-zinc-50 bg-zinc-50 text-zinc-950 hover:bg-zinc-200'
                    : 'border-white/[0.14] bg-zinc-950 text-zinc-100 hover:border-white/35 hover:bg-zinc-900'
                }`}
              >
                <span>{tier.ctaText}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Compact Hourly / Bug Fix Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] bg-[#0c0c0f] px-6 py-5 sm:flex-row sm:items-center sm:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.12] bg-zinc-900 text-zinc-200">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-100">
                Need API debugging, deployment fixes, or custom quotations?
              </p>
              <p className="text-xs text-zinc-400">
                Flexible sprint support &amp; troubleshooting starting at{' '}
                <span className="font-mono font-semibold text-zinc-200">
                  ${hourlyRateUsd}/hr USD
                </span>
                .
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectPackage(
                {
                  id: 'custom-hourly',
                  name: 'Custom Quote / Hourly',
                  priceUsd: `$${hourlyRateUsd}/hr`,
                  billingNote: 'Hourly or Custom Proposal',
                  deliveryTime: 'Flexible',
                  description: '',
                  features: [],
                  ctaText: 'Request Custom Quote',
                },
                '$400 – $800',
              )
            }
            className="inline-flex shrink-0 items-center gap-1.5 border border-white/15 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </RevealBlock>
    </section>
  );
}

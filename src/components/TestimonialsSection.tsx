import { ExternalLink, Quote, Star } from 'lucide-react';
import type { TestimonialItem } from '../data/types';
import { RevealBlock } from './MotionPrimitives';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section id="reviews" className="border-b border-white/[0.08]">
      <RevealBlock className="mx-auto max-w-6xl border-x border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Reference 1 Left Column: Oversized Quote + Heading */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-8 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center border border-white/[0.1] bg-zinc-950 text-zinc-100">
                <Quote className="h-6 w-6 fill-current" />
              </div>

              <h2 className="mt-6 font-display text-2xl font-bold leading-snug text-zinc-50 sm:text-3xl">
                What our clients say about us
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Verified feedback from founders, developers, and businesses across France, the UK,
                the US, Canada, and India.
              </p>
            </div>

            <div className="mt-8 border border-white/[0.08] bg-[#0c0c0f] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-400">Aggregate Rating</span>
                <span className="font-mono text-xs font-bold text-amber-400">4.9 / 5.0</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-amber-400" />
                ))}
                <span className="ml-2 text-xs text-zinc-400">100% On-Time Delivery</span>
              </div>
            </div>
          </div>

          {/* Reference 1 Right Column: 2-Column Client Review Cards */}
          <div className="grid grid-cols-1 gap-4 bg-[#09090b] p-6 sm:grid-cols-2 sm:p-8 lg:col-span-8">
            {testimonials.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-white/[0.09] bg-[#0c0c10] p-5 transition-colors hover:border-white/25"
              >
                <div>
                  {/* Reviewer Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${review.avatarBg}`}
                      >
                        {review.initials}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-zinc-100">
                          {review.username}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                          <span>{review.flag}</span>
                          <span>{review.country}</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={review.verifiedUrl}
                      aria-label={`Inquire about ${review.projectTag}`}
                      className="text-zinc-500 transition-colors hover:text-zinc-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Star Rating */}
                  <div className="mt-3.5 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-1.5 font-mono text-xs font-semibold text-zinc-200">
                      {review.rating}
                    </span>
                  </div>

                  {/* Review Quote */}
                  <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Project: {review.projectTag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}

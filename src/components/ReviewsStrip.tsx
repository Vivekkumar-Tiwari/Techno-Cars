import { useRef } from 'react';
import { FiExternalLink, FiStar } from 'react-icons/fi';
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEWS } from '../data';
import { UiIcon } from './UiIcons';

export function ReviewsStrip() {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 300), behavior: 'smooth' });
  };

  return (
    <section
      id="reviews"
      data-name="Google Reviews Strip"
      className="surface-black-carbon border-t border-[#262626] py-16 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#383838] bg-[#171717] px-3.5 py-1.5 transition-colors hover:border-[var(--color-gold-rich)]"
            >
              <span className="text-[12px] font-bold tracking-tight">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>
              <span className="flex items-center gap-0.5 text-[#FBBC05]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} className="h-3.5 w-3.5 fill-[#FBBC05]" />
                ))}
              </span>
              <span className="text-[12px] font-medium text-[var(--color-gold-cream)]">5.0 Customer Rating</span>
              <FiExternalLink className="h-3 w-3 text-[var(--color-gold-soft)]" />
            </a>
            <h2 className="text-style-section-heading mt-3">What Our Customers Say</h2>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3" data-name="Reviews / Arrows">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#2E2E2E] bg-[#171717] px-4 py-2 text-[12px] font-medium text-[var(--color-gold-cream)] transition-colors hover:border-[var(--color-gold-rich)] sm:inline-flex"
            >
              <span>See All Google Reviews</span>
              <FiExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              aria-label="Scroll reviews left"
              onClick={() => scrollStrip(-1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Scroll reviews right"
              onClick={() => scrollStrip(1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-right" />
            </button>
          </div>
        </div>

        {/* Text-only Google Review cards (clicking opens Techno Cars' Google profile) */}
        <div
          ref={stripRef}
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:-mx-0 lg:mt-12 lg:scroll-pl-0 lg:gap-6 lg:px-0"
        >
          {GOOGLE_REVIEWS.map((review) => (
            <a
              key={review.id}
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover-glow surface-card group flex w-[290px] shrink-0 snap-start flex-col justify-between rounded-[24px] p-6 sm:w-[360px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#FBBC05]" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <FiStar key={idx} className="h-4 w-4 fill-[#FBBC05]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-grey-mid)] transition-colors group-hover:text-[var(--color-gold-soft)]">
                    <span>Google Review</span>
                    <FiExternalLink className="h-3 w-3" />
                  </span>
                </div>

                <p className="text-style-body mt-4 !text-[14px] !leading-[24px] text-[var(--color-grey-light)]">
                  “{review.text}”
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#262626] pt-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold-deep)] bg-[#1B1B1B] text-[12px] font-semibold text-[var(--color-gold-cream)]">
                    {review.initials}
                  </span>
                  <div>
                    <div className="text-[14px] font-medium text-white">{review.author}</div>
                    <div className="text-[11px] text-[var(--color-grey-mid)]">
                      {review.carBought ? `${review.carBought} · ` : ''}
                      {review.date}
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

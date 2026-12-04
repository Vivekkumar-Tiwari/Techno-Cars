import { useRef, useState } from 'react';
import { CAR_UPDATES, UPDATE_TABS, type UpdateTab } from '../data';
import { UiIcon } from './UiIcons';

export function LatestUpdates() {
  const [activeTab, setActiveTab] = useState<UpdateTab>('news');
  const stripRef = useRef<HTMLDivElement>(null);

  const items = CAR_UPDATES.filter((item) => item.tab === activeTab);

  const handleTabChange = (tab: UpdateTab) => {
    setActiveTab(tab);
    stripRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: 'smooth' });
  };

  return (
    <section
      id="updates"
      data-name="Latest Car Updates"
      className="surface-dark-cars border-t border-[#262626] py-16 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-style-section-heading">Latest Car Updates</h2>
          <div className="flex shrink-0 gap-1.5 sm:gap-2" data-name="Latest Updates / Arrows">
            <button
              type="button"
              aria-label="Scroll updates left"
              onClick={() => scrollStrip(-1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Scroll updates right"
              onClick={() => scrollStrip(1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-right" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Car update categories"
          className="mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#262626] sm:gap-10 lg:mt-8"
        >
          {UPDATE_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.key)}
                className={`relative shrink-0 pb-3 text-[14px] font-medium tracking-[0.04em] transition-colors sm:text-[15px] ${
                  isActive
                    ? 'text-[var(--color-gold-cream)]'
                    : 'text-[var(--color-grey-light)] hover:text-[var(--color-gold-soft)]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="gold-rule absolute right-0 bottom-0 left-0 h-[2px] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        <div
          ref={stripRef}
          data-name="Latest Updates / Strip"
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:-mx-0 lg:mt-10 lg:scroll-pl-0 lg:gap-6 lg:px-0"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="inventory-card surface-card flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] sm:w-[360px] lg:w-[390px]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                {item.tab === 'videos' && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-black/25"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold-soft)] bg-black/75 text-[var(--color-gold-cream)]">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" />
                      </svg>
                    </span>
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-style-card-title line-clamp-2 min-h-[52px] !text-[18px] !leading-[26px]">
                  {item.title}
                </h3>
                <div className="mt-3 flex items-center justify-between gap-2 text-[12px] tracking-[0.02em] text-[var(--color-gold-soft)]">
                  <span>By {item.author}</span>
                  <span>{item.date}</span>
                </div>
                <p className="text-style-bullet mt-3 line-clamp-2">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

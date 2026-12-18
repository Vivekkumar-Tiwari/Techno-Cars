import { useEffect, useRef, useState } from 'react';
import { FiExternalLink, FiX } from 'react-icons/fi';
import {
  CAR_UPDATES,
  UPDATE_TABS,
  type CarUpdate,
  type PublisherKey,
  type UpdateTab,
} from '../data';
import { UiIcon } from './UiIcons';

function PublisherLogoBadge({ publisher }: { publisher: PublisherKey }) {
  switch (publisher) {
    case 'indian-express':
      return (
        <div className="flex flex-col items-center text-center">
          <span className="font-serif text-[20px] font-bold tracking-tight text-white sm:text-[22px]">
            The Indian <span className="text-[#E11D48]">EXPRESS</span>
          </span>
          <span className="mt-1 text-[10px] tracking-[0.2em] text-[#9CA3AF] uppercase">
            Journalism of Courage
          </span>
        </div>
      );
    case 'zee-biz':
      return (
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4ED8] text-[15px] font-black text-white shadow">
            ZEE
          </span>
          <div className="text-left">
            <span className="block text-[18px] font-extrabold tracking-tight text-white">
              ZEE <span className="text-[#38BDF8]">BUSINESS</span>
            </span>
            <span className="block text-[10px] tracking-[0.14em] text-[#9CA3AF] uppercase">
              Policy &amp; Auto
            </span>
          </div>
        </div>
      );
    case 'ndtv-auto':
      return (
        <div className="flex items-center gap-2">
          <span className="rounded-[6px] bg-[#DC2626] px-2.5 py-1 text-[16px] font-black tracking-wider text-white">
            NDTV
          </span>
          <span className="text-[19px] font-bold tracking-wide text-white">AUTO</span>
        </div>
      );
    case 'hindustan-times':
      return (
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#0EA5E9] font-serif text-[14px] font-black text-white">
              ht
            </span>
            <span className="font-serif text-[19px] font-bold tracking-tight text-white">
              Hindustan Times
            </span>
          </div>
          <span className="mt-1 text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">
            Business &amp; Auto
          </span>
        </div>
      );
    case 'autocar-india':
      return (
        <div className="flex flex-col items-center text-center">
          <span className="text-[20px] font-black tracking-[0.06em] text-white uppercase sm:text-[22px]">
            AUTO<span className="text-[#EF4444]">CAR</span>
          </span>
          <span className="mt-0.5 text-[11px] font-semibold tracking-[0.26em] text-[#D1D5DB] uppercase">
            INDIA
          </span>
        </div>
      );
  }
}

export function LatestUpdates() {
  const [activeTab, setActiveTab] = useState<UpdateTab>('news');
  const [activeModalItem, setActiveModalItem] = useState<CarUpdate | null>(null);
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

  useEffect(() => {
    if (!activeModalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalItem(null);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [activeModalItem]);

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
          {items.map((item) => {
            // NEWS ARTICLE BOX CARD (Logo + Title + External Link)
            if (item.tab === 'news' && item.url) {
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inventory-card surface-card group flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] sm:w-[360px] lg:w-[390px]"
                >
                  <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-[#262626] bg-[radial-gradient(ellipse_at_top,rgba(199,134,97,0.16)_0%,rgba(17,17,17,1)_75%)] p-6">
                    {item.publisherTag && (
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-[#383838] bg-[#141414] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[var(--color-gold-soft)] uppercase">
                        {item.publisherTag}
                      </span>
                    )}
                    <span className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#141414] text-[var(--color-gold-cream)] transition-colors group-hover:border-[var(--color-gold-rich)]">
                      <FiExternalLink className="h-3.5 w-3.5" />
                    </span>

                    {item.publisherKey && <PublisherLogoBadge publisher={item.publisherKey} />}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="text-style-card-title line-clamp-2 min-h-[52px] !text-[18px] !leading-[26px]">
                        {item.title}
                      </h3>
                      <div className="mt-3 flex items-center justify-between gap-2 text-[12px] tracking-[0.02em] text-[var(--color-gold-soft)]">
                        <span>{item.author}</span>
                        <span>{item.date}</span>
                      </div>
                      <p className="text-style-bullet mt-3 line-clamp-2">{item.summary}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#262626] pt-3 text-[12px] font-medium text-[var(--color-gold-cream)]">
                      <span>Read Full Article</span>
                      <FiExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </a>
              );
            }

            // VIDEO REEL CARD (Hardcoded /assets/reel/reel-*.mp4)
            if (item.tab === 'videos' && item.videoUrl) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModalItem(item)}
                  className="inventory-card surface-card group flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] text-left sm:w-[360px] lg:w-[390px]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <video
                      src={item.videoUrl}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[var(--color-gold-deep)] bg-black/75 px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--color-gold-cream)] uppercase">
                      Showroom Reel
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/15"
                    >
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold-soft)] bg-black/80 text-[var(--color-gold-cream)] shadow-lg transition-transform group-hover:scale-110">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" />
                        </svg>
                      </span>
                    </span>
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
                </button>
              );
            }

            // EXPERT REVIEWS CARD
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveModalItem(item)}
                className="inventory-card surface-card group flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] text-left sm:w-[360px] lg:w-[390px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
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
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal for Reel Playback or Full Expert Review */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeModalItem.title}
            onClick={(e) => e.stopPropagation()}
            className={`surface-card relative max-h-[calc(100dvh-28px)] overflow-y-auto rounded-[24px] p-5 sm:p-6 ${
              activeModalItem.videoUrl ? 'w-full max-w-[420px]' : 'w-full max-w-[680px]'
            }`}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActiveModalItem(null)}
              className="btn-round-arrow absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center"
            >
              <FiX className="h-4 w-4" />
            </button>

            {activeModalItem.videoUrl ? (
              <div>
                <span className="text-style-eyebrow block uppercase">{activeModalItem.date}</span>
                <h3 className="text-style-card-title mt-1 pr-10 !text-[20px]">{activeModalItem.title}</h3>
                <div className="mt-4 overflow-hidden rounded-[18px] border border-[#2E2E2E] bg-black">
                  <video
                    src={activeModalItem.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="aspect-[9/16] max-h-[68dvh] w-full bg-black object-contain"
                  />
                </div>
                <p className="mt-3 text-[13px] leading-[20px] text-[var(--color-grey-light)]">
                  {activeModalItem.summary}
                </p>
              </div>
            ) : (
              <div>
                <img
                  src={activeModalItem.image}
                  alt={activeModalItem.title}
                  className="aspect-[16/9] w-full rounded-[16px] object-cover"
                />
                <div className="mt-4 flex items-center justify-between text-[12px] text-[var(--color-gold-soft)]">
                  <span>By {activeModalItem.author}</span>
                  <span>{activeModalItem.date}</span>
                </div>
                <h3 className="text-style-card-title mt-2 !text-[22px]">{activeModalItem.title}</h3>
                <div className="mt-4 space-y-3">
                  {(activeModalItem.fullReview ?? [activeModalItem.summary]).map((para) => (
                    <p key={para} className="text-style-body !text-[15px] !leading-[25px]">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

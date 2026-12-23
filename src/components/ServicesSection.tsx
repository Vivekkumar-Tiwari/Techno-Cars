import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data';
import { LazyImage } from './LazyImage';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoverTimer();
  }, []);

  const handleHoverEnter = (idx: number) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveIndex(idx);
    }, 110);
  };

  const handleSelect = (idx: number) => {
    clearHoverTimer();
    setActiveIndex(idx);
  };

  return (
    <section
      id="services"
      data-name="Services"
      className="surface-dark-services border-t border-[#262626] py-10 sm:py-14 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="mx-auto max-w-[700px] text-center">
          <h2 className="text-style-section-heading">Explore our services</h2>
          <p className="text-style-body mt-3 !text-[15px]">
            Every part of buying, financing, protecting, and owning your car handled with care.
          </p>
        </div>

        <div
          className="mx-auto mt-8 max-w-[1060px] space-y-2.5 sm:mt-10 sm:space-y-3 lg:mt-12"
          onMouseLeave={clearHoverTimer}
        >
          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;
            const num = `${String(idx + 1).padStart(2, '0')}/`;

            return (
              <div
                key={service.title}
                data-name={`Service Card ${idx + 1}`}
                onMouseEnter={() => handleHoverEnter(idx)}
                onMouseLeave={clearHoverTimer}
                className={`overflow-hidden rounded-[14px] border transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                  isActive
                    ? 'border-[var(--color-gold-deep)]/70 bg-[#1B1A19] shadow-[0_14px_38px_rgba(0,0,0,0.45)]'
                    : 'border-[#262626] bg-[#151515] hover:border-[#3D352E] hover:bg-[#191817]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => handleSelect(idx)}
                  className="group block w-full text-left"
                >
                  {/* Collapsed Header Row — smoothly shrinks when expanded */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      isActive ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-[44px_76px_1fr] items-center gap-3.5 px-4 py-3 sm:grid-cols-[64px_112px_1fr] sm:gap-5 sm:px-5 sm:py-3.5 md:grid-cols-12 md:gap-6 lg:px-6">
                        <span
                          className="text-[18px] leading-none tracking-[0.04em] text-[#66605B] transition-colors duration-300 group-hover:text-[var(--color-gold-mid)] sm:text-[21px] md:col-span-2"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {num}
                        </span>

                        <div className="overflow-hidden rounded-[7px] border border-[#2C2C2C] bg-[#EAE4DC] md:col-span-3 md:justify-self-center">
                          <LazyImage
                            src={service.image}
                            alt={service.title}
                            className="h-[44px] w-[74px] object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[54px] sm:w-[96px] lg:h-[60px] lg:w-[112px]"
                          />
                        </div>

                        <span
                          className="truncate text-right text-[15px] font-normal tracking-[0.02em] text-white/90 transition-colors duration-300 group-hover:text-[var(--color-gold-cream)] sm:text-[20px] md:col-span-7 lg:text-[22px]"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {service.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content Panel — smoothly unfolds linearly */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 items-center gap-4 p-4 sm:p-5 md:grid-cols-12 md:gap-6 lg:p-6">
                        <div className="flex items-start self-start md:col-span-1 md:pt-1">
                          <span
                            className="text-[20px] leading-none tracking-[0.04em] text-[var(--color-gold-mid)] sm:text-[22px]"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {num}
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-[10px] border border-[#2F2F2F] bg-[#EAE4DC] md:col-span-4">
                          <LazyImage
                            src={service.image}
                            alt={service.title}
                            className={`aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out md:h-[220px] ${
                              isActive ? 'scale-100' : 'scale-[1.06]'
                            }`}
                          />
                        </div>

                        <div
                          className={`flex flex-col justify-between gap-5 transition-[transform,opacity] duration-500 ease-out md:col-span-7 md:py-1 ${
                            isActive ? 'translate-y-0 opacity-100 delay-75' : 'translate-y-2 opacity-0'
                          }`}
                        >
                          <div>
                            <h3
                              className="text-[20px] font-normal leading-[1.2] tracking-[0.02em] text-[var(--color-gold-cream)] sm:text-[24px] lg:text-[28px]"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {service.title}
                            </h3>
                            <p className="text-style-body mt-2 max-w-[500px] !text-[13.5px] !leading-[21px] sm:mt-3 sm:!text-[14.5px] sm:!leading-[23px]">
                              {service.line}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#2E2A26] pt-3.5 text-[12px] font-medium text-[var(--color-grey-light)] sm:text-[12.5px]">
                            {service.points.map((pt, ptIdx) => (
                              <span key={pt} className="inline-flex items-center gap-3">
                                <span>{pt}</span>
                                {ptIdx < service.points.length - 1 && (
                                  <span
                                    aria-hidden="true"
                                    className="inline-block h-3 w-[1px] bg-[var(--color-gold-deep)]/65"
                                  />
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

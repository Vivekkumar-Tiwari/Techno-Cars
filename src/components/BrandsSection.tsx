import { useEffect, useRef, useState } from 'react';
import { BRANDS } from '../data';
import { BrandLogo } from './BrandLogo';

const HALF = Math.ceil(BRANDS.length / 2);
const ROW_ONE = BRANDS.slice(0, HALF);
const ROW_TWO = BRANDS.slice(HALF);

export function BrandsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (visible) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      data-name="Brands"
      className="surface-black-carbon overflow-x-clip border-t border-[#262626] py-16 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <h2 className="text-style-section-heading text-center">Brands</h2>
      </div>

      <div
        data-name="Brands / Marquee"
        className="brand-marquee-viewport mt-10 flex flex-col gap-3 sm:gap-4 lg:mt-14"
      >
        {/* Row 1 - scrolling left */}
        <div className="brand-marquee-row flex overflow-hidden">
          <div className="brand-marquee-track brand-marquee-left flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
            {[...ROW_ONE, ...ROW_ONE].map((b, idx) => (
              <div
                key={`r1-${b.slug}-${idx}`}
                title={b.name}
                aria-hidden={idx >= ROW_ONE.length}
                data-name={idx < ROW_ONE.length ? `Brands / ${b.name}` : undefined}
                className="brand-tile hover-glow surface-tile flex h-[84px] w-[124px] shrink-0 items-center justify-center rounded-[10px] px-4 sm:h-[100px] sm:w-[160px] sm:rounded-[12px]"
              >
                <BrandLogo slug={b.slug} name={b.name} loadMask={visible} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - scrolling right */}
        <div className="brand-marquee-row flex overflow-hidden">
          <div className="brand-marquee-track brand-marquee-right flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
            {[...ROW_TWO, ...ROW_TWO].map((b, idx) => (
              <div
                key={`r2-${b.slug}-${idx}`}
                title={b.name}
                aria-hidden={idx >= ROW_TWO.length}
                data-name={idx < ROW_TWO.length ? `Brands / ${b.name}` : undefined}
                className="brand-tile hover-glow surface-tile flex h-[84px] w-[124px] shrink-0 items-center justify-center rounded-[10px] px-4 sm:h-[100px] sm:w-[160px] sm:rounded-[12px]"
              >
                <BrandLogo slug={b.slug} name={b.name} loadMask={visible} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

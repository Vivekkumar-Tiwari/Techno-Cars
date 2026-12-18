import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { BRANDS } from '../data';
import { BrandLogo } from './BrandLogo';

export function BrandsSection() {
  const [expanded, setExpanded] = useState(false);

  const visibleBrands = expanded ? BRANDS : BRANDS.slice(0, 12);

  return (
    <section
      data-name="Brands"
      className="surface-black-carbon border-t border-[#262626] py-16 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <h2 className="text-style-section-heading text-center">Brands</h2>

        <div
          data-name="Brands / Grid"
          className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 lg:mt-14 lg:grid-cols-6"
        >
          {visibleBrands.map((b, i) => (
            <div
              key={b.slug}
              data-name={`Brands / ${b.name}`}
              className={`brand-tile hover-glow surface-tile h-[104px] flex-col items-center justify-center gap-2 rounded-[20px] px-2 sm:h-[128px] ${
                !expanded && i >= 6 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <BrandLogo slug={b.slug} name={b.name} />
              <span className="text-style-footer-body text-center !text-[12px] !leading-[16px] !text-[#E5E5E5] sm:!text-[13px]">
                {b.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center lg:mt-10">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            data-name="Brands / Toggle"
            className="btn-gold-outline text-style-button-outline inline-flex h-12 items-center justify-center gap-2 px-8"
          >
            <span>{expanded ? 'View Less Brands' : 'View More Brands'}</span>
            {expanded ? (
              <FiChevronUp className="h-4 w-4 text-[var(--color-gold-cream)]" />
            ) : (
              <FiChevronDown className="h-4 w-4 text-[var(--color-gold-cream)]" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

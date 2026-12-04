import { useEffect, useRef, useState } from 'react';
import { CARS, type Car } from '../data';
import { UiIcon } from './UiIcons';

export function Inventory() {
  const stripRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<Car | null>(null);

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: 'smooth' });
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  const fields = active
    ? [
        ['Price', active.price],
        ['Year', active.year],
        ['Kilometres', active.kilometres],
        ['Fuel type', active.fuel],
        ['Transmission', active.transmission],
        ['Owners', active.owners],
        ['Colour', active.colour],
      ]
    : [];

  return (
    <section
      id="cars"
      data-layer="Inventory"
      data-name="Inventory"
      className="surface-dark-cars border-t border-[#262626] py-16 lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="flex items-center justify-between gap-3">
          <h2 data-name="Inventory / Heading" className="text-style-section-heading">
            Currently in Inventory
          </h2>
          <div className="flex shrink-0 gap-1.5 sm:gap-2" data-name="Inventory / Arrows">
            <button
              type="button"
              aria-label="Scroll cars left"
              onClick={() => scrollStrip(-1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-left" />
            </button>
            <button
              type="button"
              aria-label="Scroll cars right"
              onClick={() => scrollStrip(1)}
              className="btn-round-arrow inline-flex h-9 w-9 items-center justify-center sm:h-11 sm:w-11"
            >
              <UiIcon name="chevron-right" />
            </button>
          </div>
        </div>

        <div
          ref={stripRef}
          data-name="Inventory / Strip"
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:-mx-0 lg:mt-12 lg:scroll-pl-0 lg:gap-6 lg:px-0"
        >
          {CARS.map((car) => (
            <button
              key={car.id}
              type="button"
              onClick={() => setActive(car)}
              data-name={`Inventory / ${car.name}`}
              className="inventory-card surface-card w-[272px] shrink-0 snap-start overflow-hidden rounded-[28px] text-left sm:w-[340px]"
            >
              <div className="overflow-hidden">
                <img src={car.photo} alt={car.name} className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-style-card-title line-clamp-2 min-h-[64px] !text-[20px] !leading-[32px]">
                  {car.name}
                </h3>
                <p className="text-style-price mt-2">{car.price}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4"
          onClick={() => setActive(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            onClick={(e) => e.stopPropagation()}
            data-name="Inventory / Detail Card"
            className="surface-card relative max-h-[calc(100dvh-24px)] w-full max-w-[680px] overflow-y-auto rounded-[24px] sm:rounded-[28px]"
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="btn-round-arrow absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10"
            >
              <UiIcon name="close" />
            </button>
            <img src={active.photo} alt={active.name} className="h-[195px] w-full object-cover sm:h-[265px]" />
            <div className="p-4 sm:p-6">
              <h3 className="text-style-card-title pr-8 !text-[20px] !leading-[26px] sm:!text-[24px] sm:!leading-[32px]">
                {active.name}
              </h3>
              <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:mt-4 sm:grid-cols-3 sm:gap-y-3.5">
                {fields.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-style-eyebrow !text-[11px] !leading-[16px] !tracking-[0.12em]">
                      {label.toUpperCase()}
                    </dt>
                    <dd className="mt-0.5 text-[14px] leading-[20px] text-white sm:text-[15px] sm:leading-[22px]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:flex-row sm:gap-3">
                <a
                  href="tel:+919819000275"
                  className="btn-gold-filled text-style-button-filled inline-flex h-10 items-center justify-center px-4 sm:h-11 sm:px-7"
                >
                  Call Now
                </a>
                <a
                  href="#contact"
                  onClick={() => setActive(null)}
                  className="btn-gold-outline text-style-button-outline inline-flex h-10 items-center justify-center px-4 sm:h-11 sm:px-7"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

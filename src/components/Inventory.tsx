import { useRef } from 'react';
import {
  FiCheckCircle,
  FiCompass,
  FiHelpCircle,
  FiMapPin,
  FiSettings,
  FiSliders,
} from 'react-icons/fi';
import { RiSteering2Line } from 'react-icons/ri';
import { CARS, type Car } from '../data';
import { LazyImage } from './LazyImage';
import { UiIcon } from './UiIcons';

interface InventoryProps {
  onSelectCar: (car: Car) => void;
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function calculateMonthlyEmi(principal: number, annualRatePct = 9.25, months = 60): number {
  const r = annualRatePct / 12 / 100;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export function Inventory({ onSelectCar }: InventoryProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.78, 300), behavior: 'smooth' });
  };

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
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-3 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:-mx-0 lg:mt-12 lg:scroll-pl-0 lg:gap-5 lg:px-0"
        >
          {CARS.map((car) => {
            const emi = formatINR(calculateMonthlyEmi(car.priceNumeric * 0.8));

            return (
              <div
                key={car.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectCar(car)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCar(car);
                  }
                }}
                data-name={`Inventory / ${car.name}`}
                className="inventory-card surface-card relative flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[14px] p-3 text-left sm:w-[308px]"
              >
                {/* Framed Image with showroom badge */}
                <div className="relative overflow-hidden rounded-[10px] bg-[#0e0e0e]">
                  <LazyImage
                    src={car.photo}
                    alt={car.name}
                    style={{ objectPosition: car.photos[0]?.objectPosition ?? '50% 50%' }}
                    className="aspect-[16/11] w-full object-cover"
                  />

                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-[var(--color-gold-cream)] uppercase backdrop-blur-sm">
                    <FiMapPin className="h-3 w-3 shrink-0 text-[var(--color-gold-soft)]" />
                    <span>Andheri West</span>
                  </span>
                </div>

                {/* Title + Year Row */}
                <div className="mt-3.5 flex items-baseline justify-between gap-2 px-1">
                  <h3 className="truncate text-[15px] font-semibold leading-[22px] text-white">
                    {car.model}
                  </h3>
                  <span className="shrink-0 text-[13.5px] font-medium tabular-nums text-[var(--color-grey-light)]">
                    {car.year}
                  </span>
                </div>

                {/* Price + Indicative EMI */}
                <div className="mt-2 px-1">
                  <p className="font-serif text-[23px] font-semibold leading-[28px] tracking-[0.01em] text-[var(--color-gold-cream)]">
                    {car.price}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-[var(--color-grey-light)]">
                    <span>{emi} / month</span>
                    <FiHelpCircle
                      className="h-3.5 w-3.5 text-[var(--color-grey-mid)]"
                      title="Indicative EMI: 5 years, 20% down payment, ~9.25% p.a. via Saraswat Bank & partners"
                    />
                  </p>
                </div>

                {/* Divider */}
                <div className="mx-1 my-3 h-[1px] bg-[#262626]" />

                {/* Vertical Spec List (icon + compact value) */}
                <ul className="space-y-1.5 px-1 pb-3 text-[12.5px] leading-[18px] text-[var(--color-grey-light)]">
                  <li className="flex items-center gap-2">
                    <FiSettings className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.engine}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <RiSteering2Line className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.transmission}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiSliders className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.drive}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiCompass className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.kilometres}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.registration}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiCheckCircle className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-soft)]" />
                    <span className="truncate">{car.owners}</span>
                  </li>
                </ul>

                {/* Subtle bottom-right gold accent swoosh */}
                <div
                  aria-hidden="true"
                  className="gold-rule pointer-events-none absolute right-0 bottom-0 h-[3px] w-full opacity-70"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

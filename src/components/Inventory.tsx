import { useRef } from 'react';
import { CARS, type Car } from '../data';
import { UiIcon } from './UiIcons';

interface InventoryProps {
  onSelectCar: (car: Car) => void;
}

export function Inventory({ onSelectCar }: InventoryProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: 'smooth' });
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
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:-mx-0 lg:mt-12 lg:scroll-pl-0 lg:gap-6 lg:px-0"
        >
          {CARS.map((car) => (
            <button
              key={car.id}
              type="button"
              onClick={() => onSelectCar(car)}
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
    </section>
  );
}

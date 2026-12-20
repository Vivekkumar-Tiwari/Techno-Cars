import { useEffect, useRef, useState } from 'react';
import {
  FiCalendar,
  FiCheckCircle,
  FiDisc,
  FiLayers,
  FiMapPin,
  FiSettings,
  FiSliders,
  FiTruck,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { RiSteering2Line } from 'react-icons/ri';
import { PHONE_PRIMARY, type Car, type InspectionMetric } from '../data';
import { UiIcon } from './UiIcons';

interface CarDetailModalProps {
  car: Car;
  onClose: () => void;
  onContact: () => void;
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function calculateMonthlyEmi(principal: number, annualRatePct = 9.25, months = 60): number {
  const r = annualRatePct / 12 / 100;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

function MetricIcon({ icon }: { icon: InspectionMetric['icon'] }) {
  const cls = 'h-4 w-4 shrink-0 text-[var(--color-gold-soft)]';
  switch (icon) {
    case 'exterior':
      return <FiTruck className={cls} />;
    case 'interior':
      return <RiSteering2Line className={cls} />;
    case 'engine':
      return <FiSettings className={cls} />;
    case 'brakes':
      return <FiSliders className={cls} />;
    case 'tyres':
      return <FiDisc className={cls} />;
  }
}

export function CarDetailModal({ car, onClose, onContact }: CarDetailModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'about' | 'inspection'>('about');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActivePhotoIdx(0);
    setActiveTab('about');
  }, [car.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const activePhoto = car.photos[activePhotoIdx] ?? { label: 'Front 3/4', src: car.photo };

  const avgScore = Math.round(
    car.inspectionMetrics.reduce((acc, m) => acc + m.score, 0) / car.inspectionMetrics.length,
  );

  const downPaymentPlans = [0, 10, 20, 30].map((pct) => ({
    pct,
    emi: formatINR(calculateMonthlyEmi(car.priceNumeric * (1 - pct / 100))),
  }));

  const specs = [
    { label: 'Model', value: car.model, icon: <UiIcon name="car" size={16} /> },
    { label: 'Engine', value: car.engine, icon: <FiSettings className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Trim', value: car.trim, icon: <FiLayers className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Drive', value: car.drive, icon: <FiSliders className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Transmission', value: car.transmission, icon: <RiSteering2Line className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Registration', value: car.registration, icon: <FiMapPin className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Body Type', value: car.bodyType, icon: <FiTruck className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Seats', value: car.seats, icon: <FiUsers className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    {
      label: 'Colour',
      value: car.colour,
      dotColor: car.colourHex,
      icon: <FiDisc className="h-4 w-4 text-[var(--color-gold-soft)]" />,
    },
    { label: 'Year', value: car.year, icon: <FiCalendar className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Mileage', value: car.kilometres, icon: <FiDisc className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
    { label: 'Condition', value: car.condition, icon: <FiCheckCircle className="h-4 w-4 text-[var(--color-gold-soft)]" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={car.name}
        data-name="Car Detail Popup"
        onClick={(e) => e.stopPropagation()}
        className="surface-card relative max-h-[calc(100dvh-20px)] w-full max-w-[960px] overflow-x-hidden overflow-y-auto rounded-[10px] border border-[#323232] bg-[#141414] p-3.5 shadow-2xl sm:max-h-[calc(100dvh-28px)] sm:rounded-[12px] sm:p-6"
      >
        {/* Top Summary Header — clean flex row (no float/overflow bugs) */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="text-style-eyebrow block !text-[10px] !leading-[15px] !tracking-[0.12em] uppercase sm:!text-[11px]">
              {car.brand} · {car.owners} · {car.fuel}
            </span>
            <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
              <h2 className="text-style-section-heading !text-[20px] !leading-[1.2] sm:!text-[28px]">
                {car.name}
              </h2>
              <span className="text-style-price shrink-0 !text-[22px] !leading-[1.2] sm:!text-[28px]">
                {car.price}
              </span>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            aria-label="Close car details"
            onClick={onClose}
            className="btn-round-arrow inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#141414]/90 sm:h-9 sm:w-9"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        {/* Image Gallery + Primary CTA Row */}
        <div className="mt-3.5 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-12">
          <div className="min-w-0 md:col-span-8">
            <div className="relative overflow-hidden rounded-[8px] border border-[#2A2A2A] bg-black">
              <img
                src={activePhoto.src}
                alt={`${car.name} - ${activePhoto.label}`}
                className="aspect-[16/9] w-full object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-[4px] border border-[#383838] bg-black/75 px-2 py-0.5 text-[10.5px] text-[var(--color-gold-cream)] sm:bottom-2.5 sm:left-2.5 sm:px-2.5 sm:text-[11px]">
                {activePhoto.label}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5 sm:mt-2.5 sm:flex sm:gap-2">
              {car.photos.map((item, idx) => {
                const isSelected = activePhotoIdx === idx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative h-[46px] w-full overflow-hidden rounded-[6px] border transition-colors sm:h-[54px] sm:w-[86px] sm:shrink-0 ${
                      isSelected
                        ? 'border-[var(--color-gold-soft)]'
                        : 'border-[#2E2E2E] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={item.src} alt={item.label} className="h-full w-full object-cover" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 flex flex-col justify-between gap-3 rounded-[8px] border border-[#2A2A2A] bg-[#181818] p-3.5 sm:gap-4 sm:p-4 md:col-span-4">
            <div>
              <span className="text-style-eyebrow block !text-[10px] uppercase sm:!text-[10.5px]">
                Showroom Viewing
              </span>
              <p className="mt-1 text-[12.5px] leading-[18px] text-[var(--color-grey-light)] sm:mt-1.5 sm:text-[13px] sm:leading-[20px]">
                {car.year} · {car.kilometres} · {car.owners}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-[17px] text-[var(--color-grey-mid)] sm:mt-2 sm:text-[12px] sm:leading-[18px]">
                Inspected across {car.inspectionPointsCount} checkpoints at Techno Cars, Andheri West.
              </p>
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-2.5">
                <button
                  type="button"
                  onClick={onContact}
                  className="btn-gold-filled text-style-button-filled inline-flex h-10 w-full items-center justify-center whitespace-nowrap !rounded-[4px] px-2 !text-[11.5px] uppercase tracking-[0.06em] sm:px-4 sm:!text-[12.5px] sm:tracking-[0.08em]"
                >
                  Contact Us
                </button>
                <a
                  href={`mailto:tilak@technocars.in?subject=${encodeURIComponent(`Inquiry: ${car.name}`)}`}
                  className="btn-gold-outline text-style-button-outline inline-flex h-10 w-full items-center justify-center whitespace-nowrap !rounded-[4px] px-2 !text-[11.5px] sm:px-4 sm:!text-[12.5px]"
                >
                  Test Drive
                </a>
              </div>
              <p className="text-center text-[11px] text-[var(--color-grey-mid)] sm:text-[11.5px]">
                Direct desk: {PHONE_PRIMARY}
              </p>
            </div>
          </div>
        </div>

        {/* Single Key Specs Grid (no duplicate Characteristics list) */}
        <div className="mt-3.5 overflow-hidden rounded-[8px] border border-[#2A2A2A] bg-[#181818] sm:mt-4">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#262626] sm:grid-cols-3 lg:grid-cols-4">
            {specs.map((spec) => (
              <div key={spec.label} className="min-w-0 flex items-center gap-2 p-2.5 sm:gap-2.5 sm:p-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#2E2E2E] bg-[#111111] sm:h-8 sm:w-8">
                  {spec.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-[9.5px] uppercase tracking-[0.06em] text-[var(--color-grey-mid)] sm:text-[10px] sm:tracking-[0.08em]">
                    {spec.label}
                  </span>
                  <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-[11.5px] font-medium text-white sm:text-[12.5px]">
                    <span className="truncate">{spec.value}</span>
                    {spec.dotColor && (
                      <span
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-white/30 sm:h-3 sm:w-3"
                        style={{ backgroundColor: spec.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description Card with ABOUT CAR & INSPECTION REPORT tabs */}
        <div className="mt-3.5 min-w-0 rounded-[8px] border border-[#2A2A2A] bg-[#181818] p-3.5 sm:mt-4 sm:p-5">
          <div className="flex flex-col gap-2.5 border-b border-[#262626] pb-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pb-4">
            <h3 className="text-style-card-title !text-[17px] sm:!text-[19px]">Description</h3>
            <div
              role="tablist"
              aria-label="Vehicle details tabs"
              className="grid w-full grid-cols-2 rounded-[6px] border border-[#323232] bg-[#111111] p-1 sm:inline-flex sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'about'}
                onClick={() => setActiveTab('about')}
                className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap !rounded-[4px] px-2 py-1.5 text-[10.5px] font-semibold tracking-[0.05em] transition-colors sm:px-3 sm:text-[11px] sm:tracking-[0.06em] ${
                  activeTab === 'about'
                    ? 'btn-gold-filled text-black'
                    : 'text-[var(--color-grey-light)] hover:text-white'
                }`}
              >
                <UiIcon name="car" size={13} stroke={activeTab === 'about' ? '#000000' : '#DCB189'} />
                <span>ABOUT CAR</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'inspection'}
                onClick={() => setActiveTab('inspection')}
                className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap !rounded-[4px] px-2 py-1.5 text-[10.5px] font-semibold tracking-[0.05em] transition-colors sm:px-3 sm:text-[11px] sm:tracking-[0.06em] ${
                  activeTab === 'inspection'
                    ? 'btn-gold-filled text-black'
                    : 'text-[var(--color-grey-light)] hover:text-white'
                }`}
              >
                <FiCheckCircle className="h-3.5 w-3.5 shrink-0" />
                <span>INSPECTION</span>
              </button>
            </div>
          </div>

          {activeTab === 'about' ? (
            <div className="mt-4 space-y-4">
              <p className="text-style-body !text-[14px] !leading-[24px]">{car.aboutSummary}</p>

              <div>
                <h4 className="text-style-eyebrow !text-[11px] uppercase">Key Vehicle Highlights</h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {car.highlights.map((hl) => (
                    <li key={hl} className="text-style-bullet flex items-start gap-2.5 !text-[13px]">
                      <span className="gold-rule mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] border border-[#2A2A2A] bg-[#121212] p-3.5 sm:p-4">
                <h4 className="text-style-eyebrow !text-[10.5px] uppercase">
                  Indicative Payment Plans (Saraswat Bank &amp; Partner Banks)
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-[13px] text-[var(--color-grey-light)]">
                  {downPaymentPlans.map((plan) => (
                    <li
                      key={plan.pct}
                      className="flex items-center justify-between border-b border-[#242424] pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <span>5 years with {plan.pct}% Down-Payment</span>
                      <span className="font-semibold text-[var(--color-gold-cream)]">{plan.emi} / month</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] text-[var(--color-grey-light)]">
                  Passed {car.inspectionPointsCount}-point / 360° showroom verification
                </p>
                <span className="rounded-[6px] bg-emerald-500/15 px-2.5 py-1 text-[12px] font-semibold text-emerald-400">
                  Overall Score: {avgScore}%
                </span>
              </div>

              <div className="divide-y divide-[#262626] rounded-[8px] border border-[#2A2A2A] bg-[#121212] p-3.5">
                {car.inspectionMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[190px_1fr_42px]"
                  >
                    <div className="flex items-center gap-2 text-[13px] text-[#EAEAEA]">
                      <MetricIcon icon={metric.icon} />
                      <span>{metric.label}</span>
                    </div>
                    <div className="col-span-2 h-[6px] overflow-hidden rounded-full bg-[#262626] sm:col-span-1">
                      <div className="h-full rounded-full bg-[#57B819]" style={{ width: `${metric.score}%` }} />
                    </div>
                    <span className="text-right text-[12.5px] font-medium tabular-nums text-[#D9D9D9]">
                      {metric.score}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {car.inspectionDetails.map((section) => (
                  <div key={section.category} className="rounded-[8px] border border-[#2A2A2A] bg-[#121212] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[13.5px] font-semibold text-white">{section.category}</h4>
                      <span className="text-[11.5px] font-semibold text-emerald-400">{section.score}%</span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-[12px]">
                      {section.checkpoints.map((cp) => (
                        <li key={cp.item} className="flex items-start justify-between gap-2 text-[var(--color-grey-light)]">
                          <span>{cp.item}</span>
                          <span className="shrink-0 font-medium text-emerald-400">{cp.status}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiDisc,
  FiFileText,
  FiLayers,
  FiMapPin,
  FiPhoneCall,
  FiSettings,
  FiSliders,
  FiTruck,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { RiSteering2Line } from 'react-icons/ri';
import { CARS, PHONE_PRIMARY, type Car, type InspectionMetric } from '../data';
import { UiIcon } from './UiIcons';

interface CarDetailPageProps {
  car: Car;
  onBack: () => void;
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

export function CarDetailPage({ car, onBack, onSelectCar }: CarDetailPageProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [descTab, setDescTab] = useState<'about' | 'documents'>('about');
  const [reportOpen, setReportOpen] = useState(false);
  const closeReportRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActivePhotoIdx(0);
    setDescTab('about');
    setReportOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [car.id]);

  useEffect(() => {
    if (!reportOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReportOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeReportRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [reportOpen]);

  const activePhoto = car.photos[activePhotoIdx] ?? { label: 'Front 3/4', src: car.photo };
  const otherCars = CARS.filter((item) => item.id !== car.id);

  const avgScore = Math.round(
    car.inspectionMetrics.reduce((acc, m) => acc + m.score, 0) / car.inspectionMetrics.length,
  );

  const downPaymentPlans = [0, 10, 20, 30].map((pct) => {
    const loanPrincipal = car.priceNumeric * (1 - pct / 100);
    const emi = calculateMonthlyEmi(loanPrincipal);
    return {
      pct,
      emi: formatINR(emi),
    };
  });

  const quickSpecs = [
    { label: 'Model', value: car.model, icon: <UiIcon name="car" size={18} /> },
    { label: 'Engine', value: car.engine, icon: <FiSettings className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Trim', value: car.trim, icon: <FiLayers className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Drive', value: car.drive, icon: <FiSliders className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Transmission', value: car.transmission, icon: <RiSteering2Line className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Registration', value: car.registration, icon: <FiMapPin className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Body type', value: car.bodyType, icon: <FiTruck className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Seats', value: car.seats, icon: <FiUsers className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    {
      label: 'Colour',
      value: car.colour,
      dotColor: car.colourHex,
      icon: <FiDisc className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" />,
    },
    { label: 'Year', value: car.year, icon: <FiCalendar className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Mileage', value: car.kilometres, icon: <FiDisc className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
    { label: 'Condition', value: car.condition, icon: <FiCheckCircle className="h-[18px] w-[18px] text-[var(--color-gold-soft)]" /> },
  ];

  const characteristics = [
    { label: 'Model', value: car.model },
    { label: 'Generation', value: car.generation },
    { label: 'Body type', value: car.bodyType },
    { label: 'Body color', value: car.colour, dotColor: car.colourHex },
    { label: 'Engine', value: car.engine },
    { label: 'Fuel type', value: car.fuel },
    { label: 'Transmission', value: car.transmission },
    { label: 'Drive', value: car.drive },
    { label: 'Seat count', value: car.seats },
    { label: 'Year', value: car.year },
    { label: 'Ownership', value: car.owners },
    { label: 'Mileage', value: car.kilometres },
    { label: 'General condition', value: car.condition },
    { label: 'Registration', value: car.registration },
  ];

  return (
    <div data-name="Car Detail Page" className="surface-black-carbon min-h-screen pb-14">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#262626] bg-[#0B0B0B]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-[72px]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-[#2E2E2E] bg-[#171717] px-4 py-2 text-[13px] font-medium text-[var(--color-gold-cream)] transition-colors hover:border-[var(--color-gold-rich)]"
          >
            <FiArrowLeft className="h-4 w-4" />
            <span>Back to Showroom</span>
          </button>

          <div className="flex items-center gap-2 text-[12px] text-[var(--color-grey-light)]">
            <span className="text-[var(--color-gold-soft)]">Inventory</span>
            <span>/</span>
            <span className="text-white">{car.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 sm:px-8 lg:px-[72px] lg:pt-10">
        {/* Title & Hero Gallery */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-style-eyebrow block uppercase">{car.brand} · {car.year} · {car.owners}</span>
            <h1 className="text-style-section-heading mt-1 !text-[28px] sm:!text-[38px] lg:!text-[44px]">
              {car.name}
            </h1>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-grey-light)]">Showroom Price</span>
            <span className="text-style-price !text-[30px] sm:!text-[36px]">{car.price}</span>
          </div>
        </div>

        {/* Main Image + Thumbnail Strip (2nd image top strip) */}
        <div className="mt-6">
          <div className="surface-card relative overflow-hidden rounded-[24px]">
            <img
              src={activePhoto.src}
              alt={`${car.name} - ${activePhoto.label}`}
              className="aspect-[16/9] max-h-[480px] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="surface-chip text-style-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[var(--color-gold-soft)]" />
                {activePhoto.label}
              </span>
              <span className="rounded-full border border-[#383838] bg-black/75 px-3 py-1 text-[11px] text-[var(--color-grey-light)] backdrop-blur-sm">
                Studio preview · Real showroom photos available from Mr. Tilak
              </span>
            </div>
          </div>

          {/* Thumbnails with 360° badge */}
          <div className="no-scrollbar mt-3 flex items-center gap-3 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActivePhotoIdx(0)}
              className="surface-tile flex h-[64px] w-[88px] shrink-0 flex-col items-center justify-center gap-1 rounded-[14px] text-[var(--color-gold-cream)] transition-colors hover:border-[var(--color-gold-rich)] sm:h-[74px] sm:w-[104px]"
            >
              <span className="text-[11px] font-semibold tracking-wider text-[var(--color-gold-soft)]">360°</span>
              <RiSteering2Line className="h-5 w-5" />
            </button>

            {car.photos.map((item, idx) => {
              const isSelected = activePhotoIdx === idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`relative h-[64px] w-[96px] shrink-0 overflow-hidden rounded-[14px] border transition-all sm:h-[74px] sm:w-[118px] ${
                    isSelected
                      ? 'border-[var(--color-gold-soft)] ring-1 ring-[var(--color-gold-soft)]'
                      : 'border-[#2E2E2E] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={item.src} alt={item.label} className="h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-black/70 px-1.5 py-0.5 text-[10px] text-white">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column Body (2nd + 3rd image layout) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (Specs grid, Description w/ tabs, Inspection Report) */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Key Specs 3-col Grid */}
            <section
              aria-label="Key specifications"
              className="surface-card overflow-hidden rounded-[24px]"
            >
              <div className="grid grid-cols-1 divide-y divide-[#262626] sm:grid-cols-3 sm:divide-y-0">
                {quickSpecs.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`flex items-center gap-3 p-4 sm:border-b sm:border-[#262626] ${
                      idx % 3 !== 2 ? 'sm:border-r sm:border-[#262626]' : ''
                    } ${idx >= quickSpecs.length - 3 ? 'sm:border-b-0' : ''}`}
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1F1F1F] border border-[#2E2E2E]">
                      {spec.icon}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[var(--color-grey-mid)]">
                        {spec.label}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 text-[14px] font-medium text-white">
                        <span className="truncate">{spec.value}</span>
                        {spec.dotColor && (
                          <span
                            className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-white/30"
                            style={{ backgroundColor: spec.dotColor }}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Description Card with ABOUT CAR & DOCUMENTS FOR DEAL tabs */}
            <section
              aria-label="Vehicle description and deal documents"
              className="surface-card rounded-[24px] p-5 sm:p-7"
            >
              <div className="flex flex-col gap-4 border-b border-[#262626] pb-5 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-style-card-title !text-[22px]">Description</h2>
                <div
                  role="tablist"
                  aria-label="Description tabs"
                  className="inline-flex w-full flex-wrap rounded-[12px] border border-[#383838] bg-[#111111] p-1 sm:w-auto sm:flex-nowrap"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={descTab === 'about'}
                    onClick={() => setDescTab('about')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-[9px] px-2.5 py-2 text-[11px] font-semibold tracking-[0.06em] transition-colors sm:flex-none sm:gap-2 sm:px-3.5 sm:text-[12px] ${
                      descTab === 'about'
                        ? 'btn-gold-filled !rounded-[9px] text-black'
                        : 'text-[var(--color-grey-light)] hover:text-white'
                    }`}
                  >
                    <UiIcon name="car" size={14} stroke={descTab === 'about' ? '#000000' : '#DCB189'} />
                    <span>ABOUT CAR</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={descTab === 'documents'}
                    onClick={() => setDescTab('documents')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-[9px] px-2.5 py-2 text-[11px] font-semibold tracking-[0.06em] transition-colors sm:flex-none sm:gap-2 sm:px-3.5 sm:text-[12px] ${
                      descTab === 'documents'
                        ? 'btn-gold-filled !rounded-[9px] text-black'
                        : 'text-[var(--color-grey-light)] hover:text-white'
                    }`}
                  >
                    <FiFileText className="h-3.5 w-3.5" />
                    <span>DOCUMENTS FOR DEAL</span>
                  </button>
                </div>
              </div>

              {descTab === 'about' ? (
                <div className="mt-5 space-y-5">
                  <p className="text-style-body !text-[15px] !leading-[26px]">{car.aboutSummary}</p>

                  <div>
                    <h3 className="text-style-eyebrow uppercase">Key Vehicle Highlights</h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {car.highlights.map((hl) => (
                        <li key={hl} className="text-style-bullet flex items-start gap-2.5">
                          <span className="gold-rule mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="surface-tile rounded-[18px] p-4 sm:p-5">
                    <h3 className="text-style-eyebrow uppercase">
                      Indicative Payment Plans Through Bank Finance (Saraswat Bank & Partner Banks)
                    </h3>
                    <ul className="mt-3 space-y-2 text-[14px] text-[var(--color-grey-light)]">
                      {downPaymentPlans.map((plan) => (
                        <li key={plan.pct} className="flex items-center justify-between border-b border-[#262626] pb-1.5 last:border-b-0 last:pb-0">
                          <span>5 years with {plan.pct}% Down-Payment</span>
                          <span className="font-semibold text-[var(--color-gold-cream)]">{plan.emi} / month</span>
                        </li>
                      ))}
                      <li className="flex items-center justify-between pt-1">
                        <span>Outright Showroom Price</span>
                        <span className="font-semibold text-white">{car.price} in cash</span>
                      </li>
                    </ul>
                    <p className="mt-3 text-[12px] leading-[18px] text-[var(--color-grey-mid)]">
                      Available to Techno Cars customers through Saraswat Bank and leading banking partners as an
                      authorised DSA. Indicative figures only; final interest rates and terms are subject to bank
                      eligibility and approval.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div className="surface-tile rounded-[18px] p-5">
                    <h3 className="text-style-eyebrow uppercase">For Cash / Outright Purchase</h3>
                    <ul className="mt-3 space-y-2.5 text-[14px] text-[var(--color-grey-light)]">
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>PAN Card & Aadhaar Card (for RTO Form 29/30 transfer)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>Current Address Proof (Electricity Bill / Passport / Rent Agreement)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>2 Passport-Size Photographs & Insurance Nominee Details</span>
                      </li>
                    </ul>
                  </div>

                  <div className="surface-tile rounded-[18px] p-5">
                    <h3 className="text-style-eyebrow uppercase">For Auto Loan (Saraswat Bank & Partners)</h3>
                    <ul className="mt-3 space-y-2.5 text-[14px] text-[var(--color-grey-light)]">
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>KYC Documents (PAN, Aadhaar & Local Residence Proof)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>Last 3 Months Salary Slips or 2 Years ITR (Self-Employed)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-soft)]" />
                        <span>Last 6 Months Bank Statement & Cancelled Cheque</span>
                      </li>
                    </ul>
                  </div>

                  <div className="surface-strip rounded-[16px] p-4 sm:col-span-2">
                    <p className="text-[13px] leading-[20px] text-[var(--color-gold-cream)]">
                      In-House Ownership Transfer: Techno Cars manages RC transfer, hypothecation endorsement/cancellation,
                      and comprehensive insurance transfer end-to-end.
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Inspection Report Card */}
            <section
              aria-label="Inspection report"
              className="surface-card rounded-[20px] p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-5">
                <h2 className="text-style-card-title !text-[22px]">Inspection report</h2>
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#383838] bg-[#111111] px-4 text-[12px] font-semibold tracking-[0.06em] text-[var(--color-gold-cream)] transition-colors hover:border-[var(--color-gold-rich)] hover:bg-[#1E1E1E]"
                >
                  <RiSteering2Line className="h-4 w-4 text-[var(--color-gold-soft)]" />
                  <span>GET FULL REPORT</span>
                </button>
              </div>

              <div className="mt-6 grid items-center gap-8 md:grid-cols-[175px_1fr]">
                {/* Left Clean Checklist + Car Vector Illustration (matches reference layout without AI glow box) */}
                <div className="flex items-center justify-center">
                  <svg viewBox="0 0 180 156" className="h-[132px] w-[156px]" aria-hidden="true">
                    {/* Document card */}
                    <rect x="14" y="24" width="108" height="96" rx="10" fill="#202225" stroke="#2F3237" strokeWidth="1.5" />
                    <rect x="26" y="42" width="46" height="8" rx="4" fill="#3A3D42" />
                    <rect x="26" y="59" width="56" height="8" rx="4" fill="#3A3D42" />
                    <rect x="26" y="76" width="38" height="8" rx="4" fill="#3A3D42" />
                    <rect x="26" y="93" width="28" height="8" rx="4" fill="#3A3D42" />
                    {/* Checkmark on document */}
                    <path
                      d="M84 68 L91 75 L106 58"
                      fill="none"
                      stroke="#DCB189"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Approved badge circle */}
                    <circle cx="122" cy="30" r="24" fill="#171717" stroke="#2F3237" strokeWidth="1.5" />
                    <path
                      d="M115 33 V25 C115 23.5 117 22 119 20 L121 17 C122 16 124 16.5 124 18.5 V23 H130 C131.5 23 132.5 24.5 132 26 L130 33 C129.6 34.2 128.5 35 127.2 35 H117 C115.8 35 115 34.2 115 33 Z"
                      fill="#57B819"
                    />
                    <rect x="110" y="24" width="3.5" height="11" rx="1.5" fill="#57B819" />
                    {/* Car front silhouette */}
                    <rect x="74" y="78" width="90" height="62" rx="12" fill="#171717" />
                    <path
                      d="M86 105 L93 88 C94.5 84.5 97.8 83 101.5 83 H138.5 C142.2 83 145.5 84.5 147 88 L154 105"
                      fill="none"
                      stroke="#DCB189"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <rect x="81" y="104" width="78" height="26" rx="7" fill="#DCB189" />
                    <rect x="89" y="110" width="12" height="8" rx="3" fill="#171717" />
                    <rect x="139" y="110" width="12" height="8" rx="3" fill="#171717" />
                    <rect x="108" y="113" width="24" height="5" rx="2.5" fill="#171717" />
                    <rect x="87" y="130" width="13" height="9" rx="3" fill="#DCB189" />
                    <rect x="140" y="130" width="13" height="9" rx="3" fill="#DCB189" />
                  </svg>
                </div>

                {/* Right 5 Clean Solid Inspection Bars */}
                <div className="divide-y divide-[#262626]">
                  {car.inspectionMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 first:pt-0 last:pb-0 sm:grid-cols-[205px_1fr_42px]"
                    >
                      <div className="flex items-center gap-2.5 text-[14px] text-[#EAEAEA]">
                        <MetricIcon icon={metric.icon} />
                        <span>{metric.label}</span>
                      </div>
                      <div className="col-span-2 h-[7px] overflow-hidden rounded-full bg-[#262626] sm:col-span-1">
                        <div
                          className="h-full rounded-full bg-[#57B819]"
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                      <span className="text-right text-[13px] font-medium tabular-nums text-[#D9D9D9]">
                        {metric.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-[13px] text-[#9CA3AF]">
                This vehicle passed a {car.inspectionPointsCount} point inspection. View the full report during your
                test drive.
              </p>
            </section>
          </div>

          {/* RIGHT COLUMN (CTA Card, Characteristics, Warranty & Service) */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            {/* Action / Booking Card */}
            <div className="surface-card rounded-[24px] p-5 sm:p-6">
              <div className="text-style-eyebrow uppercase">Ready For Showroom Viewing</div>
              <div className="text-style-price mt-1 !text-[32px]">{car.price}</div>
              <p className="mt-1.5 text-[13px] text-[var(--color-grey-light)]">
                {car.year} · {car.kilometres} · {car.owners} · {car.fuel}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center gap-2 px-6"
                >
                  <FiPhoneCall className="h-4 w-4" />
                  <span>Call Now · {PHONE_PRIMARY}</span>
                </a>
                <a
                  href={`mailto:tilak@technocars.in?subject=${encodeURIComponent(`Inquiry: ${car.name}`)}`}
                  className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center px-6"
                >
                  Schedule Test Drive / Inquiry
                </a>
              </div>
            </div>

            {/* CHARACTERISTICS Card (Right column in 2nd image) */}
            <section
              aria-label="Vehicle characteristics"
              className="surface-card rounded-[24px] p-5 sm:p-6"
            >
              <h2 className="text-style-card-title !text-[20px] tracking-[0.06em]">CHARACTERISTICS</h2>
              <dl className="mt-4 divide-y divide-[#242424]">
                {characteristics.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-2.5 text-[13px]">
                    <dt className="text-[var(--color-grey-mid)]">{row.label}</dt>
                    <dd className="flex items-center gap-2 text-right font-medium text-white">
                      <span>{row.value}</span>
                      {row.dotColor && (
                        <span
                          className="inline-block h-3 w-3 rounded-full border border-white/30"
                          style={{ backgroundColor: row.dotColor }}
                          aria-hidden="true"
                        />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Warranty & Service Card (Bottom-right in 2nd image) */}
            <section
              aria-label="Warranty and service"
              className="surface-card rounded-[24px] p-5 sm:p-6"
            >
              <h2 className="text-style-card-title !text-[20px]">Warranty &amp; Service</h2>
              <dl className="mt-4 divide-y divide-[#242424] text-[13px]">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--color-grey-mid)]">Warranty</dt>
                  <dd className="text-right font-medium text-[var(--color-gold-cream)]">{car.warranty}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--color-grey-mid)]">Service History</dt>
                  <dd className="text-right font-medium text-white">{car.serviceHistory}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--color-grey-mid)]">Insurance</dt>
                  <dd className="text-right font-medium text-white">{car.insurance}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[var(--color-grey-mid)]">Financing Partner</dt>
                  <dd className="text-right font-medium text-[var(--color-gold-soft)]">Saraswat Bank (DSA)</dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>

        {/* More Cars in Showroom */}
        <section aria-label="More showroom vehicles" className="mt-14 border-t border-[#262626] pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-style-section-heading !text-[24px] sm:!text-[32px]">
              More From Our Showroom
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="text-[13px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)]"
            >
              View All Cars →
            </button>
          </div>
          <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5">
            {otherCars.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCar(item)}
                className="inventory-card surface-card w-[240px] shrink-0 snap-start overflow-hidden rounded-[20px] text-left lg:w-auto"
              >
                <div className="overflow-hidden">
                  <img src={item.photo} alt={item.name} className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 min-h-[44px] text-[15px] font-medium leading-[22px] text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 font-serif text-[18px] text-[var(--color-gold-cream)]">{item.price}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* FULL INSPECTION REPORT MODAL (triggered by GET FULL REPORT) */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setReportOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Full inspection report for ${car.name}`}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[calc(100dvh-28px)] w-full max-w-[780px] overflow-y-auto rounded-[24px] p-5 sm:rounded-[28px] sm:p-8"
          >
            <button
              ref={closeReportRef}
              type="button"
              aria-label="Close inspection report"
              onClick={() => setReportOpen(false)}
              className="btn-round-arrow absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10"
            >
              <FiX className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="text-style-eyebrow uppercase">
                Techno Cars {car.inspectionPointsCount}-Point / 360° Verification
              </span>
              <h3 className="text-style-card-title mt-1 !text-[22px] sm:!text-[26px]">
                Full Inspection Report · {car.name}
              </h3>
              <p className="mt-1 text-[13px] text-[var(--color-grey-light)]">
                Overall Condition Score: <strong className="text-emerald-400">{avgScore}%</strong> · {car.year} ·{' '}
                {car.kilometres} · {car.owners}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {car.inspectionDetails.map((section) => (
                <div key={section.category} className="surface-tile rounded-[18px] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-[18px] text-white">{section.category}</h4>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-[12px] font-semibold text-emerald-400">
                      {section.score}% Passed
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[var(--color-grey-light)]">{section.summary}</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {section.checkpoints.map((cp) => (
                      <li
                        key={cp.item}
                        className="flex items-start justify-between gap-2 rounded-[10px] border border-[#2A2A2A] bg-[#141414] px-3 py-2 text-[12px]"
                      >
                        <div>
                          <span className="block text-white">{cp.item}</span>
                          {cp.note && (
                            <span className="text-[11px] text-[var(--color-grey-mid)]">{cp.note}</span>
                          )}
                        </div>
                        <span className="shrink-0 font-semibold text-emerald-400">{cp.status}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-5">
              <p className="text-[12px] text-[var(--color-grey-mid)]">
                Detailed physical report & service history available for review during your showroom visit.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                  className="btn-gold-filled text-style-button-filled inline-flex h-10 items-center justify-center gap-2 px-5"
                >
                  <FiPhoneCall className="h-4 w-4" />
                  <span>Book Test Drive</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="btn-gold-outline text-style-button-outline inline-flex h-10 items-center justify-center px-5"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

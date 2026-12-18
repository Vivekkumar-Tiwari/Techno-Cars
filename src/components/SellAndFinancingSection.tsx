import { useEffect, useState } from 'react';
import { FiCheckCircle, FiPhoneCall, FiX } from 'react-icons/fi';
import { FINANCING_PARTNERS, PHONE_PRIMARY } from '../data';

const SELL_STEPS = [
  { num: '01', title: 'Enter Car Details' },
  { num: '02', title: 'Receive the Best Price' },
  { num: '03', title: 'Free Pickup & In-House Vehicle Ownership Transfer' },
];

export function SellCarCtaBanner() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);

  return (
    <section
      id="sell-car"
      data-name="How To Sell Your Car"
      className="surface-black-carbon border-t border-[#262626] py-14 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="surface-card overflow-hidden rounded-[28px] bg-[#141414] p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h2 className="text-style-section-heading !text-[26px] sm:!text-[34px] lg:!text-[40px]">
                How To Sell Your Car To{' '}
                <span className="text-style-gold-accent">Techno Cars?</span>
              </h2>
              <p className="text-style-body mt-2.5 !text-[14px]">Sell your car in just 3 easy steps.</p>

              <ol className="mt-6 space-y-3.5">
                {SELL_STEPS.map((step) => (
                  <li key={step.num} className="flex items-center gap-3.5">
                    <span className="btn-gold-filled inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-black">
                      {step.num}
                    </span>
                    <span className="text-[14px] font-medium text-white sm:text-[15px]">
                      {step.title}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-gold-filled text-style-button-filled inline-flex h-11 items-center justify-center px-7"
                >
                  Get Car Valuation
                </button>
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                  className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center gap-2 px-6"
                >
                  <FiPhoneCall className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[220px] items-center justify-center sm:min-h-[280px] lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-[78%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,161,122,0.34)_0%,rgba(161,99,60,0.18)_44%,rgba(0,0,0,0)_74%)] blur-2xl"
              />
              <div className="hero-car-floor-shadow pointer-events-none absolute bottom-2 left-1/2 h-9 w-[74%] -translate-x-1/2 sm:bottom-3 sm:h-12" />
              <img
                src="/assets/creta-red-hero-user.png"
                alt="Sell your car to Techno Cars"
                className="relative z-10 max-h-[230px] w-full object-contain sm:max-h-[300px]"
              />
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sell your car valuation"
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative w-full max-w-[520px] rounded-[24px] p-6 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setModalOpen(false)}
              className="btn-round-arrow absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center"
            >
              <FiX className="h-4 w-4" />
            </button>

            <span className="text-style-eyebrow uppercase">3-Step Car Valuation</span>
            <h3 className="text-style-card-title mt-1 !text-[24px]">Sell Your Car To Techno Cars</h3>
            <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-grey-light)]">
              Share your vehicle make, model, year, and kilometres. Our team will get back with a competitive showroom
              valuation.
            </p>

            {submitted ? (
              <div className="surface-tile mt-6 rounded-[18px] p-6 text-center">
                <FiCheckCircle className="mx-auto h-10 w-10 text-emerald-400" />
                <p className="mt-3 text-[16px] font-medium text-white">Valuation Request Received</p>
                <p className="mt-1 text-[13px] text-[var(--color-grey-light)]">
                  For immediate assistance, call Mr. Tilak directly on{' '}
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="text-[var(--color-gold-cream)] underline"
                  >
                    {PHONE_PRIMARY}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                className="mt-5 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (+91)"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Car Model, Year & Kilometres (e.g. 2020 Mercedes E200, 28,000 km)"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="btn-gold-filled text-style-button-filled h-11 flex-1 px-6">
                    Submit Request
                  </button>
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center gap-2 px-5"
                  >
                    <FiPhoneCall className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function SellAndFinancingSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);

  return (
    <section
      id="financing"
      data-name="Consignment and Financing Partners"
      className="surface-dark-services border-t border-[#262626] py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        {/* Top 2-column Consignment Showcase (sized to fit cleanly in one viewport frame with partners below) */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="hover-glow group overflow-hidden rounded-[24px] border border-[#262626] lg:col-span-6">
            <img
              src="/assets/techno_cars_storefront.webp"
              alt="Techno Cars Mumbai showroom storefront"
              className="h-[240px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[310px] lg:h-full lg:max-h-[370px]"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <article className="hover-glow surface-card flex-1 rounded-[22px] p-5 sm:p-6">
              <h3 className="text-style-card-title !text-[19px] !leading-[26px] text-[var(--color-gold-cream)] sm:!text-[21px]">
                Expert Car Consignment Services In Mumbai
              </h3>
              <p className="text-style-body mt-2 !text-[14px] !leading-[23px]">
                Sell your car effortlessly with Techno Cars. We simplify selling your pre-owned luxury car in Mumbai
                through a complete consignment solution — professional valuation, premium CarWale &amp; buyer-network
                marketing, negotiations, and all RTO ownership transfer paperwork.
              </p>
            </article>

            <article className="hover-glow surface-card flex-1 rounded-[22px] p-5 sm:p-6">
              <h3 className="text-style-card-title !text-[19px] !leading-[26px] text-[var(--color-gold-cream)] sm:!text-[21px]">
                Sell Your Car For The Maximum Value
              </h3>
              <p className="text-style-body mt-2 !text-[14px] !leading-[23px]">
                Selling through our Andheri West showroom gives your vehicle prime physical display and secure
                transaction management — helping you achieve the best possible price with zero upfront hassle until
                delivery.
              </p>
            </article>
          </div>
        </div>

        {/* Bottom: Our Trusted Financing Partners */}
        <div className="mt-8 border-t border-[#262626] pt-8 lg:mt-10 lg:pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-style-section-heading !text-[24px] sm:!text-[30px]">
                Our Trusted Financing Partners
              </h2>
              <p className="text-style-body mt-1.5 !text-[14px] !leading-[22px]">
                Our team works closely with <strong className="text-[var(--color-gold-cream)]">Saraswat Bank</strong>{' '}
                and leading Indian banking partners as an authorised DSA to secure easy auto loan financing for you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-gold-filled text-style-button-filled inline-flex h-11 shrink-0 items-center justify-center px-6"
            >
              CHECK ELIGIBILITY
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3.5">
            {FINANCING_PARTNERS.map((bank) => (
              <div
                key={bank.name}
                className={`hover-glow flex flex-col items-center justify-center rounded-[16px] px-3 py-3.5 text-center transition-colors ${
                  bank.featured ? 'surface-strip ring-1 ring-[var(--color-gold-deep)]/60' : 'surface-tile'
                }`}
              >
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                    style={{ backgroundColor: bank.accentColor }}
                  >
                    {bank.shortLabel.slice(0, 2)}
                  </span>
                  <span className="text-[12.5px] font-semibold tracking-wide text-white sm:text-[13.5px]">
                    {bank.name}
                  </span>
                </div>
                <span
                  className={`mt-1.5 text-[10.5px] leading-[14px] ${
                    bank.featured ? 'font-medium text-[var(--color-gold-cream)]' : 'text-[var(--color-grey-mid)]'
                  }`}
                >
                  {bank.tagline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Check loan eligibility"
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative w-full max-w-[520px] rounded-[24px] p-6 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setModalOpen(false)}
              className="btn-round-arrow absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center"
            >
              <FiX className="h-4 w-4" />
            </button>

            <span className="text-style-eyebrow uppercase">Saraswat Bank &amp; DSA Auto Finance</span>
            <h3 className="text-style-card-title mt-1 !text-[24px]">Check Auto Loan Eligibility</h3>
            <p className="mt-2 text-[14px] leading-[22px] text-[var(--color-grey-light)]">
              Share a few details and our authorised DSA desk will guide you on Saraswat Bank &amp; partner bank loan
              options.
            </p>

            {submitted ? (
              <div className="surface-tile mt-6 rounded-[18px] p-6 text-center">
                <FiCheckCircle className="mx-auto h-10 w-10 text-emerald-400" />
                <p className="mt-3 text-[16px] font-medium text-white">Eligibility Request Received</p>
                <p className="mt-1 text-[13px] text-[var(--color-grey-light)]">
                  For immediate assistance, call Mr. Tilak directly on{' '}
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="text-[var(--color-gold-cream)] underline"
                  >
                    {PHONE_PRIMARY}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                className="mt-5 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (+91)"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Preferred Car & Approximate Loan Amount (₹)"
                  className="w-full rounded-[12px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="btn-gold-filled text-style-button-filled h-11 flex-1 px-6">
                    Submit Request
                  </button>
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center gap-2 px-5"
                  >
                    <FiPhoneCall className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

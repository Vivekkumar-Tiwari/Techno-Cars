import { useEffect, useState } from 'react';
import { FiCheckCircle, FiX } from 'react-icons/fi';
import { FINANCING_PARTNERS, PHONE_PRIMARY } from '../data';
import { LazyImage } from './LazyImage';

const SELL_STEPS = [
  { num: '01', title: 'Enter Car Details' },
  { num: '02', title: 'Receive the Best Price' },
  { num: '03', title: 'Free Pickup & In-House Vehicle Ownership Transfer' },
];

export function SellAndConsignSection() {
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
      data-name="Sell and Consign Your Car"
      className="surface-black-carbon border-t border-[#262626] py-10 sm:py-14 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="mx-auto max-w-[720px] text-center">
          <span className="text-style-eyebrow uppercase">Consignment &amp; Direct Purchase</span>
          <h2 className="text-style-section-heading mt-2">
            Sell or Consign Your <span className="text-style-gold-accent">Car</span>
          </h2>
          <p className="text-style-body mt-3 !text-[15px]">
            From showroom consignment to instant valuation and hassle-free RTO transfer, we handle every step under one
            roof.
          </p>
        </div>

        {/* Unified Consignment + 3-Step Selling Card */}
        <div className="surface-card mt-10 overflow-hidden rounded-[16px] bg-[#141414] lg:mt-12">
          {/* Top half: Showroom Consignment Showcase */}
          <div className="grid items-stretch gap-5 p-5 sm:p-7 lg:grid-cols-12 lg:gap-7 lg:p-9">
            <div className="hover-glow group overflow-hidden rounded-[12px] border border-[#262626] bg-[#0e0e0e] lg:col-span-5">
              <LazyImage
                src="/assets/techno_cars_storefront.webp"
                alt="Techno Cars Mumbai showroom storefront"
                className="h-[220px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[260px] lg:h-full lg:min-h-[290px]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <article className="hover-glow surface-tile flex flex-col justify-between rounded-[12px] border-l-2 border-l-[var(--color-gold-deep)] p-5 sm:p-6">
                <div>
                  <span className="text-style-eyebrow !text-[10.5px] uppercase">Showroom Marketing</span>
                  <h3 className="text-style-card-title mt-2 !text-[19px] !leading-[26px] text-[var(--color-gold-cream)]">
                    Expert Car Consignment In Mumbai
                  </h3>
                  <p className="text-style-body mt-2.5 !text-[14px] !leading-[22px]">
                    Professional valuation, CarWale &amp; buyer-network marketing, negotiations, and complete RTO
                    ownership transfer paperwork handled seamlessly.
                  </p>
                </div>
              </article>

              <article className="hover-glow surface-tile flex flex-col justify-between rounded-[12px] border-l-2 border-l-[var(--color-gold-deep)] p-5 sm:p-6">
                <div>
                  <span className="text-style-eyebrow !text-[10.5px] uppercase">Maximum Resale</span>
                  <h3 className="text-style-card-title mt-2 !text-[19px] !leading-[26px] text-[var(--color-gold-cream)]">
                    Sell Your Car For Maximum Value
                  </h3>
                  <p className="text-style-body mt-2.5 !text-[14px] !leading-[22px]">
                    Prime physical display at our Andheri West showroom paired with secure transaction handling — zero
                    upfront hassle until final delivery.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="mx-5 h-[1px] bg-[#262626] sm:mx-7 lg:mx-9" />

          {/* Bottom half: Compact Balanced 3-Step Process + Range Rover Velar (/assets/cars-02.png) */}
          <div className="grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9">
            <div className="lg:col-span-7">
              <span className="text-style-eyebrow !text-[10.5px] uppercase">Simple 3-Step Process</span>
              <h3 className="text-style-section-heading mt-1.5 !text-[24px] sm:!text-[30px] lg:!text-[34px]">
                How To Sell Your Car To{' '}
                <span className="text-style-gold-accent">Techno Cars?</span>
              </h3>
              <p className="text-style-body mt-2 !text-[14px]">
                Fast valuation, fair pricing, and complete in-house transfer.
              </p>

              <ol className="mt-5 grid gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-3">
                {SELL_STEPS.map((step) => (
                  <li
                    key={step.num}
                    className="hover-glow surface-tile relative overflow-hidden rounded-[8px] p-3.5 sm:p-4"
                  >
                    <div className="gold-rule absolute top-0 left-0 h-[2px] w-full opacity-80" />
                    <span className="font-serif text-[20px] font-medium leading-none text-[var(--color-gold-cream)] sm:text-[22px]">
                      {step.num}
                    </span>
                    <p className="mt-2 text-[13px] font-medium leading-[19px] text-white sm:mt-2.5 sm:text-[13.5px] sm:leading-[20px]">
                      {step.title}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-gold-filled text-style-button-filled inline-flex h-10 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] uppercase tracking-[0.06em] sm:h-11 sm:px-7 sm:!text-[13px] sm:tracking-[0.08em]"
                >
                  Get Valuation
                </button>
                <a
                  href="#contact"
                  className="btn-gold-outline text-style-button-outline inline-flex h-10 items-center justify-center whitespace-nowrap !rounded-[4px] px-3 !text-[11.5px] uppercase tracking-[0.06em] sm:h-11 sm:px-7 sm:!text-[13px] sm:tracking-[0.08em]"
                >
                  Contact Us
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[210px] items-center justify-center lg:col-span-5">
              {/* Stronger warm studio shine/halo behind cars-02.png */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-[88%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(252,231,204,0.34)_0%,rgba(199,134,97,0.28)_34%,rgba(161,99,60,0.14)_58%,rgba(0,0,0,0)_78%)] blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-[18%] h-[46%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(252,231,204,0.22)_0%,rgba(0,0,0,0)_72%)] blur-xl"
              />
              <div className="hero-car-floor-shadow pointer-events-none absolute bottom-1 left-1/2 h-9 w-[86%] -translate-x-1/2" />
              <LazyImage
                src="/assets/cars-02.png"
                alt="Sell your luxury car to Techno Cars"
                className="relative z-10 max-h-[210px] w-auto object-contain drop-shadow-[0_12px_28px_rgba(214,161,122,0.28)] sm:max-h-[250px] lg:max-h-[270px]"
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
            className="surface-card relative w-full max-w-[520px] rounded-[16px] p-6 sm:p-8"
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
              <div className="surface-tile mt-6 rounded-[12px] p-6 text-center">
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
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (+91)"
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Car Model, Year & Kilometres (e.g. 2020 Mercedes E200, 28,000 km)"
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="btn-gold-filled text-style-button-filled h-11 flex-1 !rounded-[4px] px-6">
                    Submit Request
                  </button>
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center !rounded-[4px] px-5"
                  >
                    Call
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

export function FinancingSection() {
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
      data-name="Financing Partners"
      className="surface-dark-services border-t border-[#262626] py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-style-section-heading !text-[24px] sm:!text-[32px]">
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
            className="btn-gold-filled text-style-button-filled inline-flex h-11 shrink-0 items-center justify-center !rounded-[4px] px-6"
          >
            CHECK ELIGIBILITY
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-3.5">
          {FINANCING_PARTNERS.map((bank) => (
            <div
              key={bank.name}
              className={`hover-glow flex flex-col items-center justify-center rounded-[10px] px-2.5 py-3 text-center transition-colors sm:px-3 sm:py-4 ${
                bank.featured ? 'surface-strip ring-1 ring-[var(--color-gold-deep)]/60' : 'surface-tile'
              }`}
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]"
                  style={{ backgroundColor: bank.accentColor }}
                >
                  {bank.shortLabel.slice(0, 2)}
                </span>
                <span className="text-[11.5px] font-semibold tracking-wide text-white sm:text-[13px]">
                  {bank.name}
                </span>
              </div>
              <span
                className={`mt-1 text-[10px] leading-[13px] sm:mt-1.5 sm:text-[10.5px] sm:leading-[14px] ${
                  bank.featured ? 'font-medium text-[var(--color-gold-cream)]' : 'text-[var(--color-grey-mid)]'
                }`}
              >
                {bank.tagline}
              </span>
            </div>
          ))}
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
            className="surface-card relative w-full max-w-[520px] rounded-[16px] p-6 sm:p-8"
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
              <div className="surface-tile mt-6 rounded-[12px] p-6 text-center">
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
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (+91)"
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Preferred Car & Approximate Loan Amount (₹)"
                  className="w-full rounded-[10px] border border-[#383838] bg-[#111111] px-4 py-2.5 text-[14px] text-white placeholder:text-[var(--color-grey-mid)] focus:border-[var(--color-gold-soft)] focus:outline-none"
                />
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="btn-gold-filled text-style-button-filled h-11 flex-1 !rounded-[4px] px-6">
                    Submit Request
                  </button>
                  <a
                    href={`tel:${PHONE_PRIMARY.replace(/\s+/g, '')}`}
                    className="btn-gold-outline text-style-button-outline inline-flex h-11 items-center justify-center !rounded-[4px] px-5"
                  >
                    Call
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

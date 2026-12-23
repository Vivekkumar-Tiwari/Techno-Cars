import { useState } from 'react';
import { FiArrowRight, FiExternalLink, FiStar } from 'react-icons/fi';
import { CARWALE_URL, GOOGLE_PROFILE_URL } from '../data';
import { LazyImage } from './LazyImage';

const GOOGLE_LOGO_CDN = 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg';
const CARWALE_LOGO_CDN = 'https://imgd.aeplcdn.com/0x0/cw/static/logo.svg';

export function TrustShowcase() {
  const [googleImgFailed, setGoogleImgFailed] = useState(false);
  const [carwaleImgFailed, setCarwaleImgFailed] = useState(false);

  return (
    <section
      data-name="Trust Highlights"
      className="surface-dark-cars border-t border-[#262626] py-10 sm:py-14 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="mx-auto max-w-[700px] text-center">
          <h2 className="text-style-section-heading">Trusted &amp; Verified</h2>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {/* Card 1: Google Reviews (5 Stars) */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[12px] p-4 text-center sm:p-7">
            <div className="flex flex-col items-center">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Techno Cars on Google Reviews"
                className="inline-flex flex-col items-center gap-2 transition-opacity hover:opacity-85 sm:gap-2.5"
              >
                {googleImgFailed ? (
                  <div className="flex items-center text-[24px] font-bold tracking-tight sm:text-[28px]">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </div>
                ) : (
                  <LazyImage
                    src={GOOGLE_LOGO_CDN}
                    alt="Google"
                    onError={() => setGoogleImgFailed(true)}
                    className="h-7 w-auto object-contain sm:h-9"
                  />
                )}
                <div className="flex items-center gap-1 text-[#FBBC05]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <FiStar key={idx} className="h-3.5 w-3.5 fill-[#FBBC05] sm:h-4 sm:w-4" />
                  ))}
                </div>
              </a>

              <h3 className="text-style-card-title mt-3.5 !text-[18px] sm:mt-6 sm:!text-[22px]">5.0 Rating On Google</h3>
              <p className="text-style-body mt-1.5 !text-[13px] !leading-[20px] sm:mt-2.5 sm:!text-[14px] sm:!leading-[23px]">
                Trusted by luxury car buyers across Mumbai who reviewed us for transparent deals, single-owner quality,
                and attentive service.
              </p>
            </div>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)] sm:mt-5 sm:text-[13px]"
            >
              <span>View on Google</span>
              <FiExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>

          {/* Card 2: Saraswat Bank Partnership */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[12px] p-4 text-center sm:p-7">
            <div className="flex flex-col items-center">
              <div className="inline-flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true">
                    <path d="M18 3 L32 15 L18 33 L4 15 Z" fill="#C8272C" />
                    <path d="M18 8 L27 15.5 L18 27 L9 15.5 Z" fill="#008BCE" />
                    <circle cx="18" cy="15.5" r="3.4" fill="#FFFFFF" />
                  </svg>
                  <span className="text-[17px] font-bold tracking-[0.02em] text-white sm:text-[19px]">
                    Saraswat <span className="font-medium text-[#ABDAF4]">Bank</span>
                  </span>
                </div>
                <span className="text-[10.5px] font-medium tracking-[0.12em] text-[var(--color-gold-soft)] uppercase sm:text-[11px]">
                  Authorised DSA Partner
                </span>
              </div>

              <h3 className="text-style-card-title mt-3.5 !text-[18px] sm:mt-6 sm:!text-[22px]">Saraswat Bank Partnership</h3>
              <p className="text-style-body mt-1.5 !text-[13px] !leading-[20px] sm:mt-2.5 sm:!text-[14px] sm:!leading-[23px]">
                Official financing tie-up with Saraswat Bank as an authorised Direct Selling Agent for smooth pre-owned
                and new car loans.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)] sm:mt-5 sm:text-[13px]"
            >
              <span>Contact Us</span>
              <FiArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>
          </article>

          {/* Card 3: CarWale Verified Dealer Profile */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[12px] p-4 text-center sm:p-7">
            <div className="flex flex-col items-center">
              <div className="inline-flex flex-col items-center gap-1.5 sm:gap-2">
                {carwaleImgFailed ? (
                  <span className="text-[22px] font-extrabold tracking-tight text-white sm:text-[26px]">
                    car<span className="text-[#E63312]">wale</span>
                  </span>
                ) : (
                  <LazyImage
                    src={CARWALE_LOGO_CDN}
                    alt="CarWale"
                    onError={() => setCarwaleImgFailed(true)}
                    className="h-7 w-auto brightness-110 object-contain sm:h-9"
                  />
                )}
                <span className="text-[10.5px] font-medium tracking-[0.12em] text-[var(--color-gold-soft)] uppercase sm:text-[11px]">
                  Verified Mumbai Dealer
                </span>
              </div>

              <h3 className="text-style-card-title mt-3.5 !text-[18px] sm:mt-6 sm:!text-[22px]">Listed On CarWale</h3>
              <p className="text-style-body mt-1.5 !text-[13px] !leading-[20px] sm:mt-2.5 sm:!text-[14px] sm:!leading-[23px]">
                Explore Techno Cars’ verified dealership profile, showroom details, and active stock directly on
                CarWale Mumbai.
              </p>
            </div>
            <a
              href={CARWALE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)] sm:mt-5 sm:text-[13px]"
            >
              <span>View CarWale Profile</span>
              <FiExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

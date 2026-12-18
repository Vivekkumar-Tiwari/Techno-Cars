import { FiExternalLink, FiStar } from 'react-icons/fi';
import { CARWALE_URL, GOOGLE_PROFILE_URL } from '../data';

export function TrustShowcase() {
  return (
    <section
      data-name="Trust Highlights"
      className="surface-dark-cars border-t border-[#262626] py-16 lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px]">
        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {/* Card 1: Google Reviews (5 Stars) */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[24px] p-7 text-center">
            <div className="flex flex-col items-center">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Techno Cars on Google Reviews"
                className="inline-flex flex-col items-center gap-2 rounded-[16px] border border-[#2E2E2E] bg-[#111111] px-6 py-4 transition-colors hover:border-[var(--color-gold-rich)]"
              >
                <div className="flex items-center gap-1.5 text-[22px] font-bold tracking-tight">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </div>
                <div className="flex items-center gap-1 text-[#FBBC05]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <FiStar key={idx} className="h-4 w-4 fill-[#FBBC05]" />
                  ))}
                </div>
              </a>

              <h3 className="text-style-card-title mt-6 !text-[22px]">5.0 Rating On Google</h3>
              <p className="text-style-body mt-2.5 !text-[14px] !leading-[23px]">
                Trusted by luxury car buyers across Mumbai who reviewed us for transparent deals, single-owner quality,
                and attentive service.
              </p>
            </div>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)]"
            >
              <span>View on Google</span>
              <FiExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>

          {/* Card 2: Saraswat Bank Partnership */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[24px] p-7 text-center">
            <div className="flex flex-col items-center">
              <div className="inline-flex flex-col items-center gap-1.5 rounded-[16px] border border-[#2E2E2E] bg-[#111111] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1D4ED8] text-[13px] font-bold text-white">
                    SB
                  </span>
                  <span className="text-[16px] font-bold tracking-wide text-white">SARASWAT BANK</span>
                </div>
                <span className="text-[11px] font-medium tracking-[0.08em] text-[var(--color-gold-soft)] uppercase">
                  Authorised DSA Partner
                </span>
              </div>

              <h3 className="text-style-card-title mt-6 !text-[22px]">Saraswat Bank Partnership</h3>
              <p className="text-style-body mt-2.5 !text-[14px] !leading-[23px]">
                Official financing tie-up with Saraswat Bank as an authorised Direct Selling Agent for smooth pre-owned
                and new car loans.
              </p>
            </div>
            <a
              href="#financing"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)]"
            >
              <span>Explore Financing</span>
              <span>→</span>
            </a>
          </article>

          {/* Card 3: CarWale Verified Dealer Profile */}
          <article className="hover-glow surface-card flex flex-col items-center justify-between rounded-[24px] p-7 text-center">
            <div className="flex flex-col items-center">
              <div className="inline-flex flex-col items-center gap-1.5 rounded-[16px] border border-[#2E2E2E] bg-[#111111] px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D9232E] text-[13px] font-bold text-white">
                    CW
                  </span>
                  <span className="text-[17px] font-bold tracking-wide text-white">
                    car<span className="text-[#D9232E]">wale</span>
                  </span>
                </div>
                <span className="text-[11px] font-medium tracking-[0.08em] text-[var(--color-gold-soft)] uppercase">
                  Verified Mumbai Dealer
                </span>
              </div>

              <h3 className="text-style-card-title mt-6 !text-[22px]">Listed On CarWale</h3>
              <p className="text-style-body mt-2.5 !text-[14px] !leading-[23px]">
                Explore Techno Cars’ verified dealership profile, showroom details, and active stock directly on
                CarWale Mumbai.
              </p>
            </div>
            <a
              href={CARWALE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-gold-soft)] hover:text-[var(--color-gold-cream)]"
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

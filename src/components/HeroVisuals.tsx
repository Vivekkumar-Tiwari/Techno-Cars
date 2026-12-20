export function HeroVisuals() {
  return (
    <section
      data-name="Hero"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#080808_0%,#0B0B0B_26%,#1A1816_52%,#2A2C2F_74%,#121315_100%)]"
    >
      {/* Single-frame viewport hero: fits completely below the sticky header on desktop & seamlessly fills mobile */}
      <div className="relative flex min-h-[520px] w-full flex-col items-center justify-between sm:min-h-[580px] lg:h-[calc(100svh-76px)] lg:min-h-[560px] lg:max-h-[820px]">
        {/* Mobile: full-width 4-car lineup blended seamlessly into matching studio background (no letterbox seam) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 md:hidden"
        >
          <img
            src="/assets/hero-lineup-banner.jpg"
            alt=""
            className="h-auto w-full object-contain [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_80%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_80%,transparent_100%)]"
          />
        </div>

        {/* Tablet & Desktop: full-bleed widescreen 4-car luxury studio lineup */}
        <img
          src="/assets/hero-lineup-banner.jpg"
          alt="Techno Cars Mumbai curated pre-owned luxury lineup — Mercedes-Benz C-Class, Toyota Land Cruiser, Mercedes-Benz S-Class, and Mini Cooper"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[50%_58%] md:block"
        />

        {/* Subtle warm ambient glow behind mobile lineup for unified studio depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[42%] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(199,134,97,0.16)_0%,rgba(0,0,0,0)_72%)] md:hidden"
        />

        {/* Subtle top & bottom edge fades only — keeps all 4 cars completely bright and crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 via-black/25 to-transparent sm:h-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent sm:h-28"
        />

        {/* Top Centered Title (matches reference layout) */}
        <div className="relative z-10 mx-auto w-full max-w-[1100px] px-4 pt-9 text-center sm:px-8 sm:pt-11 lg:pt-12">
          <h1
            data-name="Hero / Headline"
            className="anim-fade-rise font-[var(--font-heading)] text-[24px] font-medium leading-[1.2] tracking-[0.12em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-[30px] lg:text-[38px]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Your Car Journey,{' '}
            <span className="text-[var(--color-gold-cream)]">Handled Better</span>
          </h1>
          <p
            data-name="Hero / Subtext"
            className="anim-fade-rise-delay mx-auto mt-2.5 max-w-[360px] text-[12.5px] font-light tracking-[0.04em] text-[#E5E5E5]/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] sm:max-w-[600px] sm:text-[14.5px]"
          >
            Curated Pre-Owned Luxury Automobiles · Mumbai
          </p>
        </div>

        {/* Bottom Centered Action Button (matches reference layout) */}
        <div
          data-name="Hero / Buttons"
          className="anim-fade-rise-delay relative z-10 flex flex-wrap items-center justify-center gap-3 px-4 pb-8 sm:pb-9 lg:pb-10"
        >
          <a
            href="#cars"
            data-name="Hero / Button - View Cars"
            className="btn-hero-view-cars inline-flex h-11 items-center justify-center rounded-[4px] px-9 text-[12.5px] font-semibold tracking-[0.16em] uppercase sm:h-12 sm:px-11 sm:text-[13px]"
          >
            View Cars
          </a>
        </div>
      </div>
    </section>
  );
}

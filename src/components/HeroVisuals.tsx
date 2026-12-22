export function HeroVisuals() {
  return (
    <section
      data-name="Hero"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#100d0b_0%,#151312_36%,#171514_58%,#1b1715_74%,#0a0908_90%,#060505_100%)]"
    >
      {/* Top-center warm Techno Cars brandy-gold studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[18%] h-[68%] bg-[radial-gradient(ellipse_62%_72%_at_50%_18%,rgba(161,99,60,0.34)_0%,rgba(128,78,47,0.16)_38%,rgba(0,0,0,0)_74%)]"
      />

      {/* Full-width studio floor horizon spotlight band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[8%] h-[42%] bg-[radial-gradient(ellipse_68%_46%_at_50%_58%,rgba(220,177,137,0.22)_0%,rgba(161,99,60,0.10)_44%,rgba(0,0,0,0)_78%)]"
      />

      {/* Subtle side vignette for gallery depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_54%,rgba(0,0,0,0)_46%,rgba(0,0,0,0.52)_100%)]"
      />

      {/* Responsive full-frame hero container: fits comfortably below floating transparent header */}
      <div className="relative z-10 mx-auto flex min-h-[540px] w-full max-w-[1440px] flex-col items-center justify-between px-4 pt-24 pb-8 sm:min-h-[620px] sm:px-8 sm:pt-28 sm:pb-10 lg:h-[100svh] lg:min-h-[660px] lg:max-h-[900px] lg:px-[72px] lg:pt-28 lg:pb-10">
        {/* Top Centered Title */}
        <div className="mx-auto w-full max-w-[1000px] text-center">
          <h1
            data-name="Hero / Headline"
            className="anim-fade-rise font-[var(--font-heading)] text-[24px] font-medium leading-[1.18] tracking-[0.11em] text-white uppercase drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)] sm:text-[32px] lg:text-[42px]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Your Car Journey,{' '}
            <span className="text-[var(--color-gold-cream)]">Handled Better</span>
          </h1>
          <p
            data-name="Hero / Subtext"
            className="anim-fade-rise-delay mx-auto mt-2.5 max-w-[340px] text-[12.5px] font-light tracking-[0.04em] text-[#E5E5E5]/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:max-w-[600px] sm:text-[15px]"
          >
            Curated Pre-Owned Luxury Automobiles · Mumbai
          </p>
        </div>

        {/* Centered Responsive Gold-Graded Transparent Car Stage (zero dead image padding!) */}
        <div className="relative my-auto flex w-full flex-col items-center justify-center pt-6 pb-10 sm:pt-8 sm:pb-14 lg:pt-4 lg:pb-12">
          <div className="relative w-full max-w-[520px] sm:max-w-[720px] lg:max-w-[980px] xl:max-w-[1120px]">
            {/* Chassis ambient occlusion shadow — locked flush to bottom of trimmed tire rubber */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-4.5%] left-1/2 h-[14%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.52)_52%,rgba(0,0,0,0)_100%)]"
            />
            {/* Exact measured front tire contact shadow (center x = 17.57%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-2%] left-[17.57%] h-[7.5%] w-[19%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0)_78%)]"
            />
            {/* Exact measured rear tire contact shadow (center x = 78.86%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-2%] left-[78.86%] h-[7.5%] w-[19%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0)_78%)]"
            />

            {/* Primary high-priority responsive gold-tinted transparent WebP car */}
            <img
              src="/assets/car-transparent.webp"
              srcSet="/assets/car-transparent-mobile.webp 1080w, /assets/car-transparent.webp 2086w"
              sizes="(max-width: 767px) 94vw, (max-width: 1279px) 86vw, 1120px"
              width={2086}
              height={641}
              alt="Techno Cars Mumbai — Gunmetal to champagne-gold sports coupe side profile"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-10 block h-auto w-full select-none object-contain"
            />

            {/* Short, soft mirrored floor reflection locked directly beneath tire rubber (fades well above button) */}
            <img
              src="/assets/car-transparent.webp"
              srcSet="/assets/car-transparent-mobile.webp 1080w, /assets/car-transparent.webp 2086w"
              sizes="(max-width: 767px) 94vw, (max-width: 1279px) 86vw, 1120px"
              width={2086}
              height={641}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute top-[100%] left-0 z-0 h-auto w-full -scale-y-100 select-none object-contain opacity-[0.15] blur-[2px] [mask-image:linear-gradient(to_top,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.32)_20%,rgba(0,0,0,0)_38%)] [-webkit-mask-image:linear-gradient(to_top,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.32)_20%,rgba(0,0,0,0)_38%)]"
            />
          </div>
        </div>

        {/* Bottom Centered Action Button (cleanly isolated above Trust Strip border) */}
        <div
          data-name="Hero / Buttons"
          className="anim-fade-rise-delay relative z-20 flex flex-wrap items-center justify-center gap-3"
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
